#!/usr/bin/env python3
"""Static audit of the UI strings flagged in the translation review."""
from pathlib import Path
import sys

ROOT = Path(__file__).resolve().parents[1]
source = (ROOT / 'js/i18n.js').read_text(encoding='utf-8')
required = [
    '08 — SOFTWARE ENGINEERING TSIS #1',
    '14 REQUIREMENTS · 6 STORIES · 9 CRITERIA',
    'Session state', 'Desktop & mobile', 'Documentation', 'Maintainability',
    'Copy Telegram handle',
    'Must have', 'Verified through:', 'Lifecycle', 'Portfolio', 'Interaction',
    'Inclusive interaction', 'Data minimisation', 'Safe links & input',
    'Fast response', 'Modular structure', 'Story:', 'Privacy', 'Security',
    'Performance', 'Audience & goals', 'Requirements addressed:', 'Safe links',
    'Accessibility review',
    'Users can copy the public Telegram handle @amigos030 with confirmation feedback, or follow public social links to get in touch.',
]
missing = [key for key in required if source.count(key) < 2]
if missing:
    print('Translation audit failed; missing KK/RU dictionary entries:')
    for key in missing:
        print(f'- {key}')
    sys.exit(1)
print('Translation key audit passed: 0 gaps in the flagged UI strings (KK and RU).')
print('Approved product/game names and requirement identifiers remain unchanged by design.')
