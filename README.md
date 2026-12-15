<p align="right">
  <strong>🇺🇸 English</strong> · <a href="./README.de.md">🇩🇪 Deutsch</a>
</p>

# CleanSheet (`v1.0.0`) — Official Public Showcase

[![RenderLabels Suite](https://img.shields.io/badge/RenderLabels-SDK%20Suite-0f766e)](https://renderlabels.com/products/)
[![Version](https://img.shields.io/badge/Version-v1.0.0-0f4c81)](https://renderlabels.com/cleansheet/)
[![Rust](https://img.shields.io/badge/Core-Pure%20Rust-ea580c)](https://renderlabels.com/cleansheet/)
[![SBOM](https://img.shields.io/badge/BSI%20TR--03183--2-CycloneDX%201.6-047857)](https://renderlabels.com/sbom/cleansheet-1.0.0.cdx.json)
[![License](https://img.shields.io/badge/Demo%20Code-MIT-64748b)](./LICENSE)

> **Zero-Dependency Rust Spreadsheet & Formula Engine (XLSX, XLSB, XLS, ODS, CSV, 162 Functions, PDF 2.0)**
>
> 🌐 **Product Page:** https://renderlabels.com/cleansheet/ · 📖 **Manual:** https://renderlabels.com/cleansheet/manual.html · 🧪 **Live WASM Playground:** https://renderlabels.com/cleansheet/#playground

![CleanSheet Preview](./samples/previews/preview.svg)

## Overview & Core Capabilities

- Read, write, validate, recalculate, and export XLSX, ODS, CSV, TSV, BIFF8 (.xls), HTML, and PDF 2.0
- 162 offline deterministic spreadsheet formula functions with DAG recalculation engine
- Streaming 1,000,000-cell CSV to XLSX conversion at ~689,000 cells/s
- BSI TR-02102-1 OPC signature digest verification (SHA-256/384/512)

- **Supported Platforms:** `win-x64, linux-x64, linux-x86, linux-arm64, linux-armhf, wasm32`
- **Language Bindings:** `C, C++, C#/.NET, Go, Python, Node.js/WASM, PHP, Java, Rust`
- **Offline Licensing:** RFC 8032 Ed25519 (`CLEANSHEET1.0-1....`) — zero phone-home, zero telemetry, 100% air-gap ready.

## Industry Use Cases & Enterprise Scenarios

| Industry / Use Case | Typical Production Workflow |
|---|---|
| **Financial Modeling & Controlling** | 162 deterministic offline Excel/ODF formula functions with zero Excel install |
| **Multi-Format ETL** | Read/write XLSX, XLSB, ODS, CSV, JSON & HTML plus legacy BIFF8 `.xls` import |
| **Automated Report Export** | Direct Vector SVG, PNG & ISO 32000-2 PDF 2.0 workbook rendering |
| **Secure Spreadsheet Ingestion** | Blocks VBA macros & external network formula calls (`WEBSERVICE`/`RTD`) |

## 60-Second Quickstart

```bash
# 1. Clone this showcase repository
git clone https://github.com/inetconnector/cleansheet-showcase.git
cd cleansheet-showcase

# 2. Download the official multi-architecture SDK archive from renderlabels.com
#    https://renderlabels.com/cleansheet/cleansheet-sdk-1.0.0.zip

# 3. Run the Python quickstart
python examples/python/quickstart.py

# 4. Run the enterprise scenario demo
python examples/scenarios/enterprise_scenario.py
```

## Integration Architecture

```mermaid
flowchart LR
  In["Synthetic Input<br/>samples/inputs/kpi_sheet.csv"] --> App["Host Application<br/>Python / C# / Go / Rust / WASM"]
  App --> ABI["Stable C-ABI / WASM-ABI<br/>CleanSheet v1.0.0"]
  ABI --> Out["Deterministic Output<br/>SVG / PDF / JSON / Validation"]
```

See [docs/ARCHITECTURE.md](./docs/ARCHITECTURE.md) for integration details.

## Verified Benchmarks (`PRODUCT_REGISTRY.json`)

| Workload | Interface | p50 | p95 | Throughput |
|---|---|---:|---:|---:|
| 1,000,000 cells CSV -> XLSX | `cleansheet-cli.exe` | 1451.51 ms | — | **688,938 cells/s** |
| 100,000 cells CSV -> XLSX | `cleansheet-cli.exe` | 146.43 ms | — | **682,920 cells/s** |
| 5,001-formula FFI DAG Recalc | `Python ctypes -> cleansheet_ffi.dll` | 26.76 ms | — | **373,729 cells/s** |
| 1,000 cells XLSX -> PDF 2.0 | `cleansheet-cli.exe` | 17.33 ms | — | **57,703 cells/s** |

## Standards, Conformance & Scope Boundaries

| Standard / Specification | Status |
|---|---|
| `ECMA-376 Part 2 (OPC)` | Implemented / Profile Verified |
| `OOXML SpreadsheetML (.xlsx)` | Implemented / Profile Verified |
| `OpenDocument Spreadsheet (.ods)` | Implemented / Profile Verified |
| `PDF 2.0 Export` | Implemented / Profile Verified |
| `BSI TR-03183-2 CycloneDX 1.6 / SPDX 3.0.1` | Implemented / Profile Verified |

**Transparent Scope Boundaries:**
- Implements 162 offline formula functions; external network functions (WEBSERVICE/RTD/CUBE*) fail closed with #CALC!.
- BIFF8 (.xls) serializes evaluated cached formula results with loss notices in ConversionReport.
- Excludes MS-OFFCRYPTO encrypted files, VBA macro execution (blocked/strippable), and paid ISO/IEC 29500/26300 normtexts.
- No macOS .dylib binary shipped.

## Licensing, 14-Day Trial Key & Official Links

- **Showcase Demo Code in this Repo:** MIT License ([LICENSE](./LICENSE))
- **Commercial SDK Binaries & 14-Day Trial Key:** https://renderlabels.com/pricing.html
- **CycloneDX 1.6 SBOM:** https://renderlabels.com/sbom/cleansheet-1.0.0.cdx.json
- **Umbrella Suite Hub (All 12 SDKs):** https://github.com/inetconnector/renderlabels-suite-showcase
