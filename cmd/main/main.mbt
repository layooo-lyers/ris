///|
fn main {
  let sample =
    #|TY  - JOUR
    #|TI  - Fast WebAssembly Compilation in MoonBit
    #|AU  - Zhang, Hongbo
    #|AU  - Li, Wei
    #|PY  - 2026/05/12
    #|JO  - Journal of Programming Languages
    #|VL  - 14
    #|IS  - 2
    #|SP  - 101
    #|EP  - 124
    #|DO  - https://doi.org/10.1145/3656401
    #|SN  - 0378-5955
    #|KW  - MoonBit
    #|KW  - WebAssembly
    #|AB  - We present a fast compiler architecture targeting Wasm and JS.
    #|ER  - 
    #|
    #|TY  - JOUR
    #|TI  - Fast WebAssembly Compilation in MoonBit
    #|AU  - Zhang, Hongbo
    #|PY  - 2026
    #|DO  - 10.1145/3656401
    #|ER  - 
    #|
    #|TY  - CONF
    #|TI  - Offline Bibliography Pipelines
    #|AU  - Chen, Lin
    #|PY  - 2025/11
    #|T2  - Proc. Academic Tools Workshop
    #|SP  - 12
    #|EP  - 20
    #|KW  - RIS
    #|KW  - MoonBit
    #|ER  - 
  let res = @ris.parse_and_validate(sample)
  println("Parsed records: " + res.document.records.length().to_string())
  println("Diagnostics: " + res.diagnostics.length().to_string())
  let dups = @ris.find_duplicates(res.document)
  println("Duplicate groups: " + dups.length().to_string())
  let clean = @ris.deduplicate(res.document)
  println("After deduplicate: " + clean.records.length().to_string())
  println("--- BibTeX ---")
  println(@ris.to_bibtex(clean))
  println("--- CSL-JSON ---")
  println(@ris.to_csl_json(clean))
}
