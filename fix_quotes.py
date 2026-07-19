import re
import sys

filepath = r'C:\Users\张浩lauv\OneDrive\桌面\网站11\mindmap-ai\src\lib\data.ts'

with open(filepath, 'r', encoding='utf-8') as f:
    content = f.read()

# Strategy: find " that appears between CJK characters
LEFT_Q = '\u201c'
RIGHT_Q = '\u201d'
cjk = r'[\u4e00-\u9fff\u3000-\u303f\uff00-\uffef]'
cjk_pattern = re.compile('(' + cjk + ')"(' + cjk + ')')
content = cjk_pattern.sub(lambda m: m.group(1) + LEFT_Q + m.group(2), content)

# Second pass for closing quotes
cjk_pattern2 = re.compile('(' + cjk + ')"(' + cjk + '|[，。；、])')
content = cjk_pattern2.sub(lambda m: m.group(1) + RIGHT_Q + m.group(2), content)

# Check: find any remaining problematic patterns
remaining = re.findall(cjk + '"' + cjk, content)
if remaining:
    print(f'WARNING: {len(remaining)} remaining')
else:
    print('All inner quotes fixed successfully')

with open(filepath, 'w', encoding='utf-8') as f:
    f.write(content)

print(f'File written: {filepath}')
