# Git & GitHub – EWA BAGS

## Remote (origin = EWA-BAGS)

Repozytorium na GitHubie: **[wieczor26/EWA-BAGS](https://github.com/wieczor26/EWA-BAGS)**

### Ustawienie origin na EWA-BAGS

```bash
git remote set-url origin https://github.com/wieczor26/EWA-BAGS.git
```

### Sprawdzenie remote

```bash
git remote -v
```

Oczekiwane:
- `origin` → `https://github.com/wieczor26/EWA-BAGS.git` (fetch + push)

### Push do GitHub

```bash
git push -u origin main
```

Albo przez skrypt (commit + push):

```bash
pnpm push "✨ feat: opis zmiany"
```

---

## Drugi remote (opcjonalnie)

Jeśli chcesz trzymać też link do innego repo (np. sst-monorepo):

```bash
git remote add sst https://github.com/wieczor26/sst-monorepo.git
```

Wtedy:
- `origin` → EWA-BAGS
- `sst` → sst-monorepo

Push do EWA-BAGS: `git push origin main`  
Push do sst: `git push sst main`
