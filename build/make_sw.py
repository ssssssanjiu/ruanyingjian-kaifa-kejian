"""给部署包填好离线预缓存清单：python3 build/make_sw.py <部署包目录>

部署包里要有从仓库拷过去的 sw.js（模板，VERSION = 'dev'、FILES = []）。
这里把包里所有要上线的文件列进 FILES（每个带内容哈希），VERSION 取整体哈希，原地改写包里的 sw.js。
先缓存页面和代码，再缓存图片，最后是视频、大文件；同类里小的先下。
"""
import hashlib
import json
import os
import sys

SKIP_DIRS = {'.vercel', '.git', 'node_modules'}
SKIP_FILES = {'sw.js', 'vercel.json', '.gitignore', '.DS_Store'}


def rank(p, size):
    ext = os.path.splitext(p)[1].lower()
    if p in ('index.html', 'deck.html'):
        g = 0
    elif ext in ('.js', '.css', '.woff2', '.json', '.svg'):
        g = 1
    elif ext in ('.jpg', '.jpeg', '.png', '.webp', '.gif'):
        g = 2
    else:
        g = 3
    return (g, size, p)


def main(root):
    sw_path = os.path.join(root, 'sw.js')
    src = open(sw_path, encoding='utf-8').read()
    a, b = "const VERSION = 'dev';", 'const FILES = [];'
    if a not in src or b not in src:
        sys.exit('sw.js 不是模板（VERSION / FILES 那两行找不到），先从仓库重新拷一份')
    items = []
    for dp, dn, fn in os.walk(root):
        dn[:] = [d for d in dn if d not in SKIP_DIRS]
        for f in fn:
            if f in SKIP_FILES and dp == root or f == '.DS_Store':
                continue
            full = os.path.join(dp, f)
            p = os.path.relpath(full, root).replace(os.sep, '/')
            data = open(full, 'rb').read()
            items.append((rank(p, len(data)), p, hashlib.sha1(data).hexdigest()[:12], len(data)))
    items.sort()
    files = [[p, h] for _, p, h, _ in items]
    version = hashlib.sha1(json.dumps(files).encode()).hexdigest()[:12]
    src = src.replace(a, f"const VERSION = '{version}';").replace(b, 'const FILES = ' + json.dumps(files, ensure_ascii=False) + ';')
    open(sw_path, 'w', encoding='utf-8').write(src)
    print(f'sw.js: {len(files)} 个文件，{sum(s for *_, s in items) / 1e6:.1f} MB，版本 {version}')


if __name__ == '__main__':
    main(sys.argv[1])
