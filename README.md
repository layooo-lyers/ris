# layooo-lyers/ris

Pure MoonBit **RIS (Research Information Systems)** bibliography parser, DOI/ISSN/ISBN validator, cross-database deduplicator, bibliometric analytics engine, and bidirectional **RIS ↔ BibTeX** / **CSL-JSON** / **EndNote XML** / **CSV** / **APA / IEEE / GB/T 7714** converter.

纯 MoonBit 编写的 **RIS 学术文献解析、DOI/ISSN/ISBN 校验、跨库去重、文献计量统计与多格式互转引擎**。

Zero external dependencies · Cross-target (`wasm`, `wasm-gc`, `js`, `native`) · Apache-2.0.

## Why `layooo-lyers/ris`?

Academic researchers and systematic review pipelines routinely aggregate `.ris` exports from **Web of Science, PubMed, Scopus, CNKI, IEEE Xplore, and Google Scholar**. Most existing tools rely on Python/Node runtimes or ad-hoc regexes that silently drop custom tags, ignore check digits, or fail on multi-line abstracts.

`layooo-lyers/ris` brings a **zero-dependency, strongly-typed, single-pass bibliography engine** to the MoonBit ecosystem—compiling cleanly to WebAssembly, JavaScript, and native binaries for both browser-side citation tools and offline CLI pipelines.

## Architecture

| File | Responsibility |
| --- | --- |
| `types.mbt` | Core data model (`RefType`, `RisRecord`, `RisDocument`, `RisDate`, `Diagnostic`, `RecordFilter`, `DuplicateGroup`, count structs) and type mappings |
| `parser.mbt` | Single-pass RIS line state machine (UTF-8 BOM, CRLF/LF, relaxed spacing, multi-line `TI`/`AB`/`N1`, lossless `extra_tags`, line-accurate diagnostics) |
| `validator.mbt` | DOI normalization & syntax validation, ISSN/ISBN-10/ISBN-13 check digits, bibliographic integrity checks, deduplication, filtering, and summaries |
| `export.mbt` | Lossless canonical `format_ris`, `to_bibtex`, `to_csl_json` (Zotero/Pandoc/Citeproc-JS), and RFC 4180 `to_csv` |
| `bibtex_import.mbt` | `from_bibtex` parser supporting nested braces, quoted strings, bare years, and `(` / `{` delimiters for bidirectional BibTeX ↔ RIS workflows |
| `advanced.mbt` | `merge_documents`, stable `sort_records`, `to_endnote_xml` (with XML entity escaping), and `to_markdown_citations` (`APA`, `IEEE`, `GBT7714`) |
| `ris.mbt` | High-level entry points `parse_and_validate` and `RisDocument::stats` (`BibliographyStats`) |
| `cmd/main/main.mbt` | Full native CLI (`ris`) built with `@argparse.Command` supporting validation, stats, deduplication, sorting, stdin/stdout, BibTeX import, and 8 output formats |
| `cmd/web/main.mbt` | JS foreign library exporting `ris_convert` and `ris_validate_json` for the browser studio |
| `web/index.html` | Interactive **RIS Academic Bibliography Studio** powered directly by MoonBit-compiled `web/ris_web.js` |

## Public API Quick Reference

### Parsing & Validation

| Function / Method | Description |
| --- | --- |
| `parse(input : String) -> ParseResult` | Parse RIS text into `RisDocument` with line-accurate parser diagnostics |
| `validate(doc : RisDocument) -> Array[Diagnostic]` | Check missing titles/authors/years, DOI syntax, ISSN/ISBN check digits, and page ranges |
| `parse_and_validate(input : String) -> ParseResult` | Parse and validate in one call, merging all diagnostics |
| `parse_ris_date(raw : String) -> RisDate?` | Parse `YYYY`, `YYYY/MM`, `YYYY/MM/DD/other`, or `YYYY-MM-DD` |
| `normalize_doi(raw : String) -> String` | Strip `https://doi.org/`, `http(s)://dx.doi.org/`, `doi:` prefixes and lowercase |
| `is_valid_doi(raw : String) -> Bool` | Validate normalized `10.<4+ digits>/<suffix>` DOI syntax |
| `is_valid_issn_or_isbn(raw : String) -> Bool` | Verify exact modulo-11 (**ISSN**, **ISBN-10**, including trailing `X`) and modulo-10 (**ISBN-13**) check digits |

### Deduplication, Merging & Analytics

| Function / Method | Description |
| --- | --- |
| `find_duplicates(doc : RisDocument) -> Array[DuplicateGroup]` | Detect duplicates by normalized DOI first, then normalized `(title, year, first_author)` |
| `deduplicate(doc : RisDocument) -> RisDocument` | Remove duplicates while preserving the first occurrence |
| `merge_documents(docs, deduplicate_records? : Bool) -> RisDocument` | Merge multiple database exports with optional deduplication (default `true`) |
| `filter_records(doc, filter : RecordFilter) -> Array[RisRecord]` | Query by `ref_type`, author, title, keyword, year range, and DOI presence |
| `sort_records(records, by? : SortBy) -> Array[RisRecord]` | Stable sort by `YearDesc`, `YearAsc`, `TitleAsc`, or `FirstAuthorAsc` |
| `RisDocument::stats(self) -> BibliographyStats` | Compute total records, DOI/abstract coverage, unique authors, and earliest/latest years |
| `summarize_by_type` / `summarize_by_year` / `summarize_keywords` | Aggregate counts by `RefType`, ascending publication year, or normalized keyword |

### Multi-Format Export & Bidirectional BibTeX

| Function | Output / Input Format |
| --- | --- |
| `format_ris(doc)` | Lossless canonical RIS text (`TY  - ...` through `ER  - `) |
| `to_bibtex(doc)` / `from_bibtex(input)` | Bidirectional BibTeX ↔ RIS conversion with deterministic citation keys |
| `to_csl_json(doc)` | Standard CSL-JSON array for Zotero, Pandoc, and Citeproc-JS |
| `to_endnote_xml(doc)` | EndNote XML (`<xml><records>...</records></xml>`) with full XML entity escaping |
| `to_markdown_citations(doc, style? : CitationStyle)` | Ready-to-paste `APA` (7th), `IEEE`, and Chinese national standard `GBT7714` (`[J]/[C]/[M]/[D]/[R]/[S]/[P]/[EB/OL]/[Z]`) lists |
| `to_csv(doc)` | RFC 4180 CSV bibliography table |

## Quick Start

```moonbit check
///|
test "quick start" {
  let ris =
    #|TY  - JOUR
    #|TI  - Fast WebAssembly Compilation
    #|AU  - Zhang, Hongbo
    #|AU  - Li, Wei
    #|PY  - 2026/05/12
    #|JO  - Journal of PL
    #|VL  - 14
    #|IS  - 2
    #|SP  - 101
    #|EP  - 124
    #|DO  - https://doi.org/10.1145/3656401
    #|SN  - 0378-5955
    #|KW  - MoonBit
    #|ER  - 
  let res = @ris.parse_and_validate(ris)
  assert_eq(res.diagnostics.length(), 0)
  let bib = @ris.to_bibtex(res.document)
  assert_true(bib.contains("@article{zhang2026fast1,"))
  let csl = @ris.to_csl_json(res.document)
  assert_true(csl.contains("\"DOI\":\"10.1145/3656401\""))
  let gbt = @ris.to_markdown_citations(res.document, style=GBT7714)
  assert_true(gbt.contains("[J]. Journal of PL, 2026, 14(2): 101-124."))
  assert_eq(res.document.stats().unique_author_count, 2)
}
```

## Native CLI (`cmd/main`)

`layooo-lyers/ris` ships with a full-featured native CLI (`v0.5.0`) supporting file and stdin (`-`) pipelines:

```bash
# Build the native CLI
moon build cmd/main --target native --release

# Validate RIS records (DOI syntax, ISSN/ISBN-10/ISBN-13 check digits, page ranges; exits 1 on errors)
moon run cmd/main --target native -- --check examples/wos_journals.ris

# Print bibliography statistics, type/year breakdowns, duplicate groups, and top keywords
moon run cmd/main --target native -- --stats examples/mixed_databases_duplicates.ris

# Deduplicate, sort by year descending, and format as GB/T 7714-2015 citations
moon run cmd/main --target native -- --dedup --sort --to gbt7714 examples/mixed_databases_duplicates.ris

# Convert RIS to BibTeX, CSL-JSON, EndNote XML, CSV, APA, IEEE, or canonical RIS
moon run cmd/main --target native -- --to bibtex -o refs.bib examples/wos_journals.ris
moon run cmd/main --target native -- --to csl-json examples/pubmed_conferences.ris

# Import BibTeX from stdin and convert to APA 7th citations
cat refs.bib | moon run cmd/main --target native -- --from-bibtex --to apa -
```

**CLI Flags & Options:**

| Flag / Option | Description |
| --- | --- |
| `-c, --check` | Validate RIS/BibTeX records including DOI/ISSN/ISBN checksums (exit 1 on errors) |
| `-s, --stats` | Print bibliography statistics, type/year breakdowns, and top keywords |
| `-d, --dedup` | Deduplicate records by normalized DOI or `(title, year, first_author)` |
| `--sort` | Sort records by publication year descending |
| `--from-bibtex` | Parse input as BibTeX instead of RIS |
| `-t, --to <fmt>` | Output format: `ris` (default), `bibtex`, `csl-json`, `endnote-xml`, `csv`, `apa`, `ieee`, `gbt7714` |
| `-o, --output <path>` | Write output to file path (omit or `-` for stdout) |
| `<input>` | Input `.ris` / `.bib` file path, or `-` to read from stdin |

## Interactive Web Playground (`web/`)

`web/index.html` is a zero-backend **RIS Academic Bibliography Studio** powered directly by MoonBit compiled to JavaScript (`cmd/web` → `web/ris_web.js`):

- Preset academic datasets (`WoS Journals`, `PubMed & Conf`, `Mixed Duplicates`, `BibTeX Sample`, `Checksum Errors`) and local `.ris`/`.bib` file upload
- Live `RIS` / `BibTeX` input mode toggle, `Deduplicate` switch, and 8 output formats (`GB/T 7714-2015`, `APA 7th`, `IEEE`, `BibTeX`, `CSL-JSON`, `EndNote XML`, `CSV`, `Canonical RIS`)
- Real-time DOI/ISSN/ISBN checksum diagnostics, duplicate group detection, and bibliometric KPI cards
- One-click Copy and Download

```bash
# Rebuild the MoonBit JS bundle
moon build cmd/web --target js --release
cp _build/js/release/build/cmd/web/web.js web/ris_web.js

# Serve locally and open web/index.html
python -m http.server 8080 -d web
```

## Real-World Examples (`examples/`)

The `examples/` directory provides three realistic RIS datasets covering common academic workflows:

- `examples/wos_journals.ris` — Web of Science journal articles (`JOUR`) with multi-line abstracts, validated ISSNs, DOIs, keywords, and `UT` accession tags.
- `examples/pubmed_conferences.ris` — Diverse literature types (`CONF`, `CPAPER`, `THES`, `RPRT`, `STD`, `ELEC`) including PubMed-style notes (`N1`) and `ISBN-13` / `ISSN` with trailing `X`.
- `examples/mixed_databases_duplicates.ris` — Simulated multi-database merge (Web of Science, PubMed, Scopus, Google Scholar) containing both DOI-based duplicates and title/year/author duplicates alongside unique `BOOK` and `CHAP` entries.

## Installation, Build & Test

```bash
# Add to your MoonBit project
moon add layooo-lyers/ris

# Type-check with warnings denied
moon check --deny-warn

# Run the full test suite across all 4 targets (wasm, wasm-gc, js, native)
moon test --target all

# Run the native CLI
moon run cmd/main --target native -- --stats examples/wos_journals.ris
```

## License

Apache-2.0. See [LICENSE](LICENSE).
