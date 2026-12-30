///|
fn json_escape(s : String) -> String {
  let sb = StringBuilder()
  sb.write_char('"')
  for ch in s {
    match ch {
      '"' => sb.write_string("\\\"")
      '\\' => sb.write_string("\\\\")
      '\n' => sb.write_string("\\n")
      '\r' => sb.write_string("\\r")
      '\t' => sb.write_string("\\t")
      _ =>
        if ch.to_int() < 0x20 {
          sb.write_char(' ')
        } else {
          sb.write_char(ch)
        }
    }
  }
  sb.write_char('"')
  sb.to_string()
}

///|
fn parse_input(
  input : String,
  from_bibtex : Bool,
) -> (@ris.RisDocument, Array[@ris.Diagnostic]) {
  if from_bibtex {
    let doc = @ris.from_bibtex(input)
    (doc, @ris.validate(doc))
  } else {
    let res = @ris.parse_and_validate(input)
    (res.document, res.diagnostics)
  }
}

///|
#export_name("ris_convert")
pub fn ris_convert(
  input : String,
  format : String,
  from_bibtex : Bool,
  dedup : Bool,
) -> String {
  let (parsed_doc, _) = parse_input(input, from_bibtex)
  let doc = if dedup { @ris.deduplicate(parsed_doc) } else { parsed_doc }
  match format.to_lower() {
    "ris" => @ris.format_ris(doc)
    "bibtex" | "bib" => @ris.to_bibtex(doc)
    "csl-json" | "csl" | "json" => @ris.to_csl_json(doc)
    "endnote-xml" | "endnote" | "xml" => @ris.to_endnote_xml(doc)
    "csv" => @ris.to_csv(doc)
    "apa" => @ris.to_markdown_citations(doc, style=@ris.CitationStyle::APA)
    "ieee" => @ris.to_markdown_citations(doc, style=@ris.CitationStyle::IEEE)
    "gbt7714" | "gb7714" =>
      @ris.to_markdown_citations(doc, style=@ris.CitationStyle::GBT7714)
    _ => "Error: Unsupported format '\{format}'"
  }
}

///|
#export_name("ris_validate_json")
pub fn ris_validate_json(input : String, from_bibtex : Bool) -> String {
  let (doc, diagnostics) = parse_input(input, from_bibtex)
  let stats = doc.stats()
  let dups = @ris.find_duplicates(doc)
  let by_type = @ris.summarize_by_type(doc)
  let by_year = @ris.summarize_by_year(doc)
  let top_kw = @ris.summarize_keywords(doc)

  let mut error_count = 0
  let mut warning_count = 0
  for d in diagnostics {
    match d.severity {
      @ris.Severity::Error => error_count += 1
      @ris.Severity::Warning => warning_count += 1
    }
  }

  let sb = StringBuilder()
  sb.write_string("{")
  sb.write_string("\"ok\":")
  sb.write_string(if error_count == 0 { "true" } else { "false" })
  sb.write_string(",\"error_count\":\{error_count}")
  sb.write_string(",\"warning_count\":\{warning_count}")

  sb.write_string(",\"issues\":[")
  for i, d in diagnostics {
    if i > 0 {
      sb.write_char(',')
    }
    let sev = match d.severity {
      @ris.Severity::Error => "error"
      @ris.Severity::Warning => "warning"
    }
    sb.write_string("{\"severity\":")
    sb.write_string(json_escape(sev))
    sb.write_string(",\"code\":")
    sb.write_string(json_escape(d.code))
    sb.write_string(",\"line\":\{d.line}")
    sb.write_string(",\"message\":")
    sb.write_string(json_escape(d.message))
    sb.write_char('}')
  }
  sb.write_char(']')

  sb.write_string(",\"duplicates\":[")
  for i, grp in dups {
    if i > 0 {
      sb.write_char(',')
    }
    sb.write_string("{\"reason\":")
    sb.write_string(json_escape(grp.reason))
    sb.write_string(",\"key\":")
    sb.write_string(json_escape(grp.key))
    sb.write_string(",\"count\":\{grp.indices.length()}")
    sb.write_char('}')
  }
  sb.write_char(']')

  sb.write_string(",\"stats\":{")
  sb.write_string("\"record_count\":\{stats.record_count}")
  sb.write_string(",\"with_doi_count\":\{stats.with_doi_count}")
  sb.write_string(",\"with_abstract_count\":\{stats.with_abstract_count}")
  sb.write_string(",\"unique_author_count\":\{stats.unique_author_count}")
  sb.write_string(",\"duplicate_group_count\":\{dups.length()}")
  sb.write_string(",\"earliest_year\":")
  match stats.earliest_year {
    Some(y) => sb.write_string("\{y}")
    None => sb.write_string("null")
  }
  sb.write_string(",\"latest_year\":")
  match stats.latest_year {
    Some(y) => sb.write_string("\{y}")
    None => sb.write_string("null")
  }
  sb.write_char('}')

  sb.write_string(",\"by_type\":[")
  for i, item in by_type {
    if i > 0 {
      sb.write_char(',')
    }
    sb.write_string("{\"type\":")
    sb.write_string(json_escape(item.ref_type.to_code()))
    sb.write_string(",\"count\":\{item.count}}")
  }
  sb.write_char(']')

  sb.write_string(",\"by_year\":[")
  for i, item in by_year {
    if i > 0 {
      sb.write_char(',')
    }
    sb.write_string("{\"year\":\{item.year},\"count\":\{item.count}}")
  }
  sb.write_char(']')

  sb.write_string(",\"top_keywords\":[")
  let kw_limit = if top_kw.length() < 10 { top_kw.length() } else { 10 }
  for i in 0..<kw_limit {
    if i > 0 {
      sb.write_char(',')
    }
    let item = top_kw[i]
    sb.write_string("{\"keyword\":")
    sb.write_string(json_escape(item.keyword))
    sb.write_string(",\"count\":\{item.count}}")
  }
  sb.write_char(']')

  sb.write_char('}')
  sb.to_string()
}
