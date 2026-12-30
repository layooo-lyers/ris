///|
test "parse_ris_date parses year, year/month, full date, and ISO dash format" {
  assert_eq(
    @ris.parse_ris_date("2026"),
    Some({ year: 2026, month: None, day: None, raw: "2026", }),
  )
  assert_eq(
    @ris.parse_ris_date("2026/05/12/Spring"),
    Some({
      year: 2026,
      month: Some(5),
      day: Some(12),
      raw: "2026/05/12/Spring",
    }),
  )
  assert_eq(
    @ris.parse_ris_date("2025-11-03"),
    Some({ year: 2025, month: Some(11), day: Some(3), raw: "2025-11-03", }),
  )
  assert_eq(@ris.parse_ris_date("not_a_year"), None)
}

///|
test "DOI and ISSN/ISBN-10/ISBN-13 validators catch invalid identifiers" {
  assert_eq(
    @ris.normalize_doi("https://doi.org/10.1145/3656401"),
    "10.1145/3656401",
  )
  assert_eq(@ris.normalize_doi("DOI: 10.1000/XYZ123"), "10.1000/xyz123")
  assert_true(@ris.is_valid_doi("https://doi.org/10.1145/3656401"))
  assert_true(!@ris.is_valid_doi("10.12/bad"))
  assert_true(!@ris.is_valid_doi("10.1145/has space"))
  // Valid ISSN, ISBN-10, ISBN-13
  assert_true(@ris.is_valid_issn_or_isbn("0378-5955"))
  assert_true(@ris.is_valid_issn_or_isbn("2434-561X"))
  assert_true(!@ris.is_valid_issn_or_isbn("0378-5956"))
  assert_true(@ris.is_valid_issn_or_isbn("0-306-40615-2"))
  assert_true(!@ris.is_valid_issn_or_isbn("0-306-40615-3"))
  assert_true(@ris.is_valid_issn_or_isbn("978-0-306-40615-7"))
  assert_true(!@ris.is_valid_issn_or_isbn("978-0-306-40615-8"))
}

///|
test "parse handles full RIS records, multi-line abstract, and extra tags" {
  let ris =
    #|TY  - JOUR
    #|TI  - Pure MoonBit Parsing
    #|AU  - Zhang, Alice
    #|AU  - Wang, Bob
    #|PY  - 2026/03/15
    #|JO  - Software Practice
    #|VL  - 10
    #|IS  - 4
    #|SP  - 20
    #|EP  - 35
    #|DO  - 10.1145/1234567
    #|SN  - 0378-5955
    #|KW  - MoonBit
    #|KW  - Parser
    #|AB  - First line of abstract
    #|second line continuation
    #|M3  - Custom tag value
    #|ER  - 
  let res = @ris.parse_and_validate(ris)
  assert_eq(res.diagnostics.length(), 0)
  assert_eq(res.document.records.length(), 1)
  let r = res.document.records[0]
  assert_eq(r.ref_type, JOUR)
  assert_eq(r.authors.length(), 2)
  assert_eq(r.keywords, ["MoonBit", "Parser"])
  assert_true(r.abstract_text.contains("second line continuation"))
  assert_eq(r.extra_tags.length(), 1)
  assert_eq(r.extra_tags[0].tag, "M3")
}

///|
test "validate reports missing title, invalid DOI, invalid ISSN, and bad page range" {
  let bad =
    #|TY  - JOUR
    #|SP  - 50
    #|EP  - 10
    #|DO  - bad-doi
    #|SN  - 0378-5956
    #|ER  - 
  let res = @ris.parse_and_validate(bad)
  let codes = res.diagnostics.map(fn(d) { d.code })
  assert_true(codes.contains("MISSING_TITLE"))
  assert_true(codes.contains("MISSING_AUTHOR"))
  assert_true(codes.contains("MISSING_YEAR"))
  assert_true(codes.contains("INVALID_DOI"))
  assert_true(codes.contains("INVALID_ISSN_ISBN"))
  assert_true(codes.contains("INVALID_PAGE_RANGE"))
}

///|
test "find_duplicates and deduplicate merge by DOI and title/year/author" {
  let ris =
    #|TY  - JOUR
    #|TI  - Study A
    #|AU  - Li, Ming
    #|PY  - 2026
    #|DO  - https://doi.org/10.1000/ABC
    #|ER  - 
    #|TY  - JOUR
    #|TI  - Study A (Duplicate from PubMed)
    #|AU  - Li, M.
    #|PY  - 2026
    #|DO  - 10.1000/abc
    #|ER  - 
    #|TY  - CONF
    #|TI  - Study B: No DOI!
    #|AU  - Chen, Yu
    #|PY  - 2025
    #|ER  - 
    #|TY  - CONF
    #|TI  - study b no doi
    #|AU  - Chen, Yu
    #|PY  - 2025
    #|ER  - 
  let doc = @ris.parse(ris).document
  let dups = @ris.find_duplicates(doc)
  assert_eq(dups.length(), 2)
  assert_eq(dups[0].reason, "DOI")
  assert_eq(dups[0].indices, [0, 1])
  assert_eq(dups[1].reason, "TITLE_YEAR_AUTHOR")
  assert_eq(dups[1].indices, [2, 3])
  let clean = @ris.deduplicate(doc)
  assert_eq(clean.records.length(), 2)
}

///|
test "filter_records and summaries compute accurate bibliography analytics" {
  let ris =
    #|TY  - JOUR
    #|TI  - Compiler Design in MoonBit
    #|AU  - Zhang, Wei
    #|PY  - 2026
    #|DO  - 10.1145/1111111
    #|KW  - Compiler
    #|KW  - MoonBit
    #|ER  - 
    #|TY  - BOOK
    #|TI  - Type Systems
    #|AU  - Pierce, Benjamin
    #|PY  - 2024
    #|KW  - Types
    #|KW  - Compiler
    #|ER  - 
  let doc = @ris.parse(ris).document
  let f = {
    ..@ris.RecordFilter::all(),
    year_from: Some(2025),
    has_doi: Some(true),
    keyword: Some("moonbit"),
  }
  let matched = @ris.filter_records(doc, f)
  assert_eq(matched.length(), 1)
  assert_eq(matched[0].title, "Compiler Design in MoonBit")

  let by_type = @ris.summarize_by_type(doc)
  assert_eq(by_type.length(), 2)
  let by_year = @ris.summarize_by_year(doc)
  assert_eq(by_year.length(), 2)
  assert_eq(by_year[0].year, 2024)
  assert_eq(by_year[1].year, 2026)
  let kws = @ris.summarize_keywords(doc)
  assert_eq(kws[0].keyword, "compiler")
  assert_eq(kws[0].count, 2)
}

///|
test "format_ris round-trip preserves fields and extra tags" {
  let ris =
    #|TY  - CHAP
    #|TI  - Chapter One
    #|T2  - Handbook of Systems
    #|AU  - Lin, Hua
    #|ED  - Zhou, Kai
    #|PY  - 2026/01
    #|SP  - 1
    #|EP  - 28
    #|PB  - Academic Press
    #|ER  - 
  let doc1 = @ris.parse(ris).document
  let text = @ris.format_ris(doc1)
  let res2 = @ris.parse(text)
  assert_eq(res2.diagnostics.length(), 0)
  assert_eq(res2.document.records.length(), 1)
  assert_eq(res2.document.records[0].ref_type, CHAP)
  assert_eq(res2.document.records[0].editors, ["Zhou, Kai"])
  assert_eq(res2.document.records[0].publisher, "Academic Press")
}

///|
test "to_bibtex, to_csl_json, and to_csv export clean standard formats" {
  let ris =
    #|TY  - JOUR
    #|TI  - Citation "Standards", Vol. 1
    #|AU  - Smith, Jane
    #|AU  - Doe, John
    #|PY  - 2026/06/01
    #|JO  - Info Science
    #|VL  - 8
    #|IS  - 1
    #|SP  - 10
    #|EP  - 22
    #|DO  - https://doi.org/10.1000/test123
    #|KW  - RIS
    #|ER  - 
  let doc = @ris.parse(ris).document
  let bib = @ris.to_bibtex(doc)
  assert_true(bib.contains("@article{smith2026citation1,"))
  assert_true(bib.contains("author = {Smith, Jane and Doe, John},"))
  assert_true(bib.contains("pages = {10--22},"))
  assert_true(bib.contains("doi = {10.1000/test123},"))

  let csl = @ris.to_csl_json(doc)
  assert_true(csl.contains("\"type\":\"article-journal\""))
  assert_true(csl.contains("{\"family\":\"Smith\",\"given\":\"Jane\"}"))
  assert_true(csl.contains("\"date-parts\":[[2026,6,1]]"))
  assert_true(csl.contains("\"DOI\":\"10.1000/test123\""))

  let csv = @ris.to_csv(doc)
  assert_true(csv.contains("\"Citation \"\"Standards\"\", Vol. 1\""))
  assert_true(csv.contains("10.1000/test123"))
}

///|
test "parser handles CRLF, BOM, missing TY header, and unterminated EOF" {
  let messy = "\u{feff}TI  - Orphan Record\r\nAU  - Test, User\r\nPY  - 2026"
  let res = @ris.parse(messy)
  assert_eq(res.document.records.length(), 1)
  let codes = res.diagnostics.map(fn(d) { d.code })
  assert_true(codes.contains("MISSING_TY_HEADER"))
  assert_true(codes.contains("UNTERMINATED_RECORD"))
}

///|
test "merge_documents merges multiple database exports and deduplicates" {
  let wos =
    #|TY  - JOUR
    #|TI  - Paper One
    #|AU  - Zhang, A
    #|PY  - 2026
    #|DO  - 10.1000/p1
    #|ER  - 
  let pubmed =
    #|TY  - JOUR
    #|TI  - Paper One (PubMed Copy)
    #|AU  - Zhang, A
    #|PY  - 2026
    #|DO  - https://doi.org/10.1000/P1
    #|ER  - 
    #|TY  - CONF
    #|TI  - Paper Two
    #|AU  - Li, B
    #|PY  - 2025
    #|ER  - 
  let d1 = @ris.parse(wos).document
  let d2 = @ris.parse(pubmed).document
  let merged = @ris.merge_documents([d1, d2])
  assert_eq(merged.records.length(), 2)
  let raw = @ris.merge_documents([d1, d2], deduplicate_records=false)
  assert_eq(raw.records.length(), 3)
}

///|
test "sort_records sorts by YearDesc, YearAsc, TitleAsc, and FirstAuthorAsc" {
  let ris =
    #|TY  - JOUR
    #|TI  - Zebra Systems
    #|AU  - Chen, A
    #|PY  - 2024
    #|ER  - 
    #|TY  - JOUR
    #|TI  - Alpha Compilers
    #|AU  - Zhao, B
    #|PY  - 2026
    #|ER  - 
    #|TY  - JOUR
    #|TI  - Middle Tools
    #|AU  - Ai, C
    #|PY  - 2025
    #|ER  - 
  let recs = @ris.parse(ris).document.records
  let desc = @ris.sort_records(recs, by=YearDesc)
  assert_eq(desc[0].title, "Alpha Compilers")
  assert_eq(desc[2].title, "Zebra Systems")
  let asc = @ris.sort_records(recs, by=YearAsc)
  assert_eq(asc[0].title, "Zebra Systems")
  let by_title = @ris.sort_records(recs, by=TitleAsc)
  assert_eq(by_title[0].title, "Alpha Compilers")
  assert_eq(by_title[1].title, "Middle Tools")
  let by_author = @ris.sort_records(recs, by=FirstAuthorAsc)
  assert_eq(by_author[0].authors[0], "Ai, C")
}

///|
test "to_endnote_xml escapes XML entities and outputs valid record structure" {
  let ris =
    #|TY  - JOUR
    #|TI  - R&D <Fast> "Parser"
    #|AU  - O'Connor, Pat
    #|PY  - 2026
    #|JO  - Software & Tools
    #|VL  - 5
    #|IS  - 1
    #|SP  - 1
    #|EP  - 10
    #|DO  - 10.1000/xmltest
    #|KW  - XML
    #|ER  - 
  let doc = @ris.parse(ris).document
  let xml = @ris.to_endnote_xml(doc)
  assert_true(
    xml.contains("<title>R&amp;D &lt;Fast&gt; &quot;Parser&quot;</title>"),
  )
  assert_true(xml.contains("<author>O&apos;Connor, Pat</author>"))
  assert_true(
    xml.contains(
      "<electronic-resource-num>10.1000/xmltest</electronic-resource-num>",
    ),
  )
  assert_true(xml.contains("<pages>1-10</pages>"))
}

///|
test "to_markdown_citations formats APA, IEEE, and Chinese GB/T 7714 styles" {
  let ris =
    #|TY  - JOUR
    #|TI  - MoonBit Ecosystem Analysis
    #|AU  - Zhang, Hongbo
    #|AU  - Li, Wei
    #|PY  - 2026
    #|JO  - Journal of Software
    #|VL  - 37
    #|IS  - 4
    #|SP  - 100
    #|EP  - 118
    #|DO  - 10.13328/j.cnki.jos.007001
    #|ER  - 
  let doc = @ris.parse(ris).document
  let apa = @ris.to_markdown_citations(doc, style=APA)
  assert_true(
    apa.contains("Zhang, Hongbo, Li, Wei (2026). MoonBit Ecosystem Analysis."),
  )
  assert_true(apa.contains("https://doi.org/10.13328/j.cnki.jos.007001"))

  let ieee = @ris.to_markdown_citations(doc, style=IEEE)
  assert_true(
    ieee.contains("[1] Zhang, Hongbo, Li, Wei, \"MoonBit Ecosystem Analysis,\""),
  )
  assert_true(ieee.contains("vol. 37, no. 4, pp. 100-118, 2026."))

  let gbt = @ris.to_markdown_citations(doc, style=GBT7714)
  assert_true(
    gbt.contains(
      "[1] Zhang, Hongbo, Li, Wei. MoonBit Ecosystem Analysis[J]. Journal of Software, 2026, 37(4): 100-118.",
    ),
  )
}

///|
test "parser handles THES, PAT, ELEC, relaxed single-space tags, and empty input" {
  assert_eq(@ris.parse("").document.records.length(), 0)
  let ris =
    #|TY - THES
    #|TI - PhD Dissertation on Static Types
    #|AU - Wang, Lin
    #|PY - 2026
    #|PB - Capital Normal University
    #|ER -
  let res = @ris.parse_and_validate(ris)
  assert_eq(res.diagnostics.length(), 0)
  assert_eq(res.document.records.length(), 1)
  assert_eq(res.document.records[0].ref_type, THES)
  assert_eq(res.document.records[0].publisher, "Capital Normal University")
}

///|
test "from_bibtex parses BibTeX entries and round-trips to RIS" {
  let bib =
    #|@article{zhang2026moonbit,
    #|  title = {Fast {WebAssembly} Compilation in MoonBit},
    #|  author = {Zhang, Hongbo and Li, Wei},
    #|  year = {2026},
    #|  journal = {Journal of Programming Languages},
    #|  volume = {14},
    #|  number = {2},
    #|  pages = {101--124},
    #|  doi = {10.1145/3656401},
    #|  keywords = {MoonBit, WebAssembly; Compiler},
    #|}
    #|
    #|@inproceedings{chen2025tools,
    #|  title = "Offline Bibliography Pipelines",
    #|  author = "Chen, Lin",
    #|  year = 2025,
    #|  booktitle = {Proc. Academic Tools},
    #|  pages = {12-20},
    #|}
  let doc = @ris.from_bibtex(bib)
  assert_eq(doc.records.length(), 2)
  let r0 = doc.records[0]
  assert_eq(r0.ref_type, JOUR)
  assert_eq(r0.authors, ["Zhang, Hongbo", "Li, Wei"])
  assert_eq(r0.start_page, "101")
  assert_eq(r0.end_page, "124")
  assert_eq(r0.keywords, ["MoonBit", "WebAssembly", "Compiler"])
  assert_eq(doc.records[1].ref_type, CONF)
  assert_eq(doc.records[1].secondary_title, "Proc. Academic Tools")
  // Round-trip BibTeX -> RIS text -> parse RIS
  let ris_text = @ris.format_ris(doc)
  let reparsed = @ris.parse_and_validate(ris_text)
  assert_eq(reparsed.diagnostics.length(), 0)
  assert_eq(reparsed.document.records.length(), 2)
}

///|
test "RisDocument::stats computes record counts, unique authors, and year span" {
  let ris =
    #|TY  - JOUR
    #|TI  - Paper 1
    #|AU  - Zhang, Wei
    #|AU  - Li, Ming
    #|PY  - 2022
    #|DO  - 10.1000/a1
    #|AB  - Abstract one.
    #|ER  - 
    #|TY  - CONF
    #|TI  - Paper 2
    #|AU  - zhang, wei
    #|PY  - 2026
    #|ER  - 
  let st = @ris.parse(ris).document.stats()
  assert_eq(st.record_count, 2)
  assert_eq(st.with_doi_count, 1)
  assert_eq(st.with_abstract_count, 1)
  assert_eq(st.unique_author_count, 2)
  assert_eq(st.earliest_year, Some(2022))
  assert_eq(st.latest_year, Some(2026))
}
