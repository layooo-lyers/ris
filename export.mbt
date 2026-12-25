///|
/// Serialize a `RisDocument` back into canonical RIS text for lossless round-trip.
pub fn format_ris(doc : RisDocument) -> String {
  let out = StringBuilder()
  for i, rec in doc.records {
    if i > 0 {
      out.write_char('\n')
    }
    out.write_string("TY  - " + rec.ref_type.to_code() + "\n")
    if rec.title.length() > 0 {
      out.write_string("TI  - " + rec.title + "\n")
    }
    if rec.secondary_title.length() > 0 {
      out.write_string("T2  - " + rec.secondary_title + "\n")
    }
    for a in rec.authors {
      out.write_string("AU  - " + a + "\n")
    }
    for e in rec.editors {
      out.write_string("ED  - " + e + "\n")
    }
    match rec.date {
      Some(d) => out.write_string("PY  - " + d.raw + "\n")
      None => ()
    }
    if rec.journal.length() > 0 {
      out.write_string("JO  - " + rec.journal + "\n")
    }
    if rec.volume.length() > 0 {
      out.write_string("VL  - " + rec.volume + "\n")
    }
    if rec.issue.length() > 0 {
      out.write_string("IS  - " + rec.issue + "\n")
    }
    if rec.start_page.length() > 0 {
      out.write_string("SP  - " + rec.start_page + "\n")
    }
    if rec.end_page.length() > 0 {
      out.write_string("EP  - " + rec.end_page + "\n")
    }
    if rec.doi.length() > 0 {
      out.write_string("DO  - " + rec.doi + "\n")
    }
    for sn in rec.issn_isbn {
      out.write_string("SN  - " + sn + "\n")
    }
    for kw in rec.keywords {
      out.write_string("KW  - " + kw + "\n")
    }
    if rec.abstract_text.length() > 0 {
      out.write_string("AB  - " + rec.abstract_text + "\n")
    }
    for u in rec.urls {
      out.write_string("UR  - " + u + "\n")
    }
    if rec.publisher.length() > 0 {
      out.write_string("PB  - " + rec.publisher + "\n")
    }
    if rec.place.length() > 0 {
      out.write_string("CY  - " + rec.place + "\n")
    }
    if rec.language.length() > 0 {
      out.write_string("LA  - " + rec.language + "\n")
    }
    for n in rec.notes {
      out.write_string("N1  - " + n + "\n")
    }
    for ex in rec.extra_tags {
      out.write_string(ex.tag + "  - " + ex.value + "\n")
    }
    out.write_string("ER  - \n")
  }
  out.to_string()
}

///|
fn first_word_ascii(s : String) -> String {
  let buf = StringBuilder()
  for ch in s.to_lower() {
    if (ch >= 'a' && ch <= 'z') || (ch >= '0' && ch <= '9') {
      buf.write_char(ch)
    } else if buf.to_string().length() > 0 {
      break
    }
  }
  let res = buf.to_string()
  if res.length() == 0 {
    "ref"
  } else {
    res
  }
}

///|
fn generate_cite_key(rec : RisRecord, idx : Int32) -> String {
  let author_part = if rec.authors.length() > 0 {
    first_word_ascii(rec.authors[0])
  } else {
    "anon"
  }
  let year_part = match rec.date {
    Some(d) => d.year.to_string()
    None => "nd"
  }
  let title_part = first_word_ascii(rec.title)
  author_part + year_part + title_part + (idx + 1).to_string()
}

///|
fn join_strings(items : Array[String], sep : String) -> String {
  let buf = StringBuilder()
  for i, s in items {
    if i > 0 {
      buf.write_string(sep)
    }
    buf.write_string(s)
  }
  buf.to_string()
}

///|
/// Export all records in `doc` to clean BibTeX format.
pub fn to_bibtex(doc : RisDocument) -> String {
  let out = StringBuilder()
  for i, rec in doc.records {
    if i > 0 {
      out.write_char('\n')
    }
    let key = generate_cite_key(rec, i)
    out.write_string("@" + rec.ref_type.to_bibtex_type() + "{" + key + ",\n")
    if rec.title.length() > 0 {
      out.write_string("  title = {" + rec.title + "},\n")
    }
    if rec.authors.length() > 0 {
      out.write_string(
        "  author = {" + join_strings(rec.authors, " and ") + "},\n",
      )
    }
    if rec.editors.length() > 0 {
      out.write_string(
        "  editor = {" + join_strings(rec.editors, " and ") + "},\n",
      )
    }
    match rec.date {
      Some(d) => out.write_string("  year = {" + d.year.to_string() + "},\n")
      None => ()
    }
    if rec.journal.length() > 0 {
      let field = match rec.ref_type {
        CONF | CPAPER => "booktitle"
        _ => "journal"
      }
      out.write_string("  " + field + " = {" + rec.journal + "},\n")
    } else if rec.secondary_title.length() > 0 {
      out.write_string("  booktitle = {" + rec.secondary_title + "},\n")
    }
    if rec.volume.length() > 0 {
      out.write_string("  volume = {" + rec.volume + "},\n")
    }
    if rec.issue.length() > 0 {
      out.write_string("  number = {" + rec.issue + "},\n")
    }
    if rec.start_page.length() > 0 && rec.end_page.length() > 0 {
      out.write_string(
        "  pages = {" + rec.start_page + "--" + rec.end_page + "},\n",
      )
    } else if rec.start_page.length() > 0 {
      out.write_string("  pages = {" + rec.start_page + "},\n")
    }
    if rec.doi.length() > 0 {
      out.write_string("  doi = {" + normalize_doi(rec.doi) + "},\n")
    }
    if rec.publisher.length() > 0 {
      out.write_string("  publisher = {" + rec.publisher + "},\n")
    }
    if rec.urls.length() > 0 {
      out.write_string("  url = {" + rec.urls[0] + "},\n")
    }
    if rec.keywords.length() > 0 {
      out.write_string(
        "  keywords = {" + join_strings(rec.keywords, ", ") + "},\n",
      )
    }
    out.write_string("}\n")
  }
  out.to_string()
}

///|
fn json_escape(s : String) -> String {
  let buf = StringBuilder()
  buf.write_char('"')
  for ch in s {
    match ch {
      '"' => buf.write_string("\\\"")
      '\\' => buf.write_string("\\\\")
      '\n' => buf.write_string("\\n")
      '\r' => buf.write_string("\\r")
      '\t' => buf.write_string("\\t")
      _ => buf.write_char(ch)
    }
  }
  buf.write_char('"')
  buf.to_string()
}

///|
fn format_csl_author(raw : String) -> String {
  // RIS author format is typically "Family, Given"
  let parts : Array[String] = []
  let buf = StringBuilder()
  let mut split_done = false
  for ch in raw {
    if ch == ',' && !split_done {
      parts.push(buf.to_string().trim().to_owned())
      buf.reset()
      split_done = true
    } else {
      buf.write_char(ch)
    }
  }
  parts.push(buf.to_string().trim().to_owned())
  if parts.length() == 2 && parts[1].length() > 0 {
    "{\"family\":" +
    json_escape(parts[0]) +
    ",\"given\":" +
    json_escape(parts[1]) +
    "}"
  } else {
    "{\"literal\":" + json_escape(raw.trim().to_owned()) + "}"
  }
}

///|
/// Export all records in `doc` to standard CSL-JSON (Zotero / Pandoc / Citeproc-JS format).
pub fn to_csl_json(doc : RisDocument) -> String {
  let out = StringBuilder()
  out.write_char('[')
  for i, rec in doc.records {
    if i > 0 {
      out.write_char(',')
    }
    let id = generate_cite_key(rec, i)
    out.write_string("{\"id\":")
    out.write_string(json_escape(id))
    out.write_string(",\"type\":")
    out.write_string(json_escape(rec.ref_type.to_csl_type()))
    if rec.title.length() > 0 {
      out.write_string(",\"title\":")
      out.write_string(json_escape(rec.title))
    }
    if rec.authors.length() > 0 {
      out.write_string(",\"author\":[")
      for j, a in rec.authors {
        if j > 0 {
          out.write_char(',')
        }
        out.write_string(format_csl_author(a))
      }
      out.write_char(']')
    }
    match rec.date {
      Some(d) => {
        out.write_string(",\"issued\":{\"date-parts\":[[")
        out.write_string(d.year.to_string())
        match d.month {
          Some(m) => {
            out.write_char(',')
            out.write_string(m.to_string())
            match d.day {
              Some(day) => {
                out.write_char(',')
                out.write_string(day.to_string())
              }
              None => ()
            }
          }
          None => ()
        }
        out.write_string("]]}")
      }
      None => ()
    }
    let container = if rec.journal.length() > 0 {
      rec.journal
    } else {
      rec.secondary_title
    }
    if container.length() > 0 {
      out.write_string(",\"container-title\":")
      out.write_string(json_escape(container))
    }
    if rec.volume.length() > 0 {
      out.write_string(",\"volume\":")
      out.write_string(json_escape(rec.volume))
    }
    if rec.issue.length() > 0 {
      out.write_string(",\"issue\":")
      out.write_string(json_escape(rec.issue))
    }
    if rec.start_page.length() > 0 && rec.end_page.length() > 0 {
      out.write_string(",\"page\":")
      out.write_string(json_escape(rec.start_page + "-" + rec.end_page))
    } else if rec.start_page.length() > 0 {
      out.write_string(",\"page\":")
      out.write_string(json_escape(rec.start_page))
    }
    if rec.doi.length() > 0 {
      out.write_string(",\"DOI\":")
      out.write_string(json_escape(normalize_doi(rec.doi)))
    }
    if rec.publisher.length() > 0 {
      out.write_string(",\"publisher\":")
      out.write_string(json_escape(rec.publisher))
    }
    out.write_char('}')
  }
  out.write_char(']')
  out.to_string()
}

///|
fn csv_escape(field : String) -> String {
  let mut needs_quote = false
  for ch in field {
    if ch == ',' || ch == '"' || ch == '\n' || ch == '\r' {
      needs_quote = true
      break
    }
  }
  if !needs_quote {
    return field
  }
  let buf = StringBuilder()
  buf.write_char('"')
  for ch in field {
    if ch == '"' {
      buf.write_string("\"\"")
    } else {
      buf.write_char(ch)
    }
  }
  buf.write_char('"')
  buf.to_string()
}

///|
/// Export all records in `doc` to RFC 4180 CSV bibliography table format.
pub fn to_csv(doc : RisDocument) -> String {
  let out = StringBuilder()
  out.write_string(
    "type,title,authors,year,journal,volume,issue,pages,doi,keywords\n",
  )
  for rec in doc.records {
    let yr = match rec.date {
      Some(d) => d.year.to_string()
      None => ""
    }
    let pages = if rec.start_page.length() > 0 && rec.end_page.length() > 0 {
      rec.start_page + "-" + rec.end_page
    } else {
      rec.start_page
    }
    let row = [
      rec.ref_type.to_code(),
      rec.title,
      join_strings(rec.authors, "; "),
      yr,
      if rec.journal.length() > 0 {
        rec.journal
      } else {
        rec.secondary_title
      },
      rec.volume,
      rec.issue,
      pages,
      normalize_doi(rec.doi),
      join_strings(rec.keywords, "; "),
    ]
    for i, cell in row {
      if i > 0 {
        out.write_char(',')
      }
      out.write_string(csv_escape(cell))
    }
    out.write_char('\n')
  }
  out.to_string()
}
