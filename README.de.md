<p align="right">
  <a href="./README.md">🇺🇸 English</a> · <strong>🇩🇪 Deutsch</strong>
</p>

# CleanSheet (`v1.0.0`) — Offizielles Public Showcase

[![RenderLabels Suite](https://img.shields.io/badge/RenderLabels-SDK%20Suite-0f766e)](https://renderlabels.com/products/)
[![Version](https://img.shields.io/badge/Version-v1.0.0-0f4c81)](https://renderlabels.com/de/cleansheet/)
[![Rust](https://img.shields.io/badge/Core-Pure%20Rust-ea580c)](https://renderlabels.com/de/cleansheet/)
[![SBOM](https://img.shields.io/badge/BSI%20TR--03183--2-CycloneDX%201.6-047857)](https://renderlabels.com/sbom/cleansheet-1.0.0.cdx.json)
[![License](https://img.shields.io/badge/Demo%20Code-MIT-64748b)](./LICENSE)

> **Zero-Dependency Rust Tabellenkalkulations- & Formel-Engine (XLSX, XLSB, XLS, ODS, CSV, 162 Funktionen)**
>
> 🌐 **Produktseite (DE):** https://renderlabels.com/de/cleansheet/ · 📖 **Handbuch:** https://renderlabels.com/cleansheet/manual.html · 🧪 **Live WASM Playground:** https://renderlabels.com/cleansheet/#playground

![CleanSheet Preview](./samples/previews/preview.svg)

## Überblick & Kernfunktionen

- Read, write, validate, recalculate, and export XLSX, ODS, CSV, TSV, BIFF8 (.xls), HTML, and PDF 2.0
- 162 offline deterministic spreadsheet formula functions with DAG recalculation engine
- Streaming 1,000,000-cell CSV to XLSX conversion at ~689,000 cells/s
- BSI TR-02102-1 OPC signature digest verification (SHA-256/384/512)

- **Unterstützte Plattformen:** `win-x64, linux-x64, linux-x86, linux-arm64, linux-armhf, wasm32`
- **Sprach-Bindings:** `C, C++, C#/.NET, Go, Python, Node.js/WASM, PHP, Java, Rust`
- **Offline-Lizenzierung:** RFC 8032 Ed25519 (`CLEANSHEET1.0-1....`) — kein Phone-Home, keine Telemetrie, 100 % Air-Gap-fähig.

## Branchen- & Einsatzszenarien

| Branche / Anwendungsfall | Typischer Produktions-Workflow |
|---|---|
| **Finanzmodellierung & Controlling** | 162 deterministische Offline-Formelfunktionen ohne Excel-Installation |
| **Multi-Format-ETL** | XLSX, XLSB, ODS, CSV, JSON & HTML lesen/schreiben inkl. Legacy-BIFF8-`.xls`-Import |
| **Automatisierter Berichtsexport** | Direktes Vector-SVG-, PNG- & ISO 32000-2 PDF-2.0-Rendering |
| **Sicherer Tabellen-Import** | Blockiert VBA-Makros & externe Netzwerk-Formeln (`WEBSERVICE`/`RTD`) |

## 60-Sekunden-Schnellstart

```bash
# 1. Showcase-Repository klonen
git clone https://github.com/inetconnector/cleansheet-showcase.git
cd cleansheet-showcase

# 2. Offizielles Multi-Architektur-SDK von renderlabels.com laden
#    https://renderlabels.com/cleansheet/cleansheet-sdk-1.0.0.zip

# 3. Python-Schnellstart ausführen
python examples/python/quickstart.py

# 4. Branchen-Szenario ausführen
python examples/scenarios/enterprise_scenario.py
```

## Integrationsarchitektur

```mermaid
flowchart LR
  In["Synthetischer Input<br/>samples/inputs/kpi_sheet.csv"] --> App["Host-App<br/>Python / C# / Go / Rust / WASM"]
  App --> ABI["Stabile C-ABI / WASM-ABI<br/>CleanSheet v1.0.0"]
  ABI --> Out["Deterministischer Output<br/>SVG / PDF / JSON / Validierung"]
```

Siehe [docs/ARCHITECTURE.de.md](./docs/ARCHITECTURE.de.md) für Details.

## Verifizierte Benchmarks (`PRODUCT_REGISTRY.json`)

| Workload | Schnittstelle | p50 | p95 | Durchsatz |
|---|---|---:|---:|---:|
| 1,000,000 cells CSV -> XLSX | `cleansheet-cli.exe` | 1451.51 ms | — | **688,938 cells/s** |
| 100,000 cells CSV -> XLSX | `cleansheet-cli.exe` | 146.43 ms | — | **682,920 cells/s** |
| 5,001-formula FFI DAG Recalc | `Python ctypes -> cleansheet_ffi.dll` | 26.76 ms | — | **373,729 cells/s** |
| 1,000 cells XLSX -> PDF 2.0 | `cleansheet-cli.exe` | 17.33 ms | — | **57,703 cells/s** |

## Standards, Konformität & Transparente Grenzen

| Standard / Spezifikation | Status |
|---|---|
| `ECMA-376 Part 2 (OPC)` | Implemented / Profile Verified |
| `OOXML SpreadsheetML (.xlsx)` | Implemented / Profile Verified |
| `OpenDocument Spreadsheet (.ods)` | Implemented / Profile Verified |
| `PDF 2.0 Export` | Implemented / Profile Verified |
| `BSI TR-03183-2 CycloneDX 1.6 / SPDX 3.0.1` | Implemented / Profile Verified |

**Transparente Leistungsgrenzen:**
- Implements 162 offline formula functions; external network functions (WEBSERVICE/RTD/CUBE*) fail closed with #CALC!.
- BIFF8 (.xls) serializes evaluated cached formula results with loss notices in ConversionReport.
- Excludes MS-OFFCRYPTO encrypted files, VBA macro execution (blocked/strippable), and paid ISO/IEC 29500/26300 normtexts.
- No macOS .dylib binary shipped.

## Lizenzierung, 14-Tage-Testkey & Offizielle Links

- **Showcase-Code in diesem Repo:** MIT-Lizenz ([LICENSE](./LICENSE))
- **Kommerzielle SDK-Binärdateien & 14-Tage-Testkey:** https://renderlabels.com/pricing.html
- **CycloneDX 1.6 SBOM:** https://renderlabels.com/sbom/cleansheet-1.0.0.cdx.json
- **Umbrella Suite Hub (alle 12 SDKs):** https://github.com/inetconnector/renderlabels-suite-showcase
