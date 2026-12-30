///|
/// Parse an RIS document and run bibliographic integrity validation in one call,
/// combining parser and validator diagnostics.
pub fn parse_and_validate(input : String) -> ParseResult {
  let res = parse(input)
  let val_diags = validate(res.document)
  let all_diags : Array[Diagnostic] = []
  for d in res.diagnostics {
    all_diags.push(d)
  }
  for d in val_diags {
    all_diags.push(d)
  }
  { document: res.document, diagnostics: all_diags, }
}

///|
/// High-level overview statistics for a `RisDocument`.
#derive(Eq, Debug)
pub(all) struct BibliographyStats {
  record_count : Int32
  with_doi_count : Int32
  with_abstract_count : Int32
  unique_author_count : Int32
  earliest_year : Int32?
  latest_year : Int32?
}

///|
/// Compute high-level summary statistics across all bibliography records in `self`.
pub fn RisDocument::stats(self : RisDocument) -> BibliographyStats {
  let authors : Map[String, Bool] = Map([])
  let mut with_doi = 0
  let mut with_abs = 0
  let mut min_yr : Int32? = None
  let mut max_yr : Int32? = None
  for rec in self.records {
    if rec.doi.trim().length() > 0 {
      with_doi = with_doi + 1
    }
    if rec.abstract_text.trim().length() > 0 {
      with_abs = with_abs + 1
    }
    for a in rec.authors {
      let key = a.trim().to_lower().to_owned()
      if key.length() > 0 {
        authors.set(key, true)
      }
    }
    match rec.date {
      Some(d) => {
        min_yr = match min_yr {
          Some(cur) => Some(if d.year < cur { d.year } else { cur })
          None => Some(d.year)
        }
        max_yr = match max_yr {
          Some(cur) => Some(if d.year > cur { d.year } else { cur })
          None => Some(d.year)
        }
      }
      None => ()
    }
  }
  {
    record_count: self.records.length(),
    with_doi_count: with_doi,
    with_abstract_count: with_abs,
    unique_author_count: authors.length(),
    earliest_year: min_yr,
    latest_year: max_yr,
  }
}
