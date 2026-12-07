"""Attach photos and credits to data.json, build thumbnails and credits.json. By NanPan."""
import json, os
from PIL import Image
root = os.path.dirname(os.path.abspath(__file__))
os.chdir(root)
data = json.load(open("data.json"))
main = json.load(open("img/credits-main.json")) if os.path.exists("img/credits-main.json") else []
video = json.load(open("img/credits-video.json")) if os.path.exists("img/credits-video.json") else []
os.makedirs("img/t", exist_ok=True)
by = {c["entry"]: c for c in main}
for e in data:
    c = by.get(e["id"])
    if c and os.path.exists(c["file"]):
        t = f"img/t/{e['id']}.jpg"
        im = Image.open(c["file"]).convert("RGB")
        im.thumbnail((480, 320)); im.save(t, "JPEG", quality=78, progressive=True)
        e["photo"] = {k: c.get(k, "") for k in ("file", "title", "creator", "license", "license_url", "source_url")}
        e["photo"]["thumb"] = t
        e["photo"]["alt"] = c.get("alt") or c.get("shows") or e["name"]
    else:
        e.pop("photo", None)
json.dump(data, open("data.json", "w"), ensure_ascii=False, separators=(",", ":"))
# only credit video plates of films that exist (built into videos.js or in films/)
import re, glob
film_ids = set(re.findall(r'^V\.([\w]+) = ', open("videos.js").read(), re.M)) | {os.path.basename(f)[:-3] for f in glob.glob("films/*.js")}
film_ids = {i.replace("_", "-") for i in film_ids}
film_src = open("videos.js").read() + "".join(open(f).read() for f in glob.glob("films/*.js"))
used = set(re.findall(r'([\w-]+-\d)\.jpg', film_src))
video = [c for c in video if c["entry"] in film_ids and os.path.basename(c["file"])[:-4] in used]
audio = []
for f in ("audio/credits-audio.json", "audio/credits-music.json"):
    if os.path.exists(f):
        audio += [c for c in json.load(open(f)) if os.path.exists(c["file"])]
json.dump(main + video + audio, open("credits.json", "w"), ensure_ascii=False, indent=1)
print(sum(1 for e in data if "photo" in e), "entries with photos;", len(main) + len(video) + len(audio), "credits")
