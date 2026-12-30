///|
async fn write_stdout(text : String) -> Unit {
  @stdio.stdout.write(@utf8.encode(text))
}

///|
async fn write_stderr(text : String) -> Unit {
  @stdio.stderr.write(@utf8.encode(text))
}

///|
fn format_diagnostics(
  diagnostics : Array[@ris.Diagnostic],
  record_count : Int32,
) -> (String, Int32) {
  let sb = StringBuilder()
  let mut error_count = 0
  let mut warning_count = 0
  for diag in diagnostics {
    let sev = match diag.severity {
      @ris.Severity::Error => {
        error_count += 1
        "ERROR"
      }
      @ris.Severity::Warning => {
        warning_count += 1
        "WARN"
      }
    }
    sb.write_string(
      "[\{sev}] \{diag.code} (line \{diag.line}): \{diag.message}\n",
    )
  }
  if error_count == 0 {
    sb.write_string(
      "OK: \{record_count} record(s) validated (0 errors, \{warning_count} warnings)\n",
    )
  } else {
    sb.write_string(
      "FAILED: \{record_count} record(s) validated (\{error_count} errors, \{warning_count} warnings)\n",
    )
  }
  (sb.to_string(), error_count)
}

///|
fn format_stats(doc : @ris.RisDocument) -> String {
  let stats = doc.stats()
  let dups = @ris.find_duplicates(doc)
  let by_type = @ris.summarize_by_type(doc)
  let by_year = @ris.summarize_by_year(doc)
  let top_kw = @ris.summarize_keywords(doc)
  let sb = StringBuilder()
  sb.write_string("=== Bibliography Statistics ===\n")
  sb.write_string("Records:        \{stats.record_count}\n")
  sb.write_string("With DOI:       \{stats.with_doi_count}\n")
  sb.write_string("With Abstract:  \{stats.with_abstract_count}\n")
  sb.write_string("Unique Authors: \{stats.unique_author_count}\n")
  let year_range = match (stats.earliest_year, stats.latest_year) {
    (Some(lo), Some(hi)) => "\{lo}-\{hi}"
    _ => "N/A"
  }
  sb.write_string("Year Range:     \{year_range}\n")
  sb.write_string("Duplicate Grps: \{dups.length()}\n")
  if !by_type.is_empty() {
    sb.write_string("\nBy Type:\n")
    for item in by_type {
      sb.write_string("  \{item.ref_type.to_code()}: \{item.count}\n")
    }
  }
  if !by_year.is_empty() {
    sb.write_string("\nBy Year:\n")
    for item in by_year {
      sb.write_string("  \{item.year}: \{item.count}\n")
    }
  }
  if !top_kw.is_empty() {
    sb.write_string("\nTop Keywords:\n")
    let limit = if top_kw.length() < 10 { top_kw.length() } else { 10 }
    for i in 0..<limit {
      let item = top_kw[i]
      sb.write_string("  \{item.keyword}: \{item.count}\n")
    }
  }
  sb.to_string()
}

///|
fn convert_doc(
  doc : @ris.RisDocument,
  format : String,
) -> Result[String, String] {
  match format.to_lower() {
    "ris" => Ok(@ris.format_ris(doc))
    "bibtex" | "bib" => Ok(@ris.to_bibtex(doc))
    "csl-json" | "csl" | "json" => Ok(@ris.to_csl_json(doc))
    "endnote-xml" | "endnote" | "xml" => Ok(@ris.to_endnote_xml(doc))
    "csv" => Ok(@ris.to_csv(doc))
    "apa" => Ok(@ris.to_markdown_citations(doc, style=@ris.CitationStyle::APA))
    "ieee" =>
      Ok(@ris.to_markdown_citations(doc, style=@ris.CitationStyle::IEEE))
    "gbt7714" | "gb7714" =>
      Ok(@ris.to_markdown_citations(doc, style=@ris.CitationStyle::GBT7714))
    _ =>
      Err(
        "Unsupported output format '\{format}'. Expected one of: ris, bibtex, csl-json, endnote-xml, csv, apa, ieee, gbt7714",
      )
  }
}

///|
fn build_cli() -> @argparse.Command {
  @argparse.Command(
    "ris",
    version="0.5.0",
    about="Pure MoonBit RIS bibliography parser, validator, deduplicator, and multi-format converter",
    arg_required_else_help=true,
    flags=[
      @argparse.FlagArg(
        "check",
        short='c',
        about="Validate RIS records including DOI/ISSN/ISBN checksums (exit 1 on errors)",
      ),
      @argparse.FlagArg(
        "stats",
        short='s',
        about="Print bibliography statistics, type/year breakdowns, and top keywords",
      ),
      @argparse.FlagArg(
        "dedup",
        short='d',
        about="Deduplicate records by DOI or normalized (title, year, first author)",
      ),
      @argparse.FlagArg(
        "sort",
        about="Sort records by publication year descending",
      ),
      @argparse.FlagArg(
        "from-bibtex",
        about="Parse input as BibTeX instead of RIS",
      ),
    ],
    options=[
      @argparse.OptionArg(
        "to",
        short='t',
        default_values=["ris"],
        about="Output format: ris, bibtex, csl-json, endnote-xml, csv, apa, ieee, gbt7714",
      ),
      @argparse.OptionArg(
        "output",
        short='o',
        allow_hyphen_values=true,
        about="Write output to file path (omit or '-' for stdout)",
      ),
    ],
    positionals=[
      @argparse.PositionArg(
        "input",
        num_args=@argparse.ValueRange::single(),
        allow_hyphen_values=true,
        about="Input .ris or .bib file path, or '-' to read from stdin",
      ),
    ],
  )
}

///|
async fn main {
  let cmd = build_cli()
  let raw_args = @env.args()
  let argv = if raw_args.length() > 1 { raw_args[1:] } else { [] }
  let matches = match cmd.parse_outcome(argv~) {
    @argparse.ParseOutcome::Help(text) => {
      write_stdout(text + "\n")
      return
    }
    @argparse.ParseOutcome::Version(text) => {
      write_stdout(text + "\n")
      return
    }
    @argparse.ParseOutcome::Failed(err) => {
      write_stderr(err.to_string() + "\n")
      @env.exit(1)
    }
    @argparse.ParseOutcome::Parsed(m) => m
  }

  let input_path = match matches.values.get("input") {
    Some(vals) if !vals.is_empty() => vals[0]
    _ => {
      write_stderr(
        "Error: missing required input file path (or '-' for stdin)\n",
      )
      @env.exit(1)
    }
  }
  let do_check = matches.flags.get("check").unwrap_or(false)
  let do_stats = matches.flags.get("stats").unwrap_or(false)
  let do_dedup = matches.flags.get("dedup").unwrap_or(false)
  let do_sort = matches.flags.get("sort").unwrap_or(false)
  let from_bibtex = matches.flags.get("from-bibtex").unwrap_or(false)
  let format = match matches.values.get("to") {
    Some(vals) if !vals.is_empty() => vals[0]
    _ => "ris"
  }
  let output_path : String? = match matches.values.get("output") {
    Some(vals) if !vals.is_empty() => Some(vals[0])
    _ => None
  }
  let explicit_to = match matches.sources.get("to") {
    Some(@argparse.ValueSource::Argv) => true
    _ => false
  }

  let input_text = if input_path == "-" {
    let raw_bytes = @stdio.stdin.read_all() catch {
      _ => {
        write_stderr("Error reading stdin\n")
        @env.exit(1)
      }
    }
    @utf8.decode_lossy(raw_bytes, ignore_bom=true)
  } else {
    @fs.read_text(input_path) catch {
      err => {
        write_stderr("Error reading '\{input_path}': \{err}\n")
        @env.exit(1)
      }
    }
  }

  let (parsed_doc, diagnostics) = if from_bibtex {
    let d = @ris.from_bibtex(input_text)
    (d, @ris.validate(d))
  } else {
    let res = @ris.parse_and_validate(input_text)
    (res.document, res.diagnostics)
  }

  let mut doc = parsed_doc
  if do_dedup {
    doc = @ris.deduplicate(doc)
  }
  if do_sort {
    doc = { records: @ris.sort_records(doc.records), }
  }

  let mut had_check_error = false
  if do_check {
    let (report, err_count) = format_diagnostics(
      diagnostics,
      parsed_doc.records.length(),
    )
    if err_count > 0 {
      had_check_error = true
      write_stderr(report)
    } else {
      write_stdout(report)
    }
  }

  if do_stats {
    write_stdout(format_stats(doc))
  }

  if had_check_error {
    @env.exit(1)
  }

  if (do_check || do_stats) && !explicit_to && output_path is None {
    return
  }

  let rendered = match convert_doc(doc, format) {
    Ok(text) => text
    Err(msg) => {
      write_stderr("Error: \{msg}\n")
      @env.exit(1)
    }
  }

  let final_output = if rendered.is_empty() || rendered.has_suffix("\n") {
    rendered
  } else {
    rendered + "\n"
  }

  match output_path {
    Some(path) if path != "-" =>
      @fs.write_text(path, final_output) catch {
        err => {
          write_stderr("Error writing '\{path}': \{err}\n")
          @env.exit(1)
        }
      }
    _ => write_stdout(final_output)
  }
}
