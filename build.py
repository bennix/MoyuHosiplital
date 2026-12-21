"""Produce the self-contained offline edition, including both voice packs."""
from pathlib import Path

root = Path(__file__).resolve().parent
html = (root / 'play.html').read_text()
html = html.replace('<link rel="stylesheet" href="style.css">', '<style>\n' + (root / 'style.css').read_text() + '\n</style>')
for part in ('i18n', 'sim', 'art', 'world', 'radio', 'radio-en', 'game'):
    html = html.replace(f'<script src="{part}.js"></script>', '<script>\n' + (root / (part + '.js')).read_text() + '\n</script>')
(root / '摸鱼医院.html').write_text(html)
