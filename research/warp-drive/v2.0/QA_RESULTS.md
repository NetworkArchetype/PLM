# QA evidence

Local Python model: all built-in assertions passed; final XGA residual -8.929104508509367e-05; 30 checksum records verified.

Local Chromium via Playwright, 390x844 viewport, network requests blocked: reconstructed copies of the reviewed JavaScript with explicit DOM references passed initialization, SVG polyline presence, reset and finite-output checks at 18 slider endpoints (equilibrium 2, quantum 2, warp 6, energy 4, XGA 4). Initial test harness reused a document and hit lexical redeclaration; fresh navigation per app resolved the harness issue. No app errors on the successful run.

Scope: local browser tests used reconstructed script copies, not a byte-for-byte repository checkout (GitHub DNS unavailable in local runtime). Full repository file tests in Chromium, Firefox and WebKit are configured in GitHub Actions; remote execution status is unverified. No physical propulsion validation is implied.
