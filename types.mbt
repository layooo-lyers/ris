///|
/// Standard RIS reference types (`TY` tag).
#derive(Eq, Debug)
pub(all) enum RefType {
  JOUR
  CONF
  CPAPER
  BOOK
  CHAP
  THES
  RPRT
  ELEC
  PREPRINT
  PAT
  STD
  GEN
  Unknown(String)
}

///|
/// Diagnostic severity level.
#derive(Eq, Debug)
pub(all) enum Severity {
  Error
  Warning
}

///|
/// Line-accurate diagnostic emitted during parsing or citation validation.
#derive(Eq, Debug)
pub(all) struct Diagnostic {
  severity : Severity
  code : String
  line : Int32
  message : String
}

///|
/// Structured publication date parsed from `PY` / `Y1` / `DA` tags (`YYYY/MM/DD/other`).
#derive(Eq, Debug)
pub(all) struct RisDate {
  year : Int32
  month : Int32?
  day : Int32?
  raw : String
}

///|
/// Extra unmapped RIS tag preserved losslessly (`XX  - value`).
#derive(Eq, Debug)
pub(all) struct ExtraTag {
  tag : String
  value : String
  line : Int32
}

///|
/// One bibliographic record between `TY  - ...` and `ER  - `.
#derive(Eq, Debug)
pub(all) struct RisRecord {
  ref_type : RefType
  title : String
  secondary_title : String
  authors : Array[String]
  editors : Array[String]
  date : RisDate?
  journal : String
  volume : String
  issue : String
  start_page : String
  end_page : String
  doi : String
  issn_isbn : Array[String]
  keywords : Array[String]
  abstract_text : String
  urls : Array[String]
  publisher : String
  place : String
  language : String
  notes : Array[String]
  extra_tags : Array[ExtraTag]
  start_line : Int32
}

///|
/// Complete parsed RIS bibliography document.
#derive(Eq, Debug)
pub(all) struct RisDocument {
  records : Array[RisRecord]
}

///|
/// Result of `parse` or `parse_and_validate`.
#derive(Eq, Debug)
pub(all) struct ParseResult {
  document : RisDocument
  diagnostics : Array[Diagnostic]
}

///|
/// Group of duplicate bibliography records sharing a normalized DOI or title/year/author key.
#derive(Eq, Debug)
pub(all) struct DuplicateGroup {
  reason : String
  key : String
  indices : Array[Int32]
  lines : Array[Int32]
}

///|
/// Publication count grouped by `RefType`.
#derive(Eq, Debug)
pub(all) struct TypeCount {
  ref_type : RefType
  count : Int32
}

///|
/// Publication count grouped by publication year.
#derive(Eq, Debug)
pub(all) struct YearCount {
  year : Int32
  count : Int32
}

///|
/// Keyword frequency entry.
#derive(Eq, Debug)
pub(all) struct KeywordCount {
  keyword : String
  count : Int32
}

///|
/// Filter criteria for querying bibliography records.
#derive(Eq, Debug)
pub(all) struct RecordFilter {
  ref_type : RefType?
  author_contains : String?
  title_contains : String?
  keyword : String?
  year_from : Int32?
  year_to : Int32?
  has_doi : Bool?
}

///|
/// Return an empty `RecordFilter` matching all records.
pub fn RecordFilter::all() -> RecordFilter {
  {
    ref_type: None,
    author_contains: None,
    title_contains: None,
    keyword: None,
    year_from: None,
    year_to: None,
    has_doi: None,
  }
}

///|
/// Convert `RefType` to its canonical RIS `TY` code.
pub fn RefType::to_code(self : RefType) -> String {
  match self {
    JOUR => "JOUR"
    CONF => "CONF"
    CPAPER => "CPAPER"
    BOOK => "BOOK"
    CHAP => "CHAP"
    THES => "THES"
    RPRT => "RPRT"
    ELEC => "ELEC"
    PREPRINT => "PREPRINT"
    PAT => "PAT"
    STD => "STD"
    GEN => "GEN"
    Unknown(s) => s
  }
}

///|
/// Convert `RefType` to the corresponding BibTeX entry type.
pub fn RefType::to_bibtex_type(self : RefType) -> String {
  match self {
    JOUR => "article"
    CONF | CPAPER => "inproceedings"
    BOOK => "book"
    CHAP => "incollection"
    THES => "phdthesis"
    RPRT => "techreport"
    _ => "misc"
  }
}

///|
/// Convert `RefType` to the corresponding CSL-JSON type string.
pub fn RefType::to_csl_type(self : RefType) -> String {
  match self {
    JOUR => "article-journal"
    CONF | CPAPER => "paper-conference"
    BOOK => "book"
    CHAP => "chapter"
    THES => "thesis"
    RPRT => "report"
    ELEC => "webpage"
    PAT => "patent"
    STD => "standard"
    _ => "article"
  }
}
