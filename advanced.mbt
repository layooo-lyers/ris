///|
/// Built-in academic citation formatting styles.
#derive(Eq, Debug)
pub(all) enum CitationStyle {
  APA
  IEEE
  GBT7714
}

///|
/// Sort order for bibliography records.
#derive(Eq, Debug)
pub(all) enum SortBy {
  YearDesc
  YearAsc
  TitleAsc
  FirstAuthorAsc
}

///|
/// Merge multiple `RisDocument`s (e.g. Web of Science + PubMed + Scopus + CNKI exports)
/// into a single bibliography document, optionally deduplicating overlapping records.
pub fn merge_documents(
  docs : Array[RisDocument],
  deduplicate_records~ : Bool = true,
) -> RisDocument {
  let all : Array[RisRecord] = []
  for doc in docs {
    for rec in doc.records {
      all.push(rec)
    }
  }
  let merged : RisDocument = { records: all, }
  if deduplicate_records {
    deduplicate(merged)
  } else {
    merged
  }
}

///|
fn record_year(rec : RisRecord) -> Int32 {
  match rec.date {
    Some(d) => d.year
    None => 0
  }
}

///|
fn first_author_key(rec : RisRecord) -> String {
  if rec.authors.length() > 0 {
    rec.authors[0].trim().to_lower().to_owned()
  } else {
    "zzzz"
  }
}

///|
fn lex_compare(a : String, b : String) -> Int32 {
  let ca = a.to_array()
  let cb = b.to_array()
  let min_len = if ca.length() < cb.length() {
    ca.length()
  } else {
    cb.length()
  }
  let mut i = 0
  while i < min_len {
    let diff = ca[i].to_int() - cb[i].to_int()
    if diff != 0 {
      return diff
    }
    i = i + 1
  }
  ca.length() - cb.length()
}

///|
fn compare_records(a : RisRecord, b : RisRecord, by : SortBy) -> Int32 {
  match by {
    YearDesc => record_year(b) - record_year(a)
    YearAsc => record_year(a) - record_year(b)
    TitleAsc => lex_compare(a.title.to_lower(), b.title.to_lower())
    FirstAuthorAsc => lex_compare(first_author_key(a), first_author_key(b))
  }
}

///|
/// Return a new array of `RisRecord`s stably sorted by `by`.
pub fn sort_records(
  records : Array[RisRecord],
  by~ : SortBy = YearDesc,
) -> Array[RisRecord] {
  let copy : Array[RisRecord] = []
  for r in records {
    copy.push(r)
  }
  let n = copy.length()
  let mut i = 1
  while i < n {
    let key = copy[i]
    let mut j = i - 1
    while j >= 0 && compare_records(copy[j], key, by) > 0 {
      copy[j + 1] = copy[j]
      j = j - 1
    }
    copy[j + 1] = key
    i = i + 1
  }
  copy
}

///|
fn xml_escape(s : String) -> String {
  let buf = StringBuilder()
  for ch in s {
    match ch {
      '&' => buf.write_string("&amp;")
      '<' => buf.write_string("&lt;")
      '>' => buf.write_string("&gt;")
      '"' => buf.write_string("&quot;")
      '\'' => buf.write_string("&apos;")
      _ => buf.write_char(ch)
    }
  }
  buf.to_string()
}

///|
fn ref_type_to_endnote_name(rt : RefType) -> String {
  match rt {
    JOUR => "Journal Article"
    CONF | CPAPER => "Conference Paper"
    BOOK => "Book"
    CHAP => "Book Section"
    THES => "Thesis"
    RPRT => "Report"
    ELEC => "Web Page"
    PAT => "Patent"
    STD => "Standard"
    _ => "Generic"
  }
}

///|
/// Export a `RisDocument` to EndNote XML format (`<xml><records>...</records></xml>`),
/// directly importable by EndNote and Zotero.
pub fn to_endnote_xml(doc : RisDocument) -> String {
  let out = StringBuilder()
  out.write_string(
    "<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<xml>\n<records>\n",
  )
  for rec in doc.records {
    out.write_string("  <record>\n")
    out.write_string(
      "    <ref-type name=\"" +
      xml_escape(ref_type_to_endnote_name(rec.ref_type)) +
      "\">" +
      xml_escape(rec.ref_type.to_code()) +
      "</ref-type>\n",
    )
    if rec.authors.length() > 0 {
      out.write_string("    <contributors><authors>\n")
      for a in rec.authors {
        out.write_string("      <author>" + xml_escape(a) + "</author>\n")
      }
      out.write_string("    </authors></contributors>\n")
    }
    out.write_string("    <titles>\n")
    if rec.title.length() > 0 {
      out.write_string("      <title>" + xml_escape(rec.title) + "</title>\n")
    }
    let sec = if rec.journal.length() > 0 {
      rec.journal
    } else {
      rec.secondary_title
    }
    if sec.length() > 0 {
      out.write_string(
        "      <secondary-title>" + xml_escape(sec) + "</secondary-title>\n",
      )
    }
    out.write_string("    </titles>\n")
    match rec.date {
      Some(d) =>
        out.write_string(
          "    <dates><year>" + d.year.to_string() + "</year></dates>\n",
        )
      None => ()
    }
    if rec.volume.length() > 0 {
      out.write_string("    <volume>" + xml_escape(rec.volume) + "</volume>\n")
    }
    if rec.issue.length() > 0 {
      out.write_string("    <number>" + xml_escape(rec.issue) + "</number>\n")
    }
    if rec.start_page.length() > 0 {
      let pages = if rec.end_page.length() > 0 {
        rec.start_page + "-" + rec.end_page
      } else {
        rec.start_page
      }
      out.write_string("    <pages>" + xml_escape(pages) + "</pages>\n")
    }
    if rec.doi.length() > 0 {
      out.write_string(
        "    <electronic-resource-num>" +
        xml_escape(normalize_doi(rec.doi)) +
        "</electronic-resource-num>\n",
      )
    }
    if rec.keywords.length() > 0 {
      out.write_string("    <keywords>\n")
      for kw in rec.keywords {
        out.write_string("      <keyword>" + xml_escape(kw) + "</keyword>\n")
      }
      out.write_string("    </keywords>\n")
    }
    if rec.abstract_text.length() > 0 {
      out.write_string(
        "    <abstract>" + xml_escape(rec.abstract_text) + "</abstract>\n",
      )
    }
    out.write_string("  </record>\n")
  }
  out.write_string("</records>\n</xml>\n")
  out.to_string()
}

///|
fn ref_type_gbt_code(rt : RefType) -> String {
  match rt {
    JOUR => "[J]"
    CONF | CPAPER => "[C]"
    BOOK => "[M]"
    CHAP => "[M]"
    THES => "[D]"
    RPRT => "[R]"
    STD => "[S]"
    PAT => "[P]"
    ELEC => "[EB/OL]"
    _ => "[Z]"
  }
}

///|
fn format_single_citation(
  rec : RisRecord,
  index : Int32,
  style : CitationStyle,
) -> String {
  let authors = if rec.authors.length() > 0 {
    join_strings(rec.authors, ", ")
  } else {
    "Anonymous"
  }
  let yr = match rec.date {
    Some(d) => d.year.to_string()
    None => "n.d."
  }
  let venue = if rec.journal.length() > 0 {
    rec.journal
  } else if rec.secondary_title.length() > 0 {
    rec.secondary_title
  } else {
    rec.publisher
  }
  let pages = if rec.start_page.length() > 0 && rec.end_page.length() > 0 {
    rec.start_page + "-" + rec.end_page
  } else {
    rec.start_page
  }
  let doi_suffix = if rec.doi.length() > 0 {
    " https://doi.org/" + normalize_doi(rec.doi)
  } else {
    ""
  }

  match style {
    APA => {
      let buf = StringBuilder()
      buf.write_string(authors + " (" + yr + "). " + rec.title + ".")
      if venue.length() > 0 {
        buf.write_string(" *" + venue + "*")
        if rec.volume.length() > 0 {
          buf.write_string(", " + rec.volume)
          if rec.issue.length() > 0 {
            buf.write_string("(" + rec.issue + ")")
          }
        }
        if pages.length() > 0 {
          buf.write_string(", " + pages)
        }
        buf.write_char('.')
      }
      buf.write_string(doi_suffix)
      buf.to_string()
    }
    IEEE => {
      let buf = StringBuilder()
      buf.write_string(
        "[" +
        (index + 1).to_string() +
        "] " +
        authors +
        ", \"" +
        rec.title +
        ",\"",
      )
      if venue.length() > 0 {
        buf.write_string(" *" + venue + "*")
      }
      if rec.volume.length() > 0 {
        buf.write_string(", vol. " + rec.volume)
      }
      if rec.issue.length() > 0 {
        buf.write_string(", no. " + rec.issue)
      }
      if pages.length() > 0 {
        buf.write_string(", pp. " + pages)
      }
      buf.write_string(", " + yr + ".")
      if rec.doi.length() > 0 {
        buf.write_string(" doi: " + normalize_doi(rec.doi) + ".")
      }
      buf.to_string()
    }
    GBT7714 => {
      let buf = StringBuilder()
      buf.write_string(
        "[" +
        (index + 1).to_string() +
        "] " +
        authors +
        ". " +
        rec.title +
        ref_type_gbt_code(rec.ref_type) +
        ".",
      )
      if venue.length() > 0 {
        buf.write_string(" " + venue + ", " + yr)
        if rec.volume.length() > 0 {
          buf.write_string(", " + rec.volume)
          if rec.issue.length() > 0 {
            buf.write_string("(" + rec.issue + ")")
          }
        }
        if pages.length() > 0 {
          buf.write_string(": " + pages)
        }
        buf.write_char('.')
      } else {
        buf.write_string(" " + yr + ".")
      }
      buf.to_string()
    }
  }
}

///|
/// Format all records in `doc` as a ready-to-paste Markdown reference list
/// supporting `APA` (7th), `IEEE`, and Chinese national standard `GBT7714` (GB/T 7714-2015).
pub fn to_markdown_citations(
  doc : RisDocument,
  style~ : CitationStyle = APA,
) -> String {
  let out = StringBuilder()
  for i, rec in doc.records {
    if i > 0 {
      out.write_char('\n')
    }
    out.write_string(format_single_citation(rec, i, style))
  }
  out.to_string()
}
