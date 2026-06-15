#!/usr/bin/env python3
# -*- coding: utf-8 -*-
import re

with open('src/data/idioms.ts', 'r', encoding='utf-8') as f:
    content = f.read()

words = re.findall(r"word: '([^']+)'", content)
print(f'现有成语数量：{len(words)}')
print('前20个：', words[:20])
print('后20个：', words[-20:])

# 保存到文件供后续使用
with open('existing_words.txt', 'w', encoding='utf-8') as f:
    for w in words:
        f.write(w + '\n')
