///|
/// Normalize a DOI string by stripping `https://doi.org/`, `http://dx.doi.org/`,
/// or `doi:` prefixes and lowercasing.
pub fn normalize_doi(raw : String) -> String {
  let mut s = raw.trim().to_lower().to_owned()
  if s.has_prefix("https://doi.org/") {
    s = s.clamped_view(start=16).to_owned()
  } else if s.has_prefix("http://doi.org/") {
    s = s.clamped_view(start=15).to_owned()
  } else if s.has_prefix("https://dx.doi.org/") {
    s = s.clamped_view(start=19).to_owned()
  } else if s.has_prefix("http://dx.doi.org/") {
    s = s.clamped_view(start=18).to_owned()
  } else if s.has_prefix("doi:") {
    s = s.clamped_view(start=4).trim().to_owned()
  }
  s
}

///|
/// Validate basic DOI syntax (`10.<4+ digits>/<non-empty suffix>`).
pub fn is_valid_doi(raw : String) -> Bool {
  let s = normalize_doi(raw)
  if !s.has_prefix("10.") {
    return false
  }
  let chars = s.to_array()
  let len = chars.length()
  let mut i = 3
  let mut prefix_digits = 0
  while i < len && chars[i] != '/' {
    let ch = chars[i]
    if is_digit(ch) {
      prefix_digits = prefix_digits + 1
    } else if ch != '.' {
      return false
    }
    i = i + 1
  }
  if prefix_digits < 4 || i >= len - 1 || chars[i] != '/' {
    return false
  }
  // Suffix must not contain whitespace
  let mut j = i + 1
  while j < len {
    if chars[j] == ' ' || chars[j] == '\t' {
      return false
    }
    j = j + 1
  }
  true
}

///|
/// Validate an ISSN (8-digit modulo-11 check) or ISBN-10 / ISBN-13 check digit.
pub fn is_valid_issn_or_isbn(raw : String) -> Bool {
  let clean : Array[Char] = []
  for ch in raw.trim().to_upper() {
    if is_digit(ch) || ch == 'X' {
      clean.push(ch)
    } else if ch == '-' || ch == ' ' {
      continue
    } else {
      return false
    }
  }
  let n = clean.length()
  if n == 8 {
    // ISSN checksum: sum_{i=0..7} (8 - i) * d_i % 11 == 0
    let mut sum = 0
    for i, ch in clean {
      let v = if ch == 'X' {
        if i == 7 {
          10
        } else {
          return false
        }
      } else {
        ch.to_int() - '0'.to_int()
      }
      sum = sum + (8 - i) * v
    }
    sum % 11 == 0
  } else if n == 10 {
    // ISBN-10 checksum
    let mut sum = 0
    for i, ch in clean {
      let v = if ch == 'X' {
        if i == 9 {
          10
        } else {
          return false
        }
      } else {
        ch.to_int() - '0'.to_int()
      }
      sum = sum + (10 - i) * v
    }
    sum % 11 == 0
  } else if n == 13 {
    // ISBN-13 checksum
    let mut sum = 0
    for i, ch in clean {
      if ch == 'X' {
        return false
      }
      let v = ch.to_int() - '0'.to_int()
      let w = if i % 2 == 0 { 1 } else { 3 }
      sum = sum + w * v
    }
    sum % 10 == 0
  } else {
    false
  }
}

///|
/// Validate bibliographic integrity across all records in `doc`.
pub fn validate(doc : RisDocument) -> Array[Diagnostic] {
  let diags : Array[Diagnostic] = []
  for rec in doc.records {
    if rec.title.trim().length() == 0 {
      diags.push({
        severity: Error,
        code: "MISSING_TITLE",
        line: rec.start_line,
        message: "Record at line " +
        rec.start_line.to_string() +
        " is missing a title (TI/T1).",
      })
    }
    if rec.authors.length() == 0 && rec.editors.length() == 0 {
      diags.push({
        severity: Warning,
        code: "MISSING_AUTHOR",
        line: rec.start_line,
        message: "Record at line " +
        rec.start_line.to_string() +
        " has no author (AU/A1) or editor (ED/A2).",
      })
    }
    if rec.date is None {
      diags.push({
        severity: Warning,
        code: "MISSING_YEAR",
        line: rec.start_line,
        message: "Record at line " +
        rec.start_line.to_string() +
        " is missing a publication year (PY/Y1).",
      })
    }
    if rec.doi.length() > 0 && !is_valid_doi(rec.doi) {
      diags.push({
        severity: Error,
        code: "INVALID_DOI",
        line: rec.start_line,
        message: "Invalid DOI format: " + rec.doi,
      })
    }
    for sn in rec.issn_isbn {
      if !is_valid_issn_or_isbn(sn) {
        diags.push({
          severity: Error,
          code: "INVALID_ISSN_ISBN",
          line: rec.start_line,
          message: "Invalid ISSN/ISBN check digit: " + sn,
        })
      }
    }
    match (parse_uint(rec.start_page), parse_uint(rec.end_page)) {
      (Some(sp), Some(ep)) =>
        if sp > ep {
          diags.push({
            severity: Error,
            code: "INVALID_PAGE_RANGE",
            line: rec.start_line,
            message: "Start page (" +
            sp.to_string() +
            ") exceeds end page (" +
            ep.to_string() +
            ").",
          })
        }
      _ => ()
    }
  }
  diags
}

///|
fn normalize_alnum(s : String) -> String {
  let buf = StringBuilder()
  for ch in s.to_lower() {
    let ok = (ch >= 'a' && ch <= 'z') || (ch >= '0' && ch <= '9')
    if ok {
      buf.write_char(ch)
    }
  }
  buf.to_string()
}

///|
fn dedup_key(rec : RisRecord) -> (String, String) {
  if rec.doi.length() > 0 {
    return ("DOI", normalize_doi(rec.doi))
  }
  let yr = match rec.date {
    Some(d) => d.year.to_string()
    None => "0000"
  }
  let first_au = if rec.authors.length() > 0 {
    normalize_alnum(rec.authors[0])
  } else {
    ""
  }
  ("TITLE_YEAR_AUTHOR", normalize_alnum(rec.title) + "|" + yr + "|" + first_au)
}

///|
/// Detect duplicate literature records across merged database exports (WoS, PubMed, Scopus, CNKI).
/// Matches by normalized DOI when present, otherwise by normalized `(title, year, first_author)`.
pub fn find_duplicates(doc : RisDocument) -> Array[DuplicateGroup] {
  let groups : Map[String, DuplicateGroup] = Map([])
  let order : Array[String] = []
  for idx, rec in doc.records {
    let (reason, key) = dedup_key(rec)
    let map_key = reason + ":" + key
    match groups.get(map_key) {
      Some(g) => {
        g.indices.push(idx)
        g.lines.push(rec.start_line)
      }
      None => {
        groups.set(map_key, {
          reason,
          key,
          indices: [idx],
          lines: [rec.start_line],
        })
        order.push(map_key)
      }
    }
  }
  let out : Array[DuplicateGroup] = []
  for k in order {
    match groups.get(k) {
      Some(g) => if g.indices.length() >= 2 { out.push(g) }
      None => ()
    }
  }
  out
}

///|
/// Return a new `RisDocument` with duplicate records removed (keeping first occurrence).
pub fn deduplicate(doc : RisDocument) -> RisDocument {
  let seen : Map[String, Bool] = Map([])
  let unique : Array[RisRecord] = []
  for rec in doc.records {
    let (reason, key) = dedup_key(rec)
    let map_key = reason + ":" + key
    if seen.get(map_key) is None {
      seen.set(map_key, true)
      unique.push(rec)
    }
  }
  { records: unique, }
}

///|
/// Filter bibliography records according to `filter`.
pub fn filter_records(
  doc : RisDocument,
  filter : RecordFilter,
) -> Array[RisRecord] {
  let out : Array[RisRecord] = []
  for rec in doc.records {
    match filter.ref_type {
      Some(rt) => if rec.ref_type != rt { continue }
      None => ()
    }
    match filter.title_contains {
      Some(needle) =>
        if !rec.title.to_lower().contains(needle.trim().to_lower()) {
          continue
        }
      None => ()
    }
    match filter.author_contains {
      Some(needle) => {
        let low = needle.trim().to_lower()
        let mut matched = false
        for a in rec.authors {
          if a.to_lower().contains(low) {
            matched = true
            break
          }
        }
        if !matched {
          continue
        }
      }
      None => ()
    }
    match filter.keyword {
      Some(kw) => {
        let low = kw.trim().to_lower().to_owned()
        let mut matched = false
        for k in rec.keywords {
          if k.trim().to_lower().to_owned() == low {
            matched = true
            break
          }
        }
        if !matched {
          continue
        }
      }
      None => ()
    }
    match filter.year_from {
      Some(yf) =>
        match rec.date {
          Some(d) => if d.year < yf { continue }
          None => continue
        }
      None => ()
    }
    match filter.year_to {
      Some(yt) =>
        match rec.date {
          Some(d) => if d.year > yt { continue }
          None => continue
        }
      None => ()
    }
    match filter.has_doi {
      Some(want) => if (rec.doi.length() > 0) != want { continue }
      None => ()
    }
    out.push(rec)
  }
  out
}

///|
/// Count publications grouped by `RefType`.
pub fn summarize_by_type(doc : RisDocument) -> Array[TypeCount] {
  let counts : Map[String, TypeCount] = Map([])
  let order : Array[String] = []
  for rec in doc.records {
    let code = rec.ref_type.to_code()
    match counts.get(code) {
      Some(prev) =>
        counts.set(code, { ref_type: prev.ref_type, count: prev.count + 1, })
      None => {
        counts.set(code, { ref_type: rec.ref_type, count: 1, })
        order.push(code)
      }
    }
  }
  let out : Array[TypeCount] = []
  for code in order {
    match counts.get(code) {
      Some(tc) => out.push(tc)
      None => ()
    }
  }
  out
}

///|
/// Count publications grouped by publication year, sorted ascending.
pub fn summarize_by_year(doc : RisDocument) -> Array[YearCount] {
  let counts : Map[Int32, Int32] = Map([])
  let years : Array[Int32] = []
  for rec in doc.records {
    match rec.date {
      Some(d) =>
        match counts.get(d.year) {
          Some(c) => counts.set(d.year, c + 1)
          None => {
            counts.set(d.year, 1)
            years.push(d.year)
          }
        }
      None => ()
    }
  }
  years.sort()
  let out : Array[YearCount] = []
  for y in years {
    match counts.get(y) {
      Some(c) => out.push({ year: y, count: c, })
      None => ()
    }
  }
  out
}

///|
/// Count normalized keyword frequencies across all records.
pub fn summarize_keywords(doc : RisDocument) -> Array[KeywordCount] {
  let counts : Map[String, Int32] = Map([])
  let order : Array[String] = []
  for rec in doc.records {
    for kw in rec.keywords {
      let key = kw.trim().to_lower().to_owned()
      if key.length() == 0 {
        continue
      }
      match counts.get(key) {
        Some(c) => counts.set(key, c + 1)
        None => {
          counts.set(key, 1)
          order.push(key)
        }
      }
    }
  }
  let out : Array[KeywordCount] = []
  for k in order {
    match counts.get(k) {
      Some(c) => out.push({ keyword: k, count: c, })
      None => ()
    }
  }
  out
}
