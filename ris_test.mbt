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

///|
test "all 12 RefType variants and Unknown map to code, BibTeX, and CSL types" {
  let ris =
    #|TY  - JOUR
    #|TI  - T1
    #|ER  - 
    #|TY  - CONF
    #|TI  - T2
    #|ER  - 
    #|TY  - CPAPER
    #|TI  - T3
    #|ER  - 
    #|TY  - BOOK
    #|TI  - T4
    #|ER  - 
    #|TY  - CHAP
    #|TI  - T5
    #|ER  - 
    #|TY  - THES
    #|TI  - T6
    #|ER  - 
    #|TY  - RPRT
    #|TI  - T7
    #|ER  - 
    #|TY  - ELEC
    #|TI  - T8
    #|ER  - 
    #|TY  - PREPRINT
    #|TI  - T9
    #|ER  - 
    #|TY  - PAT
    #|TI  - T10
    #|ER  - 
    #|TY  - STD
    #|TI  - T11
    #|ER  - 
    #|TY  - GEN
    #|TI  - T12
    #|ER  - 
    #|TY  - DATA
    #|TI  - T13
    #|ER  - 
  let doc = @ris.parse(ris).document
  assert_eq(doc.records.length(), 13)
  let expected_types : Array[@ris.RefType] = [
    JOUR,
    CONF,
    CPAPER,
    BOOK,
    CHAP,
    THES,
    RPRT,
    ELEC,
    PREPRINT,
    PAT,
    STD,
    GEN,
    Unknown("DATA"),
  ]
  let expected_codes = [
    "JOUR", "CONF", "CPAPER", "BOOK", "CHAP", "THES", "RPRT", "ELEC", "PREPRINT",
    "PAT", "STD", "GEN", "DATA",
  ]
  let expected_bib = [
    "article", "inproceedings", "inproceedings", "book", "incollection", "phdthesis",
    "techreport", "misc", "misc", "misc", "misc", "misc", "misc",
  ]
  let expected_csl = [
    "article-journal", "paper-conference", "paper-conference", "book", "chapter",
    "thesis", "report", "webpage", "article", "patent", "standard", "article", "article",
  ]
  for i, rec in doc.records {
    assert_eq(rec.ref_type, expected_types[i])
    assert_eq(rec.ref_type.to_code(), expected_codes[i])
    assert_eq(rec.ref_type.to_bibtex_type(), expected_bib[i])
    assert_eq(rec.ref_type.to_csl_type(), expected_csl[i])
  }
}

///|
test "from_bibtex handles nested braces, quoted strings, bare years, and paren entries" {
  let bib =
    #|@incollection{brown2026open,
    #|  title = {On {WebAssembly} and {{RIS}} {Metadata} Parsing},
    #|  booktitle = "Handbook of {Open} Science",
    #|  author = {Brown, Clara AND Davis, Robert and Lee, Min},
    #|  editor = {Editor, Chief and Coeditor, Second},
    #|  year = 2026,
    #|  volume = {3},
    #|  number = {1},
    #|  pages = {45--72},
    #|  doi = {https://doi.org/10.1007/978-3-031-12345-6_3},
    #|  isbn = {978-0-306-40615-7},
    #|  url = "https://example.org/chapter3",
    #|  publisher = {Springer},
    #|  address = {Berlin},
    #|  abstract = {Nested {braces} inside abstract text.},
    #|  keywords = {Open Science; RIS, BibTeX},
    #|}
    #|
    #|@misc(anon2024note,
    #|  title = "Standalone Technical Note",
    #|  year = 2024,
    #|  pages = 15
    #|)
  let doc = @ris.from_bibtex(bib)
  assert_eq(doc.records.length(), 2)
  let r0 = doc.records[0]
  assert_eq(r0.ref_type, CHAP)
  assert_eq(r0.title, "On {WebAssembly} and {{RIS}} {Metadata} Parsing")
  assert_eq(r0.secondary_title, "Handbook of {Open} Science")
  assert_eq(r0.authors, ["Brown, Clara", "Davis, Robert", "Lee, Min"])
  assert_eq(r0.editors, ["Editor, Chief", "Coeditor, Second"])
  assert_eq(r0.date, Some({ year: 2026, month: None, day: None, raw: "2026", }))
  assert_eq(r0.start_page, "45")
  assert_eq(r0.end_page, "72")
  assert_eq(r0.issn_isbn, ["978-0-306-40615-7"])
  assert_eq(r0.urls, ["https://example.org/chapter3"])
  assert_eq(r0.publisher, "Springer")
  assert_eq(r0.place, "Berlin")
  assert_eq(r0.abstract_text, "Nested {braces} inside abstract text.")
  assert_eq(r0.keywords, ["Open Science", "RIS", "BibTeX"])

  let r1 = doc.records[1]
  assert_eq(r1.ref_type, GEN)
  assert_eq(r1.title, "Standalone Technical Note")
  assert_eq(r1.start_page, "15")
  assert_eq(r1.end_page, "")
}

///|
test "RIS -> to_bibtex -> from_bibtex -> format_ris full bidirectional round-trip" {
  let ris =
    #|TY  - BOOK
    #|TI  - Types and Programming Languages
    #|AU  - Pierce, Benjamin C.
    #|PY  - 2002
    #|PB  - MIT Press
    #|ER  - 
    #|TY  - THES
    #|TI  - Static Verification of Citation Formats
    #|AU  - Liu, Jiaqi
    #|PY  - 2026
    #|PB  - Peking University
    #|ER  - 
    #|TY  - RPRT
    #|TI  - Open Metadata Guidelines
    #|AU  - Garcia, Elena
    #|PY  - 2024
    #|UR  - https://example.org/report.pdf
    #|ER  - 
  let doc1 = @ris.parse(ris).document
  let bib = @ris.to_bibtex(doc1)
  assert_true(bib.contains("@book{"))
  assert_true(bib.contains("@phdthesis{"))
  assert_true(bib.contains("@techreport{"))
  let doc2 = @ris.from_bibtex(bib)
  assert_eq(doc2.records.length(), 3)
  assert_eq(doc2.records[0].ref_type, BOOK)
  assert_eq(doc2.records[1].ref_type, THES)
  assert_eq(doc2.records[2].ref_type, RPRT)
  assert_eq(doc2.records[2].urls, ["https://example.org/report.pdf"])
  let ris2 = @ris.format_ris(doc2)
  let verified = @ris.parse_and_validate(ris2)
  assert_eq(verified.diagnostics.length(), 0)
  assert_eq(verified.document.records.length(), 3)
}

///|
test "ISSN, ISBN-10 (with trailing X), and ISBN-13 edge cases" {
  // Valid ISSN including uppercase/lowercase trailing X and unhyphenated form
  assert_true(@ris.is_valid_issn_or_isbn("2434-561X"))
  assert_true(@ris.is_valid_issn_or_isbn("2434-561x"))
  assert_true(@ris.is_valid_issn_or_isbn("1942597X"))
  // X in non-final position of ISSN is invalid
  assert_true(!@ris.is_valid_issn_or_isbn("X434-5610"))
  // Valid ISBN-10 with trailing X (0-8044-2957-X) and without hyphens
  assert_true(@ris.is_valid_issn_or_isbn("0-8044-2957-X"))
  assert_true(@ris.is_valid_issn_or_isbn("080442957x"))
  // Invalid ISBN-10 check digit and misplaced X
  assert_true(!@ris.is_valid_issn_or_isbn("0-8044-2957-9"))
  assert_true(!@ris.is_valid_issn_or_isbn("0-8044-29X7-0"))
  // Valid ISBN-13 with spaces and hyphens
  assert_true(@ris.is_valid_issn_or_isbn("978 0 306 40615 7"))
  // ISBN-13 does not allow X even at the end
  assert_true(!@ris.is_valid_issn_or_isbn("978-0-306-40615-X"))
  // Invalid lengths and illegal characters
  assert_true(!@ris.is_valid_issn_or_isbn("1234567"))
  assert_true(!@ris.is_valid_issn_or_isbn("123456789"))
  assert_true(!@ris.is_valid_issn_or_isbn("978-0-306-40615-70"))
  assert_true(!@ris.is_valid_issn_or_isbn("0378-595A"))
}

///|
test "DOI normalization and validation cover all URL prefixes and malformed inputs" {
  assert_eq(@ris.normalize_doi("http://doi.org/10.1000/AbC"), "10.1000/abc")
  assert_eq(
    @ris.normalize_doi("https://dx.doi.org/10.1016/J.JSS.2024.112145"),
    "10.1016/j.jss.2024.112145",
  )
  assert_eq(
    @ris.normalize_doi("http://dx.doi.org/10.1007/s11192-025-05102-8"),
    "10.1007/s11192-025-05102-8",
  )
  assert_true(@ris.is_valid_doi("10.1000.12/sub.prefix-ok"))
  assert_true(!@ris.is_valid_doi("11.1000/wrong-prefix"))
  assert_true(!@ris.is_valid_doi("10.123/too-short"))
  assert_true(!@ris.is_valid_doi("10.1000/"))
  assert_true(!@ris.is_valid_doi("10.1000"))
  assert_true(!@ris.is_valid_doi("10.1000/tab\tchar"))
  assert_true(!@ris.is_valid_doi("10.10ab/non-digit"))
}

///|
test "to_markdown_citations GB/T 7714 outputs all standard document type codes" {
  let ris =
    #|TY  - JOUR
    #|TI  - Journal Paper
    #|AU  - Author, A
    #|PY  - 2026
    #|JO  - J. Test
    #|ER  - 
    #|TY  - CONF
    #|TI  - Conf Paper
    #|AU  - Author, B
    #|PY  - 2026
    #|T2  - Proc. Conf
    #|ER  - 
    #|TY  - BOOK
    #|TI  - Monograph Book
    #|AU  - Author, C
    #|PY  - 2025
    #|PB  - Press
    #|ER  - 
    #|TY  - THES
    #|TI  - Doctoral Thesis
    #|AU  - Author, D
    #|PY  - 2025
    #|PB  - Univ
    #|ER  - 
    #|TY  - RPRT
    #|TI  - Tech Report
    #|AU  - Author, E
    #|PY  - 2024
    #|PB  - Lab
    #|ER  - 
    #|TY  - STD
    #|TI  - National Standard
    #|AU  - SAC
    #|PY  - 2015
    #|PB  - SPC
    #|ER  - 
    #|TY  - PAT
    #|TI  - Compiler Patent
    #|AU  - Inventor, F
    #|PY  - 2023
    #|ER  - 
    #|TY  - ELEC
    #|TI  - Online Spec
    #|AU  - Author, G
    #|PY  - 2023
    #|ER  - 
    #|TY  - GEN
    #|TI  - Misc Item
    #|ER  - 
  let doc = @ris.parse(ris).document
  let gbt = @ris.to_markdown_citations(doc, style=GBT7714)
  assert_true(gbt.contains("[1] Author, A. Journal Paper[J]. J. Test, 2026."))
  assert_true(gbt.contains("[2] Author, B. Conf Paper[C]. Proc. Conf, 2026."))
  assert_true(gbt.contains("[3] Author, C. Monograph Book[M]. Press, 2025."))
  assert_true(gbt.contains("[4] Author, D. Doctoral Thesis[D]. Univ, 2025."))
  assert_true(gbt.contains("[5] Author, E. Tech Report[R]. Lab, 2024."))
  assert_true(gbt.contains("[6] SAC. National Standard[S]. SPC, 2015."))
  assert_true(gbt.contains("[7] Inventor, F. Compiler Patent[P]. 2023."))
  assert_true(gbt.contains("[8] Author, G. Online Spec[EB/OL]. 2023."))
  assert_true(gbt.contains("[9] Anonymous. Misc Item[Z]. n.d.."))
}

///|
test "APA and IEEE citations handle missing authors, missing years, and single pages" {
  let ris =
    #|TY  - CONF
    #|TI  - Minimal Record
    #|T2  - Workshop Notes
    #|SP  - 42
    #|ER  - 
  let doc = @ris.parse(ris).document
  let apa = @ris.to_markdown_citations(doc, style=APA)
  assert_eq(apa, "Anonymous (n.d.). Minimal Record. *Workshop Notes*, 42.")
  let ieee = @ris.to_markdown_citations(doc, style=IEEE)
  assert_eq(
    ieee, "[1] Anonymous, \"Minimal Record,\" *Workshop Notes*, pp. 42, n.d..",
  )
}

///|
test "to_endnote_xml covers all ref-type names, abstracts, and empty documents" {
  let empty_xml = @ris.to_endnote_xml({ records: [], })
  assert_true(empty_xml.contains("<records>\n</records>"))

  let ris =
    #|TY  - BOOK
    #|TI  - A & B
    #|AU  - Author, One
    #|PY  - 2025
    #|AB  - Less < than & greater > than
    #|ER  - 
    #|TY  - PAT
    #|TI  - Device "X"
    #|ER  - 
    #|TY  - ELEC
    #|TI  - Web 'Doc'
    #|ER  - 
    #|TY  - STD
    #|TI  - ISO Standard
    #|ER  - 
  let xml = @ris.to_endnote_xml(@ris.parse(ris).document)
  assert_true(xml.contains("<ref-type name=\"Book\">BOOK</ref-type>"))
  assert_true(
    xml.contains("<abstract>Less &lt; than &amp; greater &gt; than</abstract>"),
  )
  assert_true(xml.contains("<ref-type name=\"Patent\">PAT</ref-type>"))
  assert_true(xml.contains("<ref-type name=\"Web Page\">ELEC</ref-type>"))
  assert_true(xml.contains("<ref-type name=\"Standard\">STD</ref-type>"))
  assert_true(xml.contains("<title>Web &apos;Doc&apos;</title>"))
}

///|
test "to_csl_json handles multiple authors, literal names, date levels, and escaping" {
  assert_eq(@ris.to_csl_json({ records: [], }), "[]")
  let ris =
    #|TY  - BOOK
    #|TI  - Line1\Quote"Tab	End
    #|AU  - Doe, Jane
    #|AU  - World Health Organization
    #|PY  - 2025/08
    #|PB  - Global Press
    #|SP  - 7
    #|ER  - 
  let csl = @ris.to_csl_json(@ris.parse(ris).document)
  assert_true(csl.contains("\"title\":\"Line1\\\\Quote\\\"Tab\\tEnd\""))
  assert_true(csl.contains("{\"family\":\"Doe\",\"given\":\"Jane\"}"))
  assert_true(csl.contains("{\"literal\":\"World Health Organization\"}"))
  assert_true(csl.contains("\"date-parts\":[[2025,8]]"))
  assert_true(csl.contains("\"page\":\"7\""))
  assert_true(csl.contains("\"publisher\":\"Global Press\""))
}

///|
test "to_csv handles empty documents, embedded commas, quotes, and single pages" {
  let empty_csv = @ris.to_csv({ records: [], })
  assert_eq(
    empty_csv, "type,title,authors,year,journal,volume,issue,pages,doi,keywords\n",
  )
  let ris =
    #|TY  - CONF
    #|TI  - Alpha, Beta "Gamma"
    #|AU  - Li, A
    #|AU  - Wang, B
    #|PY  - 2026
    #|T2  - Proc, 2026
    #|SP  - 9
    #|KW  - A
    #|KW  - B
    #|ER  - 
  let csv = @ris.to_csv(@ris.parse(ris).document)
  assert_true(csv.contains("\"Alpha, Beta \"\"Gamma\"\"\""))
  assert_true(csv.contains("\"Li, A; Wang, B\""))
  assert_true(csv.contains("\"Proc, 2026\""))
  assert_true(csv.contains(",9,,"))
}

///|
test "parser diagnostics cover STRAY_END_RECORD, INVALID_DATE, MALFORMED_LINE, and aliases" {
  let ris =
    #|Stray line before record
    #|ER  - 
    #|TY  - JOUR
    #|T1  - Multi-line
    #|title continuation
    #|A1  - Author, One
    #|A2  - Editor, Two
    #|Y1  - invalid-year
    #|JF  - Full Journal Name
    #|N2  - Alt abstract
    #|L1  - https://example.org/file.pdf
    #|N1  - Note part one
    #|note part two
    #|TY  - CONF
    #|TI  - Second Record After Unterminated First
    #|VL  - 10
    #|unexpected continuation after VL
    #|ER  - 
  let res = @ris.parse(ris)
  assert_eq(res.document.records.length(), 2)
  let codes = res.diagnostics.map(fn(d) { d.code })
  assert_true(codes.contains("MALFORMED_LINE"))
  assert_true(codes.contains("STRAY_END_RECORD"))
  assert_true(codes.contains("INVALID_DATE"))
  assert_true(codes.contains("UNTERMINATED_RECORD"))
  let r0 = res.document.records[0]
  assert_eq(r0.title, "Multi-line title continuation")
  assert_eq(r0.authors, ["Author, One"])
  assert_eq(r0.editors, ["Editor, Two"])
  assert_eq(r0.journal, "Full Journal Name")
  assert_eq(r0.abstract_text, "Alt abstract")
  assert_eq(r0.urls, ["https://example.org/file.pdf"])
  assert_eq(r0.notes, ["Note part one note part two"])
}

///|
test "parse_ris_date enforces year, month, and day bounds" {
  assert_eq(@ris.parse_ris_date(""), None)
  assert_eq(@ris.parse_ris_date("999"), None)
  assert_eq(@ris.parse_ris_date("2200"), None)
  assert_eq(
    @ris.parse_ris_date("1000"),
    Some({ year: 1000, month: None, day: None, raw: "1000", }),
  )
  assert_eq(
    @ris.parse_ris_date("2199/12/31"),
    Some({ year: 2199, month: Some(12), day: Some(31), raw: "2199/12/31", }),
  )
  // Out-of-range month/day degrade gracefully to None while preserving valid year
  assert_eq(
    @ris.parse_ris_date("2026/13/32"),
    Some({ year: 2026, month: None, day: None, raw: "2026/13/32", }),
  )
  assert_eq(
    @ris.parse_ris_date("2026//15"),
    Some({ year: 2026, month: None, day: Some(15), raw: "2026//15", }),
  )
}

///|
test "filter_records handles all filter fields and excludes undated records on year bounds" {
  let ris =
    #|TY  - JOUR
    #|TI  - Deep Learning
    #|AU  - Zhang, Wei
    #|PY  - 2023
    #|DO  - 10.1000/dl1
    #|KW  - AI
    #|ER  - 
    #|TY  - CONF
    #|TI  - Compiler Theory
    #|AU  - Li, Ming
    #|PY  - 2026
    #|KW  - Compiler
    #|ER  - 
    #|TY  - GEN
    #|TI  - Undated Draft
    #|AU  - Wang, Lin
    #|ER  - 
  let doc = @ris.parse(ris).document
  assert_eq(@ris.filter_records(doc, @ris.RecordFilter::all()).length(), 3)
  let no_doi = @ris.filter_records(doc, {
    ..@ris.RecordFilter::all(),
    has_doi: Some(false),
  })
  assert_eq(no_doi.length(), 2)
  let by_type_author = @ris.filter_records(doc, {
    ..@ris.RecordFilter::all(),
    ref_type: Some(CONF),
    author_contains: Some("ming"),
    title_contains: Some("compiler"),
    year_to: Some(2026),
  })
  assert_eq(by_type_author.length(), 1)
  assert_eq(by_type_author[0].title, "Compiler Theory")
  // Undated record is excluded when year_from or year_to is set
  let dated = @ris.filter_records(doc, {
    ..@ris.RecordFilter::all(),
    year_from: Some(2000),
    year_to: Some(2030),
  })
  assert_eq(dated.length(), 2)
}

///|
test "sort_records is stable and handles missing dates, missing authors, and empty input" {
  assert_eq(@ris.sort_records([]).length(), 0)
  let ris =
    #|TY  - JOUR
    #|TI  - First 2025
    #|PY  - 2025
    #|ER  - 
    #|TY  - JOUR
    #|TI  - Undated Paper
    #|AU  - Adams, Amy
    #|ER  - 
    #|TY  - JOUR
    #|TI  - Second 2025
    #|AU  - Zhou, Bo
    #|PY  - 2025
    #|ER  - 
  let recs = @ris.parse(ris).document.records
  let desc = @ris.sort_records(recs, by=YearDesc)
  assert_eq(desc[0].title, "First 2025")
  assert_eq(desc[1].title, "Second 2025")
  assert_eq(desc[2].title, "Undated Paper")
  let by_author = @ris.sort_records(recs, by=FirstAuthorAsc)
  assert_eq(by_author[0].title, "Undated Paper")
  assert_eq(by_author[1].title, "Second 2025")
  assert_eq(by_author[2].title, "First 2025")
}

///|
test "validate accepts editor-only records, equal start/end pages, and alphanumeric pages" {
  let ris =
    #|TY  - BOOK
    #|TI  - Edited Volume
    #|ED  - Chief, Editor
    #|PY  - 2025
    #|SP  - 10
    #|EP  - 10
    #|ER  - 
    #|TY  - JOUR
    #|TI  - Electronic Pagination Article
    #|AU  - Doe, Jane
    #|PY  - 2026
    #|SP  - e102
    #|EP  - e110
    #|ER  - 
  let res = @ris.parse_and_validate(ris)
  assert_eq(res.diagnostics.length(), 0)
}

///|
test "RisDocument::stats handles empty and undated documents cleanly" {
  let empty_stats = ({ records: [], } : @ris.RisDocument).stats()
  assert_eq(empty_stats.record_count, 0)
  assert_eq(empty_stats.with_doi_count, 0)
  assert_eq(empty_stats.with_abstract_count, 0)
  assert_eq(empty_stats.unique_author_count, 0)
  assert_eq(empty_stats.earliest_year, None)
  assert_eq(empty_stats.latest_year, None)

  let undated = @ris.parse(
    "TY  - GEN\nTI  - Draft\nAU  - Alice\nAU  -  alice \nER  - ",
  ).document.stats()
  assert_eq(undated.record_count, 1)
  assert_eq(undated.unique_author_count, 1)
  assert_eq(undated.earliest_year, None)
  assert_eq(undated.latest_year, None)
}

///|
test "200-record merge, deduplication, and bibliometric statistics stress test" {
  let sb1 = StringBuilder()
  let sb2 = StringBuilder()
  // Batch 1: 100 unique records (50 JOUR with DOI, 50 CONF without DOI)
  let mut i = 0
  while i < 100 {
    let yr = 2020 + i % 7
    if i < 50 {
      sb1.write_string("TY  - JOUR\n")
      sb1.write_string("TI  - Journal Paper " + i.to_string() + "\n")
      sb1.write_string("AU  - Author, A" + (i % 20).to_string() + "\n")
      sb1.write_string("PY  - " + yr.to_string() + "\n")
      sb1.write_string("DO  - 10.1000/batch." + i.to_string() + "\n")
      sb1.write_string("KW  - MoonBit\n")
      sb1.write_string("AB  - Abstract " + i.to_string() + "\n")
      sb1.write_string("ER  - \n")
    } else {
      sb1.write_string("TY  - CONF\n")
      sb1.write_string("TI  - Conf Paper " + i.to_string() + "\n")
      sb1.write_string("AU  - Author, B" + (i % 20).to_string() + "\n")
      sb1.write_string("PY  - " + yr.to_string() + "\n")
      sb1.write_string("KW  - Systems\n")
      sb1.write_string("ER  - \n")
    }
    i = i + 1
  }
  // Batch 2: 100 records (30 DOI duplicates, 20 TITLE_YEAR_AUTHOR duplicates, 50 new BOOK records)
  let mut j = 0
  while j < 100 {
    if j < 30 {
      let yr = 2020 + j % 7
      sb2.write_string("TY  - JOUR\n")
      sb2.write_string("TI  - Journal Paper " + j.to_string() + " (PubMed)\n")
      sb2.write_string("AU  - Author, A" + (j % 20).to_string() + "\n")
      sb2.write_string("PY  - " + yr.to_string() + "\n")
      sb2.write_string(
        "DO  - https://doi.org/10.1000/BATCH." + j.to_string() + "\n",
      )
      sb2.write_string("ER  - \n")
    } else if j < 50 {
      let orig = 50 + (j - 30)
      let yr = 2020 + orig % 7
      sb2.write_string("TY  - CONF\n")
      sb2.write_string("TI  - conf paper " + orig.to_string() + "!\n")
      sb2.write_string("AU  - Author, B" + (orig % 20).to_string() + "\n")
      sb2.write_string("PY  - " + yr.to_string() + "\n")
      sb2.write_string("ER  - \n")
    } else {
      let yr = 2018 + j % 9
      sb2.write_string("TY  - BOOK\n")
      sb2.write_string("TI  - Monograph " + j.to_string() + "\n")
      sb2.write_string("AU  - Writer, C" + (j % 10).to_string() + "\n")
      sb2.write_string("PY  - " + yr.to_string() + "\n")
      sb2.write_string("KW  - MoonBit\n")
      sb2.write_string("ER  - \n")
    }
    j = j + 1
  }

  let doc1 = @ris.parse(sb1.to_string()).document
  let doc2 = @ris.parse(sb2.to_string()).document
  assert_eq(doc1.records.length(), 100)
  assert_eq(doc2.records.length(), 100)

  let raw_merged = @ris.merge_documents([doc1, doc2], deduplicate_records=false)
  assert_eq(raw_merged.records.length(), 200)
  let dups = @ris.find_duplicates(raw_merged)
  assert_eq(dups.length(), 50)

  let deduped = @ris.merge_documents([doc1, doc2])
  assert_eq(deduped.records.length(), 150)

  let st = deduped.stats()
  assert_eq(st.record_count, 150)
  assert_eq(st.with_doi_count, 50)
  assert_eq(st.with_abstract_count, 50)
  assert_eq(st.unique_author_count, 50)
  assert_eq(st.earliest_year, Some(2018))
  assert_eq(st.latest_year, Some(2026))

  let by_type = @ris.summarize_by_type(deduped)
  assert_eq(by_type.length(), 3)
  let kws = @ris.summarize_keywords(deduped)
  assert_eq(kws[0].keyword, "moonbit")
  assert_eq(kws[0].count, 100)
  assert_eq(kws[1].keyword, "systems")
  assert_eq(kws[1].count, 50)
}
