#!/usr/bin/env python3
"""Print all open questions (hidden markers) from every drug data file.
Usage: python3 tools/open-questions.py
Markers: top-level "openQuestions" list in data/v2/<drug>.json, and "q": "Qnn" on schemes that depend on a question."""
import json,glob
for f in sorted(glob.glob('data/v2/*.json')):
    d=json.load(open(f,encoding='utf-8'))
    if not isinstance(d,dict) or 'openQuestions' not in d: continue
    print('==',d.get('drug',f))
    used={}
    for i in d.get('indications',[]):
        for o in i['options']:
            if 'q' in o: used.setdefault(o['q'],[]).append(o['id'])
    for q in d['openQuestions']:
        print(f"{q['id']}  [{q['where']}]  schemes: {', '.join(used.get(q['id'],[])) or '-'}\n     {q['q']}")
