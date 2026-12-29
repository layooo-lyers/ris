# layooo-lyers/ris

Pure MoonBit **RIS (Research Information Systems)** bibliography parser, DOI/ISSN/ISBN validator, literature deduplicator, analytics engine, and BibTeX / CSL-JSON / CSV converter.

纯 MoonBit 编写的 **RIS 学术文献格式解析、DOI/ISSN/ISBN 校验、跨库去重与 BibTeX / CSL-JSON / CSV 转换库**。

Zero external dependencies · Cross-target (`wasm`, `wasm-gc`, `js`, `native`).

## Features

- **Spec-Compliant RIS Parser (`parse`)**: Supports all major reference types (`JOUR`, `CONF`, `CPAPER`, `BOOK`, `CHAP`, `THES`, `RPRT`, `ELEC`, `PREPRINT`, `PAT`, `STD`, `GEN`), multi-line continuations (`AB`, `TI`, `N1`), UTF-8 BOM, CRLF/LF, lossless preservation of custom tags, and line-accurate diagnostics.
- **Academic Identifier Validation (`validate`, `is_valid_doi`, `is_valid_issn_or_isbn`)**:
  - Normalizes and validates DOI syntax (`10.xxxx/...`).
  - Verifies exact check digits for **ISSN** (mod-11), **ISBN-10** (mod-11), and **ISBN-13** (mod-10).
  - Detects missing titles/authors/years and inverted page ranges (`SP > EP`).
- **Cross-Database Literature Deduplication (`find_duplicates`, `deduplicate`)**:
  - Deduplicates merged exports from Web of Science, PubMed, Scopus, CNKI, and Google Scholar by normalized DOI first, then normalized `(title, year, first_author)`.
- **Query & Bibliometric Analytics**:
  - `filter_records` (by reference type, author, title, keyword, year range, DOI presence).
  - `summarize_by_type`, `summarize_by_year`, and `summarize_keywords`.
- **Multi-Format Export & Bidirectional BibTeX Conversion (v0.2.0–v0.3.0)**:
  - `format_ris`: Lossless canonical RIS round-trip serializer.
  - `to_bibtex` & `from_bibtex`: Full bidirectional **RIS ↔ BibTeX** conversion with auto-generated citation keys.
  - `to_csl_json`: Standard CSL-JSON for Zotero / Pandoc / Citeproc-JS.
  - `to_endnote_xml`: Standard EndNote XML (`<xml><records>...`) directly importable by EndNote & Zotero.
  - `to_markdown_citations`: Ready-to-paste **APA 7th**, **IEEE**, and Chinese national standard **GB/T 7714-2015** reference lists.
  - `to_csv`: RFC 4180 CSV bibliography table export.
  - `merge_documents` & `sort_records` (`YearDesc`, `YearAsc`, `TitleAsc`, `FirstAuthorAsc`).

## Installation & Quick Start

```bash
moon add layooo-lyers/ris
moon test --target all
moon run cmd/main
```

```moonbit check
///|
test "quick start" {
  let ris =
    #|TY  - JOUR
    #|TI  - Fast WebAssembly Compilation
    #|AU  - Zhang, Hongbo
    #|PY  - 2026/05/12
    #|JO  - Journal of PL
    #|DO  - https://doi.org/10.1145/3656401
    #|SN  - 0378-5955
    #|ER  - 
  let res = @ris.parse_and_validate(ris)
  assert_eq(res.diagnostics.length(), 0)
  let bib = @ris.to_bibtex(res.document)
  assert_true(bib.contains("@article{zhang2026fast1,"))
  let csl = @ris.to_csl_json(res.document)
  assert_true(csl.contains("\"DOI\":\"10.1145/3656401\""))
}
```

## License

Apache-2.0. See [LICENSE](LICENSE).
