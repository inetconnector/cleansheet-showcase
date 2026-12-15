# CleanSheet v1.0.0 — Integration Architecture

1. **Host Application** (Python, C#, Go, Rust, Java, PHP, C/C++, or Browser WASM) prepares structured input (`samples/inputs/kpi_sheet.csv`).
2. **Stable C-ABI / WASM Boundary** (`cleansheet_ffi`) executes deterministically with zero external network calls.
3. **Offline Ed25519 Licensing** (`CLEANSHEET1.0-1....`) verifies entitlements air-gapped.
4. **Verified Supply Chain:** BSI TR-03183-2 CycloneDX 1.6 SBOM published at https://renderlabels.com/sbom/.
