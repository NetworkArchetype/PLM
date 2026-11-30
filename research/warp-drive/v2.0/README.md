# PLM Hyper–Substance warp research model v2

Source basis: supplied PLM_Thesis_Complete.pdf, AxMule-main/PLM/NASA EM FLUX + PLM = WARP.txt, XGA_METHODOLOGY.md. The original Z expression is ambiguous; no unique physical interpretation is claimed. The thesis explicitly calls the EM proposal speculative.

Run `python model.py` (standard library only). Outputs results.csv and ooda.json. Assertions check equilibrium, threshold, probability range, wall energy sign, controller convergence and checksum integrity.

R=pi*phi/e; W=R(eta-1); beta=kappa*W is an assumed coupling, not a derived law. Hyper is the metric; Substance is total stress-energy. The diagnostic uses the Alcubierre metric with flat spatial slices, unit lapse and shift along x. For f=(1-tanh((r-a)/delta))/2, at r=a in the equatorial plane, df/dr=-1/(2 delta). The Eulerian energy density from the Hamiltonian constraint is -c^4 beta^2/(128 pi G delta^2). This is a local diagnostic, not a full Einstein-Maxwell numerical solver. Ordinary magnetic energy is positive and cannot match this negative density. The model does not establish a physical warp engine.

Quantum demonstration: theta=2*pi*W, p1=sin(theta/2)^2. XGA-inspired controller uses a bounded scalar target and tanh score gradient with SHA-256 truncated checksums; it is not the complete original XGA implementation and controls a numerical parameter only.

Graduate exercise: derive extrinsic curvature and the Hamiltonian constraint; test all stress-energy components, conservation, boundary conditions and causal structure. Compare against a non-PLM parameterization to test whether R adds predictive content. High-school exercise: change eta and observe how W changes; distinguish a computed speed from measured motion. Experimental next step: independent low-energy interferometry with blinded controls for thermal, mechanical and electromagnetic artifacts, using a predeclared physical prediction. No physical experiment was performed.