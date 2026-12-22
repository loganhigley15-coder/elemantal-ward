# Elemental Weaving: Elemental Ward

A stationary, first-person WebXR defense game for Quest 2, Quest 3, and Quest 3S Browser. It uses A-Frame 1.6.0, inline JavaScript, procedural geometry, and synthesized Web Audio. There is no player locomotion or snap-turning.

## Run locally

Serve this directory over HTTPS or `localhost` (WebXR requires a secure context), then open it in Meta Quest Browser. For example:

```sh
python3 -m http.server 8000
```

Open `http://localhost:8000` on the same machine for the desktop version. For Quest testing, publish the site over HTTPS. A-Frame 1.6.0 is loaded from its official CDN and cached by the service worker when available. The first visit needs internet access; revisit after the service worker installs to use the cached app offline.

## Controls

- Fire: punch with a fist, or hold a controller trigger and thrust. Hold both hands forward with both triggers (or open palms) for a twin stream.
- Water: sweep a hand across either glowing basin; make a quick downward lock to raise an ice wall. Trigger/pinch shatters it into shards.
- Earth: point down and pull upward to lift a boulder, then thrust to launch. Controllers use grip while pointing down.
- Air: sweep an open palm horizontally, or sweep with controller grip, to push acolytes and deflect incoming shots.
- Desktop: keys 1–4 select elements, click or press Space to cast toward the reticle, and drag to look around.

The arena includes elemental acolyte waves, a boss every third wave, attack telegraphs, counter-elements, destructible cover, ice walls, and Fire+Water steam, Earth+Water mud, and Earth+Fire lava reactions. It uses lightweight custom collision/gravity simulation without an external physics library. No paid assets, analytics, accounts, or microtransactions are used.

## Meta Quest / store note

The manifest, 512px SVG/PNG icons, HTTPS hosting, and service worker make the project ready to host as a PWA. A TWA additionally needs an Android wrapper, package identity, and a matching `assetlinks.json`; this source directory is not a signed APK/AAB or an approved Meta Horizon Store listing. Device testing and Meta's current submission/review are separate release steps. WebXR hand tracking is optional at runtime; `local-floor` is required as requested.
