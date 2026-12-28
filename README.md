# andreasmartensson.com

Portal and project index for `andreasmartensson.com`.

This repo owns:

- the main landing page and project cards
- static pages for the Android projects `AMCDM/` and `SlopeTrace/`
- static hosted builds that intentionally live under the main domain, such as `99-natter-pa-kronan/`

Project source code lives in its own repo. The portal links to the projects.

## Project catalogue

The home page highlights three projects and lists all three construction tools
under More projects. The full catalogue lives at `/projects/`. The previous
`/projekt/` address also works. Both views show project links alongside the
Details control, so opening the description is optional.

Both views use the same public descriptions in `src/projects.ts`. Choose a direct
link, a login link, an account-only label, or a description with an optional
public link. Review the text and links before adding them to the public repository.
The tests in `tests/projects.test.mjs` track the reviewed destinations.

The simulator still comes from the Norrbotten trailer. The portal and the static
Android pages share the illustrations and wordmark under `public/vibe/`.

### Android availability

SlopeTrace is offline. Prospective AMC Download Manager testers can join the
[Google Group](https://groups.google.com/g/amc-download-manager-testers/about) without approval. Use the same Google
account for group membership and Google Play. The website opens Google's
account chooser and returns visitors to the public group information page.
Only group owners can see the conversation list at the group's root URL.
In Play Console, select Google Groups under Closed testing → Alpha → Testers
and use `amc-download-manager-testers@googlegroups.com` for the tester list.
Keep individual tester details out of this public repo.

Testers must [opt in on Google Play](https://play.google.com/apps/testing/se.andreasmartensson.downloadmanager)
after joining the group. The 14 days begin at opt-in. The third step links
directly to the [Play Store listing](https://play.google.com/store/apps/details?id=se.andreasmartensson.downloadmanager)
for installation. Before deploying, verify both links under Closed testing →
Alpha → Testers and open them with a group member's Google account.

All three links work without JavaScript. The guide highlights the next step
in the current tab without checking membership or tracking testers. To help
someone resume, share `/AMCDM/#opt-in` after joining the group or
`/AMCDM/#install` after Google Play confirms enrolment.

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
