# CleanSheet v1.0.0 — Integrationsarchitektur

1. **Host-Anwendung** (Python, C#, Go, Rust, Java, PHP, C/C++ oder Browser-WASM) übergibt strukturierte Eingaben (`samples/inputs/kpi_sheet.csv`).
2. **Stabile C-ABI / WASM-Grenze** (`cleansheet_ffi`) arbeitet deterministisch und 100 % ohne Netzwerkkontakt.
3. **Offline-Ed25519-Lizenzierung** (`CLEANSHEET1.0-1....`) prüft Lizenzen vollständig air-gapped.
4. **Verifizierte Lieferkette:** BSI TR-03183-2 CycloneDX 1.6 SBOM unter https://renderlabels.com/sbom/.
