///|
fn bibtex_type_to_ref_type(raw : String) -> RefType {
  match raw.trim().to_lower().to_owned() {
    "article" => JOUR
    "inproceedings" | "conference" => CONF
    "book" => BOOK
    "incollection" | "inbook" => CHAP
    "phdthesis" | "mastersthesis" => THES
    "techreport" => RPRT
    "online" | "electronic" => ELEC
    _ => GEN
  }
}

///|
fn split_bibtex_authors(raw : String) -> Array[String] {
  let out : Array[String] = []
  let buf = StringBuilder()
  let chars = raw.to_array()
  let len = chars.length()
  let mut i = 0
  while i < len {
    // Detect " and " (case-insensitive) outside braces
    if i + 5 <= len &&
      chars[i] == ' ' &&
      (chars[i + 1] == 'a' || chars[i + 1] == 'A') &&
      (chars[i + 2] == 'n' || chars[i + 2] == 'N') &&
      (chars[i + 3] == 'd' || chars[i + 3] == 'D') &&
      chars[i + 4] == ' ' {
      let item = buf.to_string().trim().to_owned()
      if item.length() > 0 {
        out.push(item)
      }
      buf.reset()
      i = i + 5
    } else {
      buf.write_char(chars[i])
      i = i + 1
    }
  }
  let last = buf.to_string().trim().to_owned()
  if last.length() > 0 {
    out.push(last)
  }
  out
}

///|
fn split_pages(raw : String) -> (String, String) {
  let t = raw.trim().to_owned()
  let chars = t.to_array()
  let len = chars.length()
  let mut i = 0
  while i < len {
    if chars[i] == '-' {
      let sp = t.clamped_view(start=0, end=i).trim().to_owned()
      let mut j = i
      while j < len && chars[j] == '-' {
        j = j + 1
      }
      let ep = t.clamped_view(start=j).trim().to_owned()
      return (sp, ep)
    }
    i = i + 1
  }
  (t, "")
}

///|
/// Parse standard BibTeX entries (`@article{key, field = {value}, ...}`) directly
/// into a `RisDocument`, enabling bidirectional BibTeX <-> RIS conversion.
pub fn from_bibtex(input : String) -> RisDocument {
  let records : Array[RisRecord] = []
  let chars = input.to_array()
  let len = chars.length()
  let mut i = 0
  let mut line_no = 1

  while i < len {
    if chars[i] == '\n' {
      line_no = line_no + 1
      i = i + 1
      continue
    }
    if chars[i] != '@' {
      i = i + 1
      continue
    }
    let start_line = line_no
    i = i + 1
    let type_buf = StringBuilder()
    while i < len && chars[i] != '{' && chars[i] != '(' && chars[i] != '\n' {
      type_buf.write_char(chars[i])
      i = i + 1
    }
    if i >= len || (chars[i] != '{' && chars[i] != '(') {
      continue
    }
    let ref_type = bibtex_type_to_ref_type(type_buf.to_string())
    let close_delim = if chars[i] == '{' { '}' } else { ')' }
    i = i + 1
    // Skip citation key until first comma
    while i < len && chars[i] != ',' && chars[i] != close_delim {
      if chars[i] == '\n' {
        line_no = line_no + 1
      }
      i = i + 1
    }
    if i < len && chars[i] == ',' {
      i = i + 1
    }

    let mut title = ""
    let mut secondary_title = ""
    let authors : Array[String] = []
    let editors : Array[String] = []
    let mut date : RisDate? = None
    let mut journal = ""
    let mut volume = ""
    let mut issue = ""
    let mut start_page = ""
    let mut end_page = ""
    let mut doi = ""
    let issn_isbn : Array[String] = []
    let keywords : Array[String] = []
    let mut abstract_text = ""
    let urls : Array[String] = []
    let mut publisher = ""
    let mut place = ""

    while i < len {
      while i < len &&
            (
              chars[i] == ' ' ||
              chars[i] == '\t' ||
              chars[i] == '\r' ||
              chars[i] == '\n' ||
              chars[i] == ','
            ) {
        if chars[i] == '\n' {
          line_no = line_no + 1
        }
        i = i + 1
      }
      if i >= len || chars[i] == close_delim {
        if i < len {
          i = i + 1
        }
        break
      }
      // Read field name
      let name_buf = StringBuilder()
      while i < len &&
            chars[i] != '=' &&
            chars[i] != close_delim &&
            chars[i] != '\n' {
        name_buf.write_char(chars[i])
        i = i + 1
      }
      if i >= len || chars[i] != '=' {
        continue
      }
      i = i + 1
      while i < len && (chars[i] == ' ' || chars[i] == '\t') {
        i = i + 1
      }
      // Read field value ({...}, "...", or bare token)
      let val_buf = StringBuilder()
      if i < len && chars[i] == '{' {
        i = i + 1
        let mut depth = 1
        while i < len && depth > 0 {
          if chars[i] == '\n' {
            line_no = line_no + 1
          }
          if chars[i] == '{' {
            depth = depth + 1
            val_buf.write_char('{')
          } else if chars[i] == '}' {
            depth = depth - 1
            if depth > 0 {
              val_buf.write_char('}')
            }
          } else {
            val_buf.write_char(chars[i])
          }
          i = i + 1
        }
      } else if i < len && chars[i] == '"' {
        i = i + 1
        while i < len && chars[i] != '"' {
          if chars[i] == '\n' {
            line_no = line_no + 1
          }
          val_buf.write_char(chars[i])
          i = i + 1
        }
        if i < len {
          i = i + 1
        }
      } else {
        while i < len &&
              chars[i] != ',' &&
              chars[i] != close_delim &&
              chars[i] != '\n' {
          val_buf.write_char(chars[i])
          i = i + 1
        }
      }

      let fname = name_buf.to_string().trim().to_lower().to_owned()
      let fval = val_buf.to_string().trim().to_owned()
      match fname {
        "title" => title = fval
        "booktitle" => secondary_title = fval
        "journal" => journal = fval
        "author" =>
          for a in split_bibtex_authors(fval) {
            authors.push(a)
          }
        "editor" =>
          for e in split_bibtex_authors(fval) {
            editors.push(e)
          }
        "year" => date = parse_ris_date(fval)
        "volume" => volume = fval
        "number" => issue = fval
        "pages" => {
          let (sp, ep) = split_pages(fval)
          start_page = sp
          end_page = ep
        }
        "doi" => doi = fval
        "issn" | "isbn" => if fval.length() > 0 { issn_isbn.push(fval) }
        "url" => if fval.length() > 0 { urls.push(fval) }
        "publisher" => publisher = fval
        "address" => place = fval
        "abstract" => abstract_text = fval
        "keywords" => {
          let kbuf = StringBuilder()
          for ch in fval {
            if ch == ',' || ch == ';' {
              let kw = kbuf.to_string().trim().to_owned()
              if kw.length() > 0 {
                keywords.push(kw)
              }
              kbuf.reset()
            } else {
              kbuf.write_char(ch)
            }
          }
          let last_kw = kbuf.to_string().trim().to_owned()
          if last_kw.length() > 0 {
            keywords.push(last_kw)
          }
        }
        _ => ()
      }
    }

    records.push({
      ref_type,
      title,
      secondary_title,
      authors,
      editors,
      date,
      journal,
      volume,
      issue,
      start_page,
      end_page,
      doi,
      issn_isbn,
      keywords,
      abstract_text,
      urls,
      publisher,
      place,
      language: "",
      notes: [],
      extra_tags: [],
      start_line,
    })
  }
  { records, }
}
