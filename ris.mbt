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
