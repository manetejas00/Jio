import os
import re
import glob
from PIL import Image

src_files = glob.glob("src/**/*", recursive=True)
image_refs = set()
pattern = re.compile(r"""['"](/(?:images|detail|brand)/[^'"]+\.(?:webp|jpg|jpeg|png|mp4|svg))['"]""")

for f in src_files:
    if os.path.isfile(f) and f.endswith((".ts", ".tsx", ".js", ".jsx", ".css", ".module.css")):
        with open(f, "r", encoding="utf-8", errors="ignore") as fp:
            content = fp.read()
            for match in pattern.findall(content):
                image_refs.add((f, match))

print(f"Total unique image references found: {len(image_refs)}")
missing = []
for file_path, img_url in sorted(image_refs):
    disk_path = "public" + img_url
    if not os.path.exists(disk_path):
        missing.append((file_path, img_url, disk_path))
    else:
        size_kb = os.path.getsize(disk_path) // 1024
        dims = "N/A"
        if disk_path.endswith((".webp", ".jpg", ".jpeg", ".png")):
            try:
                with Image.open(disk_path) as im:
                    dims = f"{im.width}x{im.height}"
            except Exception as e:
                dims = f"Error: {e}"
        print(f"OK: {img_url:50} ({dims:10}, {size_kb:4}KB) <-- {file_path}")

if missing:
    print("\nMISSING / BROKEN ASSETS:")
    for m in missing:
        print(f"  {m[1]} referenced in {m[0]} (not found at {m[2]})")
else:
    print("\nSUCCESS: ALL REFERENCED ASSETS VERIFIED ON DISK! ZERO BROKEN LINKS.")
