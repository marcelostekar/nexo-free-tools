# nexo-free-tools

Four free, single-file web tools that run entirely in your browser (no server, no accounts, data stays local). English and Spanish UI.

Cuatro herramientas web gratuitas de un solo archivo que funcionan 100 % en tu navegador (sin servidor ni cuentas; los datos no salen de tu equipo). Interfaz en español e inglés.

| Tool | What it does | Live |
|---|---|---|
| UTM link builder | Builds campaign links, normalizes tags, bulk mode, history | https://tools.nexoaudit.com/apps/utm.html |
| Email signature generator | HTML signature for Gmail/Outlook, escaped output, https-only links | https://tools.nexoaudit.com/apps/firma-email.html |
| Phishing detective (game) | 10-message quiz: scam or legitimate? Clues and explanations, ES/EN | https://tools.nexoaudit.com/apps/detective-phishing.html |
| Automation ROI calculator | Hours and money lost to manual tasks, payback in months | https://tools.nexoaudit.com/apps/roi-automatizacion.html |

## Structure
- `src/core.js`: shared helpers (i18n, DOM, storage, CSV).
- `src/shell.html`: page template and self-test hook (`?test`).
- `src/apps/*.js`: one file per app, each exposing `render()` and `test()`.
- `dist/*.html`: built single-file apps, ready to open or deploy.

## Build and test
```
CHROME_PATH="/path/to/chrome" python -I build.py
```
Builds each app into `dist/` and runs its tests in headless Chrome (the page sets its title to `TEST:PASS` or lists failures). Requires Python 3 and Chrome/Chromium.

## Notes
- Built with AI assistance (Claude) and reviewed and tested by the author before publishing.
- Informational tools; not legal, tax or security advice.
- License: MIT. Author: Marcelo Stekar · [Nexo Audit](https://nexoaudit.com)

The paid tools (invoice maker, security policy generator, self-assessment, planner, expense tracker) are not part of this repository.
