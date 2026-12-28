# /// script
# requires-python = ">=3.10"
# dependencies = ["pypdf"]
# ///
"""Puts everything in knowledge/ (pdf, md, txt, csv) into knowledge.js, which Kat answers from.
Run after every change there: uv run knowledge.py   Then deploy."""
import json, pathlib, re, sys
from pypdf import PdfReader

ROOT = pathlib.Path(__file__).resolve().parent
LIMIT = 200_000   # letters. All of it is sent with every chat message, so more text costs more and answers slower.
parts, bad = [], []
for f in sorted((ROOT / 'knowledge').iterdir()):
    if f.name == 'README.md' or f.name.startswith('.'):
        continue
    if f.suffix.lower() == '.pdf':
        pages = [(p.extract_text() or '').strip() for p in PdfReader(f).pages]
        empty = [i for i, t in enumerate(pages, 1) if len(t) < 20]
        if empty:
            bad.append(f'{f.name}: almost no text on page {", ".join(map(str, empty))}. A scan or a picture? Type that part into a .txt file.')
        text = re.sub(r'[\x00-\x08\x0b-\x1f]', '', '\n\n'.join(pages))
        if re.search('[\u0900-\u097F]', text):
            bad.append(f'{f.name}: Nepali text from a PDF often has letters in the wrong order. Read it in knowledge.js; a .txt or .md file is safer.')
    elif f.suffix.lower() in ('.md', '.txt', '.csv'):
        text = f.read_text(encoding='utf-8-sig')
    else:
        bad.append(f'{f.name}: not read. Save it as PDF or .txt.')
        continue
    if text.strip():
        parts.append(f'<file name={json.dumps(f.name, ensure_ascii=False)}>\n{text.strip()}\n</file>')

out = '\n\n'.join(parts)
if len(out) > LIMIT:
    sys.exit(f'Too much text: {len(out):,} letters, the limit is {LIMIT:,}. Take something out of knowledge/.')
(ROOT / 'knowledge.js').write_text('// made by knowledge.py from the files in knowledge/, do not edit\nexport default ' + json.dumps(out, ensure_ascii=False) + ';\n', encoding='utf-8')
print(f'{len(parts)} files, {len(out):,} letters')
print('\n'.join('LOOK: ' + b for b in bad))
