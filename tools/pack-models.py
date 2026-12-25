"""Shrinks the CAD exports into models/. Usage: pack-models.py <folder with p-<toy>-<n>.json and h-<toy>-<n>.json>"""
import gzip, json, pathlib, sys
src = pathlib.Path(sys.argv[1]); out = pathlib.Path(__file__).parent / "models"; out.mkdir(exist_ok=True)
for toy in ("kicking", "santa", "hippogriff", "owl"):
    turns = [json.loads((src / f"{h}-{toy}-{i}.json").read_text()) for i in range(24) for h in "ph"]
    ids = [b["id"].split("#")[1] for b in turns[0]["bodies"]]
    poses = []
    for t in turns:
        at = {b["id"].split("#")[1]: [round(v, 5) for v in b["matrix"]] for b in t["bodies"]}; poses.append([at[i] for i in ids])
    keep = ("file", "shape", "color", "grams", "print")
    d = {"bodies": [{"id": i, **{k: b[k] for k in keep if k in b}} for i, b in zip(ids, turns[0]["bodies"])],
         "shapes": {k: {"positions": s["positions"], "indices": s["indices"]} for k, s in turns[0]["shapes"].items()}, "poses": poses}
    p = out / f"{toy}.json.gz"; p.write_bytes(gzip.compress(json.dumps(d, separators=(",", ":")).encode(), 9, mtime=0)); print(toy, len(ids), "parts", len(poses), "poses", p.stat().st_size // 1024, "KB")
