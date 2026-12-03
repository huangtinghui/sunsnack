# SunSnack (hi-fi prototype)

A proactive daylight nudge for Chinese students in their first UK winter: when you are free, it is light and it is dry, it suggests one short walk outside and gets you back before sunset.

- University of Birmingham, HCI Design Challenge "Sensing for Benefit", 2026. Student project.
- This repository holds only the built web app (a static PWA), served by GitHub Pages. No server, no accounts, no tracking; settings stay in your browser. The only network request is the Open-Meteo weather forecast for the campus point.
- Location is off by default. If a student switches it on, the browser position is read once when the app or a suggestion opens, used on the phone to find nearby shops, and never stored or sent. Shop, stop and footpath data from OpenStreetMap is bundled in the app.
- The demo mode uses simulated time and weather. Quotes in the evidence view are anonymised (R01–R08, and U1–U2, relayed by the team) and translated.
- Data: Open-Meteo (CC BY 4.0), NOAA solar equations, OpenStreetMap contributors (ODbL). Build: prototype v2.7 (3 Dec 2026).
- The prototype code was written with Claude (GenAI) from the team's research and rules, and reviewed by the team.

Open on a phone: Safari → Share → Add to Home Screen.
