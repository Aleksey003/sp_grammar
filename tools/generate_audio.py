#!/usr/bin/env python3
"""Генерує mp3 для всіх іспанських фраз через edge-tts і пише audio/manifest.js.

Запуск:
    pip3 install edge-tts
    python3 tools/generate_audio.py

Скрипт пропускає фрази, для яких файл уже існує. Змінений текст отримує новий файл,
бо ім'я файлу залежить від хешу тексту і голосу.
"""
import asyncio
import hashlib
import json
import subprocess
import sys
from pathlib import Path

import edge_tts

ROOT = Path(__file__).resolve().parent.parent
AUDIO_DIR = ROOT / "audio"
VOICES = {
    "male": "es-ES-AlvaroNeural",    # інструктор
    "female": "es-ES-ElviraNeural",  # учень і решта
}
RATE = "-5%"
PARALLEL = 8


def load_phrases():
    out = subprocess.check_output(["node", str(ROOT / "tools" / "phrases.js")])
    return json.loads(out)


def file_name(text, voice):
    digest = hashlib.sha1(f"{voice}|{text}".encode("utf-8")).hexdigest()[:12]
    return f"{voice}-{digest}.mp3"


async def generate(item, semaphore, counter):
    path = AUDIO_DIR / item["file"]
    if path.exists() and path.stat().st_size > 0:
        return False
    async with semaphore:
        for attempt in range(5):
            try:
                comm = edge_tts.Communicate(item["text"], VOICES[item["voice"]], rate=RATE)
                await comm.save(str(path))
                counter[0] += 1
                if counter[0] % 250 == 0:
                    print(f"  створено нових mp3: {counter[0]}...", flush=True)
                return True
            except Exception as err:  # мережа може збоїти
                if attempt == 4:
                    raise
                print(f"  повтор {attempt + 1} для «{item['text']}»: {err}", file=sys.stderr, flush=True)
                await asyncio.sleep(1.5 * (attempt + 1))


async def main():
    AUDIO_DIR.mkdir(exist_ok=True)
    phrases = load_phrases()
    for item in phrases:
        item["file"] = file_name(item["text"], item["voice"])

    semaphore = asyncio.Semaphore(PARALLEL)
    counter = [0]
    results = await asyncio.gather(*(generate(item, semaphore, counter) for item in phrases))
    created = sum(1 for r in results if r)

    # Нові файли дають нові імена, тому прибираємо файли, яких немає в маніфесті.
    keep = {item["file"] for item in phrases}
    removed = 0
    for old in AUDIO_DIR.glob("*.mp3"):
        if old.name not in keep:
            old.unlink()
            removed += 1

    manifest = {item["text"]: "audio/" + item["file"] for item in phrases}
    (AUDIO_DIR / "manifest.js").write_text(
        "// Створено tools/generate_audio.py. Не редагуйте вручну.\n"
        "window.AUDIO_MANIFEST = " + json.dumps(manifest, ensure_ascii=False, indent=1) + ";\n",
        encoding="utf-8",
    )
    print(f"Фраз: {len(phrases)}, створено: {created}, видалено старих: {removed}")


if __name__ == "__main__":
    asyncio.run(main())
