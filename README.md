# andreasmartensson.com

Portal and project index for `andreasmartensson.com`.

This repo owns:

- the main landing page and project cards
- static pages for the Android projects `AMCDM/` and `SlopeTrace/`
- static hosted builds that intentionally live under the main domain, such as `99-natter-pa-kronan/`

Project source code lives in its own repo. The portal links to the projects.

## Project catalogue

The home page highlights three projects. The full catalogue lives at `/projects/`. The previous `/projekt/` address also works.
Both views use the same public descriptions in `src/projects.ts`. Choose a direct
link, a login link, an account-only label, or a description with an optional
public link. Review the text and links before adding them to the public repository.
The tests in `tests/projects.test.mjs` track the reviewed destinations.

The simulator still comes from the Norrbotten trailer. The portal and the static
Android pages share the illustrations and wordmark under `public/vibe/`.

### Android availability

SlopeTrace is offline. AMC Download Manager accepts requests by email for a
closed test on Google Play. In Play Console, add an approved tester’s Google Play
address to the closed track’s tester list, save and send them the opt-in link
from the Testers tab. The tester must join with that account. The site does
not enroll anyone automatically. Keep tester details out of this public repo.

Keep app packages out of `public/`. Include `dist/.htaccess` when deploying the
site so old package URLs return HTTP 410 even if the host still has a copy.
Check the former APK and ZIP URLs for both apps after deployment.

## Local Development

```bash
npm ci
npm run dev
```

Use Node.js 22.12 or later. Run `npm test`, `npm run lint` and `npm run build`
before review. To test the built site locally, run `npm run preview`.

## Deploy

Deploy is manual through GitHub Actions. Use `action=check` to verify the target and `action=deploy` to publish after an explicit deploy decision.

Required repository secrets:

```text
DEPLOY_HOST
DEPLOY_PORT
DEPLOY_USER
DEPLOY_PATH
SFTP_PASS
```
