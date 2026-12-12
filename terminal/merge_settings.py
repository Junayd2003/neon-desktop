"""Merge windows-terminal-neon.json into Windows Terminal's settings.json, keeping the user's own profiles.
Run: python merge_settings.py <settings.json> [--selftest]
Adds/replaces the Neon Blue scheme and theme, sets the window theme and the profile defaults it lists."""
import json, os, re, sys

NEON = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'windows-terminal-neon.json')


def load(path):
    text = open(path, encoding='utf-8-sig').read()
    try:
        return json.loads(text)
    except ValueError:   # Terminal allows // comments and trailing commas; drop whole-line comments and retry
        text = re.sub(r'(?m)^\s*//.*$', '', text)
        return json.loads(re.sub(r',(\s*[}\]])', r'\1', text))


def merge(cfg, neon):
    for key in ('schemes', 'themes'):
        names = {x['name'] for x in neon[key]}
        cfg[key] = [x for x in cfg.get(key, []) if x.get('name') not in names] + neon[key]
    cfg['theme'] = neon['theme']
    profiles = cfg.setdefault('profiles', {})
    if isinstance(profiles, list):   # old format: a bare list of profiles
        profiles = cfg['profiles'] = {'list': profiles}
    profiles.setdefault('defaults', {}).update(neon['profiles']['defaults'])
    return cfg


if __name__ == '__main__':
    neon = load(NEON)
    if '--selftest' in sys.argv:
        old = {'profiles': [{'name': 'PowerShell'}], 'schemes': [{'name': 'Neon Blue', 'old': 1}, {'name': 'Mine'}]}
        out = merge(old, neon)
        assert out['profiles']['list'] == [{'name': 'PowerShell'}]
        assert [s['name'] for s in out['schemes']] == ['Mine', 'Neon Blue'] and 'old' not in out['schemes'][1]
        assert out['theme'] == neon['theme']
        print('selftest ok'); sys.exit()
    path = sys.argv[1]
    try:
        cfg = load(path)
    except ValueError as e:
        sys.exit(f'Could not read {path} ({e}). Merge terminal/windows-terminal-neon.json by hand instead.')
    json.dump(merge(cfg, neon), open(path, 'w', encoding='utf-8'), indent=4, ensure_ascii=False)
    print('Windows Terminal: Neon Blue scheme merged')
