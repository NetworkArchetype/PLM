# v0.3.000001 — PLM warp testing revision

Testing branch: plm-warp-testing. Previous repository version: v0.3.000000.
This patch version captures the archived conversation, mathematical diagnostic, five standalone demos, and corrected QA from revision 2026-11-30-r1. The repository VERSION and formalized Python package version metadata are synchronized; Python packaging may normalize the zero-padded patch to 0.3.1.

Verified prior revision ba2406d0ef459c60654940e44de846179fe104b9: GitHub Actions run 46572387137 completed successfully in all four jobs (model, Chromium, Firefox, WebKit). The separate np-hard-validation and qa-matrix workflows failed. This is a testing snapshot, not a production release or a claim of physical warp propulsion.

A narrowly scoped CI tagging job is configured to create the exact matching tag only after the new commit passes the model and three browser jobs. It never force-pushes or modifies an existing tag. Tag creation is not assumed successful until confirmed by the remote ref. No master changes.
