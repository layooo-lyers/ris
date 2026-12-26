///|
fn is_digit(ch : Char) -> Bool {
  ch >= '0' && ch <= '9'
}

///|
fn is_upper_or_digit(ch : Char) -> Bool {
  (ch >= 'A' && ch <= 'Z') || (ch >= '0' && ch <= '9')
}

///|
fn parse_uint(s : String) -> Int32? {
  let t = s.trim().to_owned()
  if t.length() == 0 {
    return None
  }
  let mut acc = 0
  for ch in t {
    if !is_digit(ch) {
      return None
    }
    acc = acc * 10 + (ch.to_int() - '0'.to_int())
  }
  Some(acc)
}

///|
/// Parse an RIS date (`YYYY`, `YYYY/MM`, `YYYY/MM/DD`, `YYYY/MM/DD/other`, or `YYYY-MM-DD`).
pub fn parse_ris_date(raw : String) -> RisDate? {
  let s = raw.trim().to_owned()
  if s.length() == 0 {
    return None
  }
  let parts : Array[String] = []
  let buf = StringBuilder()
  for ch in s {
    if ch == '/' || ch == '-' {
      parts.push(buf.to_string().trim().to_owned())
      buf.reset()
    } else {
      buf.write_char(ch)
    }
  }
  parts.push(buf.to_string().trim().to_owned())
  if parts.length() == 0 {
    return None
  }
  let year = match parse_uint(parts[0]) {
    Some(y) if y >= 1000 && y <= 2199 => y
    _ => return None
  }
  let month : Int32? = if parts.length() >= 2 && parts[1].length() > 0 {
    match parse_uint(parts[1]) {
      Some(m) if m >= 1 && m <= 12 => Some(m)
      _ => None
    }
  } else {
    None
  }
  let day : Int32? = if parts.length() >= 3 && parts[2].length() > 0 {
    match parse_uint(parts[2]) {
      Some(d) if d >= 1 && d <= 31 => Some(d)
      _ => None
    }
  } else {
    None
  }
  Some({ year, month, day, raw: s, })
}

///|
fn parse_ref_type(code : String) -> RefType {
  let u = code.trim().to_upper().to_owned()
  match u {
    "JOUR" => JOUR
    "CONF" => CONF
    "CPAPER" => CPAPER
    "BOOK" => BOOK
    "CHAP" => CHAP
    "THES" => THES
    "RPRT" => RPRT
    "ELEC" => ELEC
    "PREPRINT" => PREPRINT
    "PAT" => PAT
    "STD" => STD
    "GEN" => GEN
    _ => Unknown(u)
  }
}

///|
fn split_lines(input : String) -> Array[String] {
  let cleaned = if input.has_prefix("\u{feff}") {
    input.clamped_view(start=1).to_owned()
  } else {
    input
  }
  let lines : Array[String] = []
  let buf = StringBuilder()
  let chars = cleaned.to_array()
  let len = chars.length()
  let mut i = 0
  while i < len {
    let ch = chars[i]
    if ch == '\r' {
      lines.push(buf.to_string())
      buf.reset()
      if i + 1 < len && chars[i + 1] == '\n' {
        i = i + 2
      } else {
        i = i + 1
      }
    } else if ch == '\n' {
      lines.push(buf.to_string())
      buf.reset()
      i = i + 1
    } else {
      buf.write_char(ch)
      i = i + 1
    }
  }
  lines.push(buf.to_string())
  lines
}

///|
/// Try to parse a standard RIS tagged line `XX  - value` (or relaxed `XX - value` / `ER  -`).
fn parse_tag_line(line : String) -> (String, String)? {
  let chars = line.to_array()
  let len = chars.length()
  if len < 4 {
    return None
  }
  if !is_upper_or_digit(chars[0]) || !is_upper_or_digit(chars[1]) {
    return None
  }
  // Standard RIS is "XX  - " (2 spaces, hyphen, optional space); also accept 1 space before '-'
  let mut idx = 2
  let mut spaces = 0
  while idx < len && chars[idx] == ' ' {
    spaces = spaces + 1
    idx = idx + 1
  }
  if spaces < 1 || spaces > 2 || idx >= len || chars[idx] != '-' {
    return None
  }
  idx = idx + 1
  if idx < len && chars[idx] == ' ' {
    idx = idx + 1
  }
  let tag = line.clamped_view(start=0, end=2).to_owned()
  let val = if idx <= len {
    line.clamped_view(start=idx).trim_end().to_owned()
  } else {
    ""
  }
  Some((tag, val))
}

///|
priv struct RecBuilder {
  ref_type : RefType
  mut title : String
  mut secondary_title : String
  authors : Array[String]
  editors : Array[String]
  mut date : RisDate?
  mut journal : String
  mut volume : String
  mut issue : String
  mut start_page : String
  mut end_page : String
  mut doi : String
  issn_isbn : Array[String]
  keywords : Array[String]
  mut abstract_text : String
  urls : Array[String]
  mut publisher : String
  mut place : String
  mut language : String
  notes : Array[String]
  extra_tags : Array[ExtraTag]
  start_line : Int32
  mut last_tag : String
}

///|
fn RecBuilder::new(ref_type : RefType, start_line : Int32) -> RecBuilder {
  {
    ref_type,
    title: "",
    secondary_title: "",
    authors: [],
    editors: [],
    date: None,
    journal: "",
    volume: "",
    issue: "",
    start_page: "",
    end_page: "",
    doi: "",
    issn_isbn: [],
    keywords: [],
    abstract_text: "",
    urls: [],
    publisher: "",
    place: "",
    language: "",
    notes: [],
    extra_tags: [],
    start_line,
    last_tag: "TY",
  }
}

///|
fn RecBuilder::build(self : RecBuilder) -> RisRecord {
  {
    ref_type: self.ref_type,
    title: self.title,
    secondary_title: self.secondary_title,
    authors: self.authors,
    editors: self.editors,
    date: self.date,
    journal: self.journal,
    volume: self.volume,
    issue: self.issue,
    start_page: self.start_page,
    end_page: self.end_page,
    doi: self.doi,
    issn_isbn: self.issn_isbn,
    keywords: self.keywords,
    abstract_text: self.abstract_text,
    urls: self.urls,
    publisher: self.publisher,
    place: self.place,
    language: self.language,
    notes: self.notes,
    extra_tags: self.extra_tags,
    start_line: self.start_line,
  }
}

///|
/// Parse an RIS bibliography document using a single-pass line state machine.
/// Supports CRLF/LF, UTF-8 BOM, multi-line continuations for `AB`/`TI`/`N1`,
/// and emits line-accurate diagnostics on malformed records without panicking.
pub fn parse(input : String) -> ParseResult {
  let lines = split_lines(input)
  let records : Array[RisRecord] = []
  let diagnostics : Array[Diagnostic] = []
  let mut cur : RecBuilder? = None

  for idx, raw_line in lines {
    let line_no = idx + 1
    let trimmed = raw_line.trim().to_owned()
    if trimmed.length() == 0 {
      continue
    }
    match parse_tag_line(raw_line) {
      Some((tag, val)) =>
        if tag == "TY" {
          match cur {
            Some(prev) => {
              diagnostics.push({
                severity: Warning,
                code: "UNTERMINATED_RECORD",
                line: prev.start_line,
                message: "RIS record starting at line " +
                prev.start_line.to_string() +
                " was not closed with 'ER  -' before next 'TY'.",
              })
              records.push(prev.build())
            }
            None => ()
          }
          cur = Some(RecBuilder::new(parse_ref_type(val), line_no))
        } else if tag == "ER" {
          match cur {
            Some(prev) => {
              records.push(prev.build())
              cur = None
            }
            None =>
              diagnostics.push({
                severity: Warning,
                code: "STRAY_END_RECORD",
                line: line_no,
                message: "Encountered 'ER  -' with no active RIS record.",
              })
          }
        } else {
          let rb = match cur {
            Some(existing) => existing
            None => {
              diagnostics.push({
                severity: Error,
                code: "MISSING_TY_HEADER",
                line: line_no,
                message: "Tag '" +
                tag +
                "' appeared before any 'TY  -' header; assuming GEN.",
              })
              let fresh = RecBuilder::new(GEN, line_no)
              cur = Some(fresh)
              fresh
            }
          }
          rb.last_tag = tag
          match tag {
            "TI" | "T1" =>
              if rb.title.length() == 0 {
                rb.title = val
              } else {
                rb.title = rb.title + " " + val
              }
            "T2" => {
              if rb.secondary_title.length() == 0 {
                rb.secondary_title = val
              }
              if rb.journal.length() == 0 && rb.ref_type == JOUR {
                rb.journal = val
              }
            }
            "JO" | "JF" | "JA" =>
              if rb.journal.length() == 0 {
                rb.journal = val
              }
            "AU" | "A1" => if val.length() > 0 { rb.authors.push(val) }
            "ED" | "A2" => if val.length() > 0 { rb.editors.push(val) }
            "PY" | "Y1" | "DA" =>
              if rb.date is None {
                match parse_ris_date(val) {
                  Some(d) => rb.date = Some(d)
                  None =>
                    diagnostics.push({
                      severity: Error,
                      code: "INVALID_DATE",
                      line: line_no,
                      message: "Invalid RIS date in " + tag + ": " + val,
                    })
                }
              }
            "VL" => rb.volume = val
            "IS" => rb.issue = val
            "SP" => rb.start_page = val
            "EP" => rb.end_page = val
            "DO" => rb.doi = val
            "SN" => if val.length() > 0 { rb.issn_isbn.push(val) }
            "KW" => if val.length() > 0 { rb.keywords.push(val) }
            "AB" | "N2" =>
              if rb.abstract_text.length() == 0 {
                rb.abstract_text = val
              } else {
                rb.abstract_text = rb.abstract_text + "\n" + val
              }
            "UR" | "L1" => if val.length() > 0 { rb.urls.push(val) }
            "PB" => rb.publisher = val
            "CY" => rb.place = val
            "LA" => rb.language = val
            "N1" => if val.length() > 0 { rb.notes.push(val) }
            _ => rb.extra_tags.push({ tag, value: val, line: line_no, })
          }
        }
      None =>
        // Multi-line continuation for abstract / title / note
        match cur {
          Some(rb) =>
            match rb.last_tag {
              "AB" | "N2" => rb.abstract_text = rb.abstract_text + " " + trimmed
              "TI" | "T1" => rb.title = rb.title + " " + trimmed
              "N1" =>
                if rb.notes.length() > 0 {
                  let last_i = rb.notes.length() - 1
                  rb.notes[last_i] = rb.notes[last_i] + " " + trimmed
                }
              _ =>
                diagnostics.push({
                  severity: Warning,
                  code: "MALFORMED_LINE",
                  line: line_no,
                  message: "Line does not match RIS 'XX  - value' syntax: " +
                  trimmed,
                })
            }
          None =>
            diagnostics.push({
              severity: Warning,
              code: "MALFORMED_LINE",
              line: line_no,
              message: "Unexpected non-RIS line outside record: " + trimmed,
            })
        }
    }
  }

  match cur {
    Some(prev) => {
      diagnostics.push({
        severity: Warning,
        code: "UNTERMINATED_RECORD",
        line: prev.start_line,
        message: "RIS record at end of file was not terminated with 'ER  -'.",
      })
      records.push(prev.build())
    }
    None => ()
  }

  { document: { records, }, diagnostics, }
}
