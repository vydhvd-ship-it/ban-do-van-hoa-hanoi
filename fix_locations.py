#!/usr/bin/env python
# -*- coding: utf-8 -*-
import re
import json

# Read the corrupted file
with open('src/data/locations.ts', 'r', encoding='utf-8') as f:
    content = f.read()

# Remove the regex lookahead patterns that were inserted
content = content.replace('(?=\n  {\n    id:)', '')

# Write back the cleaned file
with open('src/data/locations.ts', 'w', encoding='utf-8') as f:
    f.write(content)

print("Fixed locations.ts - removed corrupted regex patterns")
