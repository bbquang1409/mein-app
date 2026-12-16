# -*- coding: utf-8 -*-
"""
Tạo 1 tệp MP3 song ngữ Việt – Đức (18 chương, nghe êm trước khi ngủ) và chapters.js.
Đọc trực tiếp kịch bản từ data-audio.js (không trùng lặp dữ liệu).
Yêu cầu: Python 3.10+, edge-tts, ffmpeg và ffprobe trong PATH.
"""
import asyncio
import hashlib
import json
import re
import shutil
import subprocess
import sys
import tempfile
from pathlib import Path

VOICES = {
    "vi": "vi-VN-HoaiMyNeural",
    "de": "de-DE-KatjaNeural",
}
RATES = {
    "vi": "-8%",   # Nhịp kể chuyện êm dịu trước khi ngủ
    "de": "-12%",  # Tiếng Đức đọc chậm, rõ âm để tai thấm tự nhiên
}


def load_tracks(root: Path):
    js_text = (root / "data-audio.js").read_text(encoding="utf-8")
    m = re.search(r"window\.METHODIK_TRACKS\s*=\s*(\[.*\])\s*;", js_text, re.S)
    if not m:
        raise ValueError("Không tìm thấy window.METHODIK_TRACKS trong data-audio.js")
    return json.loads(m.group(1))


def run(cmd):
    return subprocess.check_output(cmd, stderr=subprocess.STDOUT).decode("utf-8", errors="ignore").strip()


def duration(f: Path) -> float:
    return float(run([
        "ffprobe", "-v", "error",
        "-show_entries", "format=duration",
        "-of", "csv=p=0", str(f),
    ]))


def make_silence(path: Path, seconds: float):
    if path.exists():
        return
    run([
        "ffmpeg", "-v", "error", "-y",
        "-f", "lavfi", "-i", "anullsrc=r=24000:cl=mono",
        "-t", str(seconds),
        "-c:a", "libmp3lame", "-b:a", "80k",
        str(path),
    ])


async def main():
    root = Path(__file__).resolve().parent
    tracks = load_tracks(root)

    if "--check" in sys.argv:
        assert len(tracks) == 18, f"Expected 18 chapters, got {len(tracks)}"
        total_segs = sum(len(ch) for ch in tracks)
        print(f"OK: {len(tracks)} chapters / {total_segs} segments loaded from data-audio.js")
        return

    import edge_tts

    cache_root = Path("D:/Gemini/_cache/mein-app-voices-v3") if Path("D:/Gemini").exists() else Path(tempfile.gettempdir()) / "mein-app-voices-v3"
    cache_root.mkdir(parents=True, exist_ok=True)

    pause_short = cache_root / "_pause_09s.mp3"
    pause_chap = cache_root / "_pause_20s.mp3"
    make_silence(pause_short, 0.9)
    make_silence(pause_chap, 2.0)
    short_sec = duration(pause_short)
    chap_sec = duration(pause_chap)

    parts = []
    marks = []
    elapsed = 0.0

    for i, chapter in enumerate(tracks):
        marks.append(round(elapsed, 2))
        for seg_idx, (lang, text) in enumerate(chapter):
            print(f"Tuần {i + 1:02d} · đoạn {seg_idx + 1}/{len(chapter)} ({lang})", flush=True)
            voice = VOICES[lang]
            rate = RATES[lang]
            h = hashlib.sha256(f"{voice}|{rate}|{text}".encode("utf-8")).hexdigest()
            seg_file = cache_root / f"{h}.mp3"

            was_cached = seg_file.exists()
            for attempt in range(6):
                try:
                    if not seg_file.exists():
                        await edge_tts.Communicate(text, voice, rate=rate).save(str(seg_file))
                    sec = duration(seg_file)
                    if sec < 0.8:
                        raise ValueError("Short segment")
                    break
                except Exception as exc:
                    seg_file.unlink(missing_ok=True)
                    if attempt == 5:
                        raise
                    wait = [3, 6, 10, 15, 22][attempt]
                    print(f"  -> retry {attempt + 1}/5 after {wait}s ({type(exc).__name__})", flush=True)
                    await asyncio.sleep(wait)
            if not was_cached:
                await asyncio.sleep(0.8)

            elapsed += sec
            parts.append(f"file '{seg_file.name}'")
            if seg_idx < len(chapter) - 1:
                elapsed += short_sec
                parts.append(f"file '{pause_short.name}'")

        if i < len(tracks) - 1:
            elapsed += chap_sec
            parts.append(f"file '{pause_chap.name}'")

    listing = cache_root / "tracks.txt"
    listing.write_text("\n".join(parts), encoding="ascii")

    out_tmp = cache_root / "out.mp3"
    out_final = root / "Methodik-VI-DE.mp3"
    run([
        "ffmpeg", "-v", "error", "-y",
        "-f", "concat", "-safe", "1", "-i", str(listing),
        "-c:a", "libmp3lame", "-b:a", "96k",
        "-metadata", "title=Methodik 3.0 - 18 bai nghe song ngu (Goethe DLL)",
        "-metadata", "artist=Mein App - Quang",
        str(out_tmp),
    ])

    shutil.copyfile(out_tmp, out_final)
    (root / "chapters.js").write_text(f"window.cues = {json.dumps(marks)};\n", encoding="utf-8")
    print(f"Xong! Tệp MP3 ({round(elapsed / 60, 1)} phút): {out_final}")


if __name__ == "__main__":
    asyncio.run(main())
