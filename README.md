# LiveOps Playbook waitlist

Waitlist page for the February 2027 LiveOps Playbook cohort: 3 live working sessions, 8 seats, €1,000.
Signups post directly to Kit (ConvertKit) form 10150569 via the public v3 API. The request still sends `fields.source` as `liveops-playbook-waitlist`.

- **Live**: https://liveops.anastasiakuprina.com (via GitHub Pages, CNAME in repo root)
- **Fallback URL**: https://kuprinaga.github.io/liveops-playbook-waitlist/

The Vite app lives in `site/`. `npm run build` typechecks, builds, checks the Kit payload, and copies `dist/` to the repo root, which GitHub Pages serves.

## DNS (Namecheap)
CNAME record: host `liveops` → `kuprinaga.github.io` (TTL automatic).
