#!/usr/bin/env python3
"""Transfer a Zhiyan task to the installed spoken-script-engine v3.0.2."""
import argparse
import hashlib
import json
import re
import subprocess
import sys
import zipfile
from pathlib import Path

REQUEST = "zhiyan-spoken-request/1"
RESPONSE = "zhiyan-spoken-opening-return/1"
PLATFORMS = {"douyin": "douyin", "xiaohongshu": "xiaohongshu", "wechat": "channels"}
OBJECTIVES = {"G01":"awareness","G02":"education","G03":"awareness","G04":"trust","G05":"inquiry","G06":"purchase","G07":"retention","G08":"trust"}
CONTENT = {"compare": "comparison", "learn": "diagnosis", "lead": "planning", "trust": "tutorial"}
ID = re.compile(r"[A-Za-z0-9_-]{1,120}")


def read(path):
    return json.loads(Path(path).read_text(encoding="utf-8"))


def data(value):
    return json.dumps(value, ensure_ascii=False, indent=2).encode()


def digest(blob):
    return hashlib.sha256(blob).hexdigest()


def load_request(path):
    with zipfile.ZipFile(path) as archive:
        for header in ("manifest.json", "request.txt"):
            if archive.getinfo(header).file_size > 4 * 1024**2:
                raise ValueError("request header exceeds size limit")
        value = json.loads(archive.read("manifest.json"))
        if value.get("format") != REQUEST or not ID.fullmatch(value["id"]):
            raise ValueError("unsupported request format")
        refs = value["attachments"] + value.get("selectedKnowledge", [])
        files = {}
        total = 0
        for entry in refs:
            name = entry["path"]
            if name in files or not re.fullmatch(r"(originals|knowledge)/[A-Za-z0-9_-]+\.[a-z0-9]+", name):
                raise ValueError("invalid archive entry: "+name)
            info = archive.getinfo(name)
            total += info.file_size
            if info.file_size > 20 * 1024**2 or total > 96 * 1024**2:
                raise ValueError("archive exceeds media limits")
            blob = archive.read(info)
            if digest(blob) != entry["sha256"] or ("size" in entry and len(blob) != entry["size"]):
                raise ValueError("archive digest mismatch: "+name)
            files[name] = blob
        return value, archive.read("request.txt"), files


def prepare(request, skill, work):
    item, instructions, files = load_request(request)
    task = item["task"]
    if not task.get("audience") or task["audience"] == "受众待识别":
        raise ValueError("a concrete audience is required")
    work.mkdir(parents=True, exist_ok=False)
    request_path = work / "request.txt"
    request_path.write_bytes(instructions)
    originals = []
    for name, body in files.items():
        out = work / name
        out.parent.mkdir(exist_ok=True)
        out.write_bytes(body)
        originals.append(out)
    rows = dict(item["rows"])
    evidence = []
    for index, raw in enumerate(task["evidence"], start=1):
        if raw.get("text"):
            evidence.append({"id":f"FACT-{index:02}","text":raw["text"],"source":raw["name"]+" · "+raw["location"],"status":"provided"})
    platform = PLATFORMS[task["platform"]]
    goal = next((row["title"] for doc in item["knowledge"]["files"] for row in doc.get("rows", []) if row["id"] == task["goal"]), task["goal"])
    context = {
        "task_id": item["id"], "topic": rows.get("选题") or task["name"], "audience":task["audience"],
        "goal":goal, "platforms":[platform], "facts":evidence,
        "content_context":{
            "scene": task.get("offer") or task["name"],
            "problem": task.get("barrier") or rows.get("内容切入点") or task["name"],
            "memory_point": rows.get("内容切入点") or item["strategy"]["path"], "content_type":"竖屏口播",
        },
        "voice_profile": (task.get("account") or {}).get("constraints") or "自然、清晰、以用户决策为中心",
        "production_resources": [
            {"id":entry["id"],"description":entry["name"],"status":"available","evidence_role":"production_only"}
            for entry in item["attachments"]
        ] + [{"id":"draft-visual","description":"待拍的口播或演示画面","status":"planned","evidence_role":"production_only"}],
        "objective": OBJECTIVES.get(task["goal"], "education"),
        "input_resolution": [f'知演工作台 {item["knowledge"]["revision"]} · 本次原件按用户提供记录，发布效果待核。'],
        "content_task":CONTENT.get(item["strategy"]["key"],"planning"),
        "count_per_platform":{platform:1},
    }
    brief = work / "brief.json"
    brief.write_bytes(data(context))
    command = [sys.executable,str(skill/"scripts/run_pipeline.py"),"intake","--run",str(work/"run"),
               "--input",str(brief),"--request",str(request_path)]
    for source in originals:
        command.extend(["--source",str(source)])
    subprocess.run(command,check=True)


def return_openings(request, skill, work, input_file, output):
    item, instructions, files = load_request(request)
    run = work / "run"
    brief = read(run/"brief.json")
    installed_assets = read(run/"asset-pack.json")
    source_manifest = read(run/"source-manifest.json")
    if brief["task_id"] != item["id"] or source_manifest["sources"][0]["sha256"] != digest(instructions):
        raise ValueError("return task does not match the skill run")
    if sorted(row["sha256"] for row in source_manifest["sources"][1:]) != sorted(map(digest,files.values())):
        raise ValueError("skill intake sources no longer match the request")
    eligible = {row["asset_id"] for row in installed_assets["assets"] if row["source_path"] == "shared/spoken-hooks.jsonl"}
    materials = {row["id"] for row in brief["production_resources"]}
    facts = {row["id"] for row in brief["facts"]}
    candidates = read(input_file)["opening_candidates"]
    if not 2 <= len(candidates) <= 30 or len({row["mechanism_id"] for row in candidates}) < 2:
        raise ValueError("At least two distinct opening mechanisms are required")
    if len({row["id"] for row in candidates}) != len(candidates):
        raise ValueError("Candidate IDs must be unique")
    for row in candidates:
        if row["platform"] not in brief["platforms"] or row["mechanism_id"] not in eligible:
            raise ValueError("candidate platform/mechanism is outside the installed skill intake")
        if any(not row[key].strip() for key in ("id","plan_id","cover_main","cover_sub","hook","suspense")):
            raise ValueError("candidate has a blank editorial field")
        if not row["first_shot"]["visual"].strip() or row["first_shot"]["material_id"] not in materials:
            raise ValueError("first shot material is not declared in the skill run")
        if not set(row["proof_fact_ids"]) <= facts:
            raise ValueError("proof fact missing")
    panel_file = work / "opening-panel.json"
    subprocess.run([sys.executable,str(skill/"scripts/prepare_openings.py"),"--brief",str(run/"brief.json"),
                    "--candidates",str(input_file),"--output",str(panel_file)],check=True)
    panel = read(panel_file)
    result = {
        "format":RESPONSE,"id":item["id"],"workflow":item["workflow"],"taskName":item["task"]["name"],
        "knowledgeRevision":item["knowledge"]["revision"],"asset":item["task"].get("asset"),
        "rows":item["rows"],"attachments":item["attachments"],"skillRelease":"3.0.2",
        "panel":panel["panel"],"panelSha256":panel["panel_sha256"],"reviewStatus":"PENDING_FIRST8_REVIEW",
    }
    with zipfile.ZipFile(output,"x",compression=zipfile.ZIP_DEFLATED) as archive:
        archive.writestr("manifest.json",data(result))
        for key,value in files.items():
            if key.startswith("originals/"):
                archive.writestr(key,value)
    print(output)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("operation",choices=["intake","return-openings"])
    parser.add_argument("request",type=Path)
    parser.add_argument("--skill",type=Path,required=True)
    parser.add_argument("--work",type=Path,required=True)
    parser.add_argument("--candidates",type=Path)
    parser.add_argument("--out",type=Path)
    args = parser.parse_args()
    metadata = read(args.skill / "PACKAGE-METADATA.json")
    if (metadata.get("package_name"),metadata.get("skill_package_version")) != ("spoken-script-engine","3.0.2"):
        raise ValueError("This adapter targets the installed v3.0.2 entry point")
    if args.operation == "intake":
        prepare(args.request,args.skill,args.work)
    elif args.candidates and args.out:
        return_openings(args.request,args.skill,args.work,args.candidates,args.out)
    else:
        parser.error("return-openings requires --candidates and --out")


if __name__ == "__main__":
    try:
        main()
    except (OSError,ValueError,KeyError,zipfile.BadZipFile,subprocess.CalledProcessError) as error:
        print(error,file=sys.stderr)
        sys.exit(2)
