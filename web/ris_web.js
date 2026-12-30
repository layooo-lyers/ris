function _M0TPC16string10StringView(param0, param1, param2) {
  this.str = param0;
  this.start = param1;
  this.end = param2;
}
function $oob() {
  throw new Error("Index out of bounds");
}
class $PanicError extends Error {}
function $panic(message) {
  throw new $PanicError(message);
}
function _M0TPB13StringBuilder(param0) {
  this.val = param0;
}
var _M0FPB12random__seed = () => {
  const cryptoObj = globalThis.crypto;
  if (cryptoObj != null && typeof cryptoObj.getRandomValues === "function") {
    try {
      const array = new Uint32Array(1);
      cryptoObj.getRandomValues(array);
      return array[0] | 0; // Convert to signed 32
    } catch (_) {
      // The host refuses Web Crypto here, e.g. Workers at module load
    }
  }
  return Math.floor(Math.random() * 0x100000000) | 0; // Fallback to Math.random
};
var _M0FPB19int__to__string__js = (x, radix) => {
  return x.toString(radix);
};
function _M0TPB5ArrayGcE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function $make_array_len_and_init(a, b) {
  const arr = new Array(a);
  arr.fill(b);
  return arr;
}
function _M0TPB3MapGsiE(param0, param1, param2, param3, param4, param5, param6) {
  this.entries = param0;
  this.size = param1;
  this.capacity = param2;
  this.capacity_mask = param3;
  this.grow_at = param4;
  this.head = param5;
  this.tail = param6;
}
function _M0TPB3MapGiiE(param0, param1, param2, param3, param4, param5, param6) {
  this.entries = param0;
  this.size = param1;
  this.capacity = param2;
  this.capacity_mask = param3;
  this.grow_at = param4;
  this.head = param5;
  this.tail = param6;
}
function _M0TPB3MapGsRP214layooo_2dlyers3ris9TypeCountE(param0, param1, param2, param3, param4, param5, param6) {
  this.entries = param0;
  this.size = param1;
  this.capacity = param2;
  this.capacity_mask = param3;
  this.grow_at = param4;
  this.head = param5;
  this.tail = param6;
}
function _M0TPB3MapGsbE(param0, param1, param2, param3, param4, param5, param6) {
  this.entries = param0;
  this.size = param1;
  this.capacity = param2;
  this.capacity_mask = param3;
  this.grow_at = param4;
  this.head = param5;
  this.tail = param6;
}
function _M0TPB5EntryGsiE(param0, param1, param2, param3, param4, param5) {
  this.prev = param0;
  this.next = param1;
  this.psl = param2;
  this.hash = param3;
  this.key = param4;
  this.value = param5;
}
function _M0TPB5EntryGiiE(param0, param1, param2, param3, param4, param5) {
  this.prev = param0;
  this.next = param1;
  this.psl = param2;
  this.hash = param3;
  this.key = param4;
  this.value = param5;
}
function _M0TPB5EntryGsRP214layooo_2dlyers3ris9TypeCountE(param0, param1, param2, param3, param4, param5) {
  this.prev = param0;
  this.next = param1;
  this.psl = param2;
  this.hash = param3;
  this.key = param4;
  this.value = param5;
}
function _M0TPB5EntryGsRP214layooo_2dlyers3ris14DuplicateGroupE(param0, param1, param2, param3, param4, param5) {
  this.prev = param0;
  this.next = param1;
  this.psl = param2;
  this.hash = param3;
  this.key = param4;
  this.value = param5;
}
function _M0TPB5EntryGsbE(param0, param1, param2, param3, param4, param5) {
  this.prev = param0;
  this.next = param1;
  this.psl = param2;
  this.hash = param3;
  this.key = param4;
  this.value = param5;
}
function _M0TPB12MutArrayViewGiE(param0, param1, param2) {
  this.buf = param0;
  this.start = param1;
  this.end = param2;
}
function _M0TPB8MutLocalGiE(param0) {
  this.val = param0;
}
function _M0TPB5ArrayGRP214layooo_2dlyers3ris10DiagnosticE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TP214layooo_2dlyers3ris10Diagnostic(param0, param1, param2, param3) {
  this.severity = param0;
  this.code = param1;
  this.line = param2;
  this.message = param3;
}
function _M0TPB9ArrayViewGUsRP214layooo_2dlyers3ris14DuplicateGroupEE(param0, param1, param2) {
  this.buf = param0;
  this.start = param1;
  this.end = param2;
}
function _M0TPB5ArrayGsE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TP214layooo_2dlyers3ris14DuplicateGroup(param0, param1, param2, param3) {
  this.reason = param0;
  this.key = param1;
  this.indices = param2;
  this.lines = param3;
}
function _M0TPB5ArrayGiE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TPB5ArrayGRP214layooo_2dlyers3ris14DuplicateGroupE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TPB9ArrayViewGUsbEE(param0, param1, param2) {
  this.buf = param0;
  this.start = param1;
  this.end = param2;
}
function _M0TPB5ArrayGRP214layooo_2dlyers3ris9RisRecordE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TP214layooo_2dlyers3ris11RisDocument(param0) {
  this.records = param0;
}
function _M0TPB9ArrayViewGUsRP214layooo_2dlyers3ris9TypeCountEE(param0, param1, param2) {
  this.buf = param0;
  this.start = param1;
  this.end = param2;
}
function _M0TP214layooo_2dlyers3ris9TypeCount(param0, param1) {
  this.ref_type = param0;
  this.count = param1;
}
function _M0TPB5ArrayGRP214layooo_2dlyers3ris9TypeCountE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TPB9ArrayViewGUiiEE(param0, param1, param2) {
  this.buf = param0;
  this.start = param1;
  this.end = param2;
}
function _M0TPB5ArrayGRP214layooo_2dlyers3ris9YearCountE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TP214layooo_2dlyers3ris9YearCount(param0, param1) {
  this.year = param0;
  this.count = param1;
}
function _M0TPB9ArrayViewGUsiEE(param0, param1, param2) {
  this.buf = param0;
  this.start = param1;
  this.end = param2;
}
function _M0TPB5ArrayGRP214layooo_2dlyers3ris12KeywordCountE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TP214layooo_2dlyers3ris12KeywordCount(param0, param1) {
  this.keyword = param0;
  this.count = param1;
}
function _M0DTP214layooo_2dlyers3ris7RefType4JOUR() {}
_M0DTP214layooo_2dlyers3ris7RefType4JOUR.prototype.$tag = 0;
var _M0DTP214layooo_2dlyers3ris7RefType4JOUR__ = new _M0DTP214layooo_2dlyers3ris7RefType4JOUR();
function _M0DTP214layooo_2dlyers3ris7RefType4CONF() {}
_M0DTP214layooo_2dlyers3ris7RefType4CONF.prototype.$tag = 1;
var _M0DTP214layooo_2dlyers3ris7RefType4CONF__ = new _M0DTP214layooo_2dlyers3ris7RefType4CONF();
function _M0DTP214layooo_2dlyers3ris7RefType6CPAPER() {}
_M0DTP214layooo_2dlyers3ris7RefType6CPAPER.prototype.$tag = 2;
var _M0DTP214layooo_2dlyers3ris7RefType6CPAPER__ = new _M0DTP214layooo_2dlyers3ris7RefType6CPAPER();
function _M0DTP214layooo_2dlyers3ris7RefType4BOOK() {}
_M0DTP214layooo_2dlyers3ris7RefType4BOOK.prototype.$tag = 3;
var _M0DTP214layooo_2dlyers3ris7RefType4BOOK__ = new _M0DTP214layooo_2dlyers3ris7RefType4BOOK();
function _M0DTP214layooo_2dlyers3ris7RefType4CHAP() {}
_M0DTP214layooo_2dlyers3ris7RefType4CHAP.prototype.$tag = 4;
var _M0DTP214layooo_2dlyers3ris7RefType4CHAP__ = new _M0DTP214layooo_2dlyers3ris7RefType4CHAP();
function _M0DTP214layooo_2dlyers3ris7RefType4THES() {}
_M0DTP214layooo_2dlyers3ris7RefType4THES.prototype.$tag = 5;
var _M0DTP214layooo_2dlyers3ris7RefType4THES__ = new _M0DTP214layooo_2dlyers3ris7RefType4THES();
function _M0DTP214layooo_2dlyers3ris7RefType4RPRT() {}
_M0DTP214layooo_2dlyers3ris7RefType4RPRT.prototype.$tag = 6;
var _M0DTP214layooo_2dlyers3ris7RefType4RPRT__ = new _M0DTP214layooo_2dlyers3ris7RefType4RPRT();
function _M0DTP214layooo_2dlyers3ris7RefType4ELEC() {}
_M0DTP214layooo_2dlyers3ris7RefType4ELEC.prototype.$tag = 7;
var _M0DTP214layooo_2dlyers3ris7RefType4ELEC__ = new _M0DTP214layooo_2dlyers3ris7RefType4ELEC();
function _M0DTP214layooo_2dlyers3ris7RefType8PREPRINT() {}
_M0DTP214layooo_2dlyers3ris7RefType8PREPRINT.prototype.$tag = 8;
var _M0DTP214layooo_2dlyers3ris7RefType8PREPRINT__ = new _M0DTP214layooo_2dlyers3ris7RefType8PREPRINT();
function _M0DTP214layooo_2dlyers3ris7RefType3PAT() {}
_M0DTP214layooo_2dlyers3ris7RefType3PAT.prototype.$tag = 9;
var _M0DTP214layooo_2dlyers3ris7RefType3PAT__ = new _M0DTP214layooo_2dlyers3ris7RefType3PAT();
function _M0DTP214layooo_2dlyers3ris7RefType3STD() {}
_M0DTP214layooo_2dlyers3ris7RefType3STD.prototype.$tag = 10;
var _M0DTP214layooo_2dlyers3ris7RefType3STD__ = new _M0DTP214layooo_2dlyers3ris7RefType3STD();
function _M0DTP214layooo_2dlyers3ris7RefType3GEN() {}
_M0DTP214layooo_2dlyers3ris7RefType3GEN.prototype.$tag = 11;
var _M0DTP214layooo_2dlyers3ris7RefType3GEN__ = new _M0DTP214layooo_2dlyers3ris7RefType3GEN();
function _M0DTP214layooo_2dlyers3ris7RefType7Unknown(param0) {
  this._0 = param0;
}
_M0DTP214layooo_2dlyers3ris7RefType7Unknown.prototype.$tag = 12;
function _M0TP214layooo_2dlyers3ris7RisDate(param0, param1, param2, param3) {
  this.year = param0;
  this.month = param1;
  this.day = param2;
  this.raw = param3;
}
function _M0TP214layooo_2dlyers3ris9RisRecord(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17, param18, param19, param20, param21) {
  this.ref_type = param0;
  this.title = param1;
  this.secondary_title = param2;
  this.authors = param3;
  this.editors = param4;
  this.date = param5;
  this.journal = param6;
  this.volume = param7;
  this.issue = param8;
  this.start_page = param9;
  this.end_page = param10;
  this.doi = param11;
  this.issn_isbn = param12;
  this.keywords = param13;
  this.abstract_text = param14;
  this.urls = param15;
  this.publisher = param16;
  this.place = param17;
  this.language = param18;
  this.notes = param19;
  this.extra_tags = param20;
  this.start_line = param21;
}
function _M0TP214layooo_2dlyers3ris10RecBuilder(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17, param18, param19, param20, param21, param22) {
  this.ref_type = param0;
  this.title = param1;
  this.secondary_title = param2;
  this.authors = param3;
  this.editors = param4;
  this.date = param5;
  this.journal = param6;
  this.volume = param7;
  this.issue = param8;
  this.start_page = param9;
  this.end_page = param10;
  this.doi = param11;
  this.issn_isbn = param12;
  this.keywords = param13;
  this.abstract_text = param14;
  this.urls = param15;
  this.publisher = param16;
  this.place = param17;
  this.language = param18;
  this.notes = param19;
  this.extra_tags = param20;
  this.start_line = param21;
  this.last_tag = param22;
}
function _M0TPB5ArrayGRP214layooo_2dlyers3ris8ExtraTagE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TP214layooo_2dlyers3ris8ExtraTag(param0, param1, param2) {
  this.tag = param0;
  this.value = param1;
  this.line = param2;
}
function _M0TP214layooo_2dlyers3ris11ParseResult(param0, param1) {
  this.document = param0;
  this.diagnostics = param1;
}
function _M0TP214layooo_2dlyers3ris17BibliographyStats(param0, param1, param2, param3, param4, param5) {
  this.record_count = param0;
  this.with_doi_count = param1;
  this.with_abstract_count = param2;
  this.unique_author_count = param3;
  this.earliest_year = param4;
  this.latest_year = param5;
}
var _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger = { method_0: _M0IPB13StringBuilderPB6Logger13write__string, method_1: _M0IP016_24default__implPB6Logger16write__substringGRPB13StringBuilderE, method_2: _M0IPB13StringBuilderPB6Logger11write__view, method_3: _M0IPB13StringBuilderPB6Logger11write__char, method_4: _M0IP016_24default__implPB6Logger28write__string__interpolationGRPB13StringBuilderE, method_5: _M0IP016_24default__implPB6Logger5writeGRPB13StringBuilderE };
var _M0MPC16string6String4trimN6recordS718 = new _M0TPC16string10StringView("\t\n\r ", 0, 4);
var _M0MPC16string10StringView4trimN6recordS696 = new _M0TPC16string10StringView("\t\n\r ", 0, 4);
var _M0FP214layooo_2dlyers3ris14normalize__doiN6recordS1338 = new _M0TPC16string10StringView("https://doi.org/", 0, 16);
var _M0FP214layooo_2dlyers3ris14normalize__doiN6recordS1339 = new _M0TPC16string10StringView("http://doi.org/", 0, 15);
var _M0FP214layooo_2dlyers3ris14normalize__doiN6recordS1340 = new _M0TPC16string10StringView("https://dx.doi.org/", 0, 19);
var _M0FP214layooo_2dlyers3ris14normalize__doiN6recordS1341 = new _M0TPC16string10StringView("http://dx.doi.org/", 0, 18);
var _M0FP214layooo_2dlyers3ris14normalize__doiN6recordS1342 = new _M0TPC16string10StringView("doi:", 0, 4);
var _M0FPB4seed = _M0FPB12random__seed();
var _M0FP214layooo_2dlyers3ris14is__valid__doiN6recordS1361 = new _M0TPC16string10StringView("10.", 0, 3);
var _M0MPC16string10StringView9trim__endN6recordS711 = new _M0TPC16string10StringView("\t\n\r ", 0, 4);
var _M0FP214layooo_2dlyers3ris12split__linesN6recordS1636 = new _M0TPC16string10StringView("﻿", 0, 1);
function _M0MPC16string10StringView12unsafe__view(self, start, end) {
  return new _M0TPC16string10StringView(self.str, self.start + start | 0, self.start + end | 0);
}
function _M0FPB13consume4__acc(acc, input) {
  const _p = (acc >>> 0) + ((Math.imul(input, -1028477379) | 0) >>> 0) | 0;
  return Math.imul(_p << 17 | (_p >>> 15 | 0), 668265263) | 0;
}
function _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGcEE(dst, dst_offset, src, src_offset, len) {
  if (dst === src && dst_offset < src_offset) {
    let _tmp = 0;
    while (true) {
      const i = _tmp;
      if (i < len) {
        const _tmp$2 = dst_offset + i | 0;
        const _tmp$3 = src_offset + i | 0;
        if (_tmp$2 >>> 0 < dst.length) {
          dst[_tmp$2] = _tmp$3 >>> 0 < src.length ? src[_tmp$3] : $oob();
        } else {
          $oob();
        }
        _tmp = i + 1 | 0;
        continue;
      } else {
        return;
      }
    }
  } else {
    let _tmp = len - 1 | 0;
    let _tmp$2 = len > 0;
    while (true) {
      const i = _tmp;
      const _more = _tmp$2;
      if (_more) {
        const _tmp$3 = dst_offset + i | 0;
        const _tmp$4 = src_offset + i | 0;
        if (_tmp$3 >>> 0 < dst.length) {
          dst[_tmp$3] = _tmp$4 >>> 0 < src.length ? src[_tmp$4] : $oob();
        } else {
          $oob();
        }
        _tmp = i - 1 | 0;
        _tmp$2 = i > 0;
        continue;
      } else {
        return;
      }
    }
  }
}
function _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGRP214layooo_2dlyers3ris9TypeCountEE(dst, dst_offset, src, src_offset, len) {
  if (dst === src && dst_offset < src_offset) {
    let _tmp = 0;
    while (true) {
      const i = _tmp;
      if (i < len) {
        const _tmp$2 = dst_offset + i | 0;
        const _tmp$3 = src_offset + i | 0;
        if (_tmp$2 >>> 0 < dst.length) {
          dst[_tmp$2] = _tmp$3 >>> 0 < src.length ? src[_tmp$3] : $oob();
        } else {
          $oob();
        }
        _tmp = i + 1 | 0;
        continue;
      } else {
        return;
      }
    }
  } else {
    let _tmp = len - 1 | 0;
    let _tmp$2 = len > 0;
    while (true) {
      const i = _tmp;
      const _more = _tmp$2;
      if (_more) {
        const _tmp$3 = dst_offset + i | 0;
        const _tmp$4 = src_offset + i | 0;
        if (_tmp$3 >>> 0 < dst.length) {
          dst[_tmp$3] = _tmp$4 >>> 0 < src.length ? src[_tmp$4] : $oob();
        } else {
          $oob();
        }
        _tmp = i - 1 | 0;
        _tmp$2 = i > 0;
        continue;
      } else {
        return;
      }
    }
  }
}
function _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGiEE(dst, dst_offset, src, src_offset, len) {
  if (dst === src && dst_offset < src_offset) {
    let _tmp = 0;
    while (true) {
      const i = _tmp;
      if (i < len) {
        const _tmp$2 = dst_offset + i | 0;
        const _tmp$3 = src_offset + i | 0;
        if (_tmp$2 >>> 0 < dst.length) {
          dst[_tmp$2] = _tmp$3 >>> 0 < src.length ? src[_tmp$3] : $oob();
        } else {
          $oob();
        }
        _tmp = i + 1 | 0;
        continue;
      } else {
        return;
      }
    }
  } else {
    let _tmp = len - 1 | 0;
    let _tmp$2 = len > 0;
    while (true) {
      const i = _tmp;
      const _more = _tmp$2;
      if (_more) {
        const _tmp$3 = dst_offset + i | 0;
        const _tmp$4 = src_offset + i | 0;
        if (_tmp$3 >>> 0 < dst.length) {
          dst[_tmp$3] = _tmp$4 >>> 0 < src.length ? src[_tmp$4] : $oob();
        } else {
          $oob();
        }
        _tmp = i - 1 | 0;
        _tmp$2 = i > 0;
        continue;
      } else {
        return;
      }
    }
  }
}
function _M0MPB18UninitializedArray12unsafe__blitGRP214layooo_2dlyers3ris10DiagnosticE(dst, dst_offset, src, src_offset, len) {
  _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGRP214layooo_2dlyers3ris9TypeCountEE(dst, dst_offset, src, src_offset, len);
}
function _M0MPB18UninitializedArray12unsafe__blitGcE(dst, dst_offset, src, src_offset, len) {
  _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGcEE(dst, dst_offset, src, src_offset, len);
}
function _M0MPB18UninitializedArray12unsafe__blitGiE(dst, dst_offset, src, src_offset, len) {
  _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGiEE(dst, dst_offset, src, src_offset, len);
}
function _M0MPB18UninitializedArray23unsafe__make__and__blitGRP214layooo_2dlyers3ris10DiagnosticE(src, allocate_len, src_offset, dst_offset, blit_len) {
  const dst = new Array(allocate_len);
  _M0MPB18UninitializedArray12unsafe__blitGRP214layooo_2dlyers3ris10DiagnosticE(dst, dst_offset, src, src_offset, blit_len);
  return dst;
}
function _M0MPB18UninitializedArray23unsafe__make__and__blitGcE(src, allocate_len, src_offset, dst_offset, blit_len) {
  const dst = new Array(allocate_len);
  _M0MPB18UninitializedArray12unsafe__blitGcE(dst, dst_offset, src, src_offset, blit_len);
  return dst;
}
function _M0MPB18UninitializedArray23unsafe__make__and__blitGiE(src, allocate_len, src_offset, dst_offset, blit_len) {
  const dst = new Array(allocate_len);
  _M0MPB18UninitializedArray12unsafe__blitGiE(dst, dst_offset, src, src_offset, blit_len);
  return dst;
}
function _M0MPB13StringBuilder13write__objectGiE(self, obj) {
  _M0IP016_24default__implPB4Show6outputGiE(obj, { self: self, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger });
}
function _M0MPB13StringBuilder13write__objectGsE(self, obj) {
  _M0IP016_24default__implPB4Show6outputGsE(obj, { self: self, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger });
}
function _M0MPB18UninitializedArray23make__and__blit_2einnerGRP214layooo_2dlyers3ris10DiagnosticE(src, allocate_len, len, src_offset, dst_offset) {
  let _tmp;
  if (allocate_len >= 0) {
    let _tmp$2;
    if (len >= 0) {
      let _tmp$3;
      const _p = src.length;
      if (src_offset >= 0 && src_offset <= (_p - len | 0)) {
        _tmp$3 = dst_offset >= 0 && dst_offset <= (allocate_len - len | 0);
      } else {
        _tmp$3 = false;
      }
      _tmp$2 = _tmp$3;
    } else {
      _tmp$2 = false;
    }
    _tmp = _tmp$2;
  } else {
    _tmp = false;
  }
  if (_tmp) {
    return _M0MPB18UninitializedArray23unsafe__make__and__blitGRP214layooo_2dlyers3ris10DiagnosticE(src, allocate_len, src_offset, dst_offset, len);
  } else {
    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _p = "bounds check failed: allocate_len = ";
    _string_builder.val = `${_string_builder.val}${_p}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, allocate_len);
    const _p$2 = ", src_offset = ";
    _string_builder.val = `${_string_builder.val}${_p$2}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, src_offset);
    const _p$3 = ", dst_offset = ";
    _string_builder.val = `${_string_builder.val}${_p$3}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, dst_offset);
    const _p$4 = ", len = ";
    _string_builder.val = `${_string_builder.val}${_p$4}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, len);
    const _p$5 = ", src.length = ";
    _string_builder.val = `${_string_builder.val}${_p$5}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, src.length);
    return $panic(_string_builder.val);
  }
}
function _M0MPB18UninitializedArray23make__and__blit_2einnerGcE(src, allocate_len, len, src_offset, dst_offset) {
  let _tmp;
  if (allocate_len >= 0) {
    let _tmp$2;
    if (len >= 0) {
      let _tmp$3;
      const _p = src.length;
      if (src_offset >= 0 && src_offset <= (_p - len | 0)) {
        _tmp$3 = dst_offset >= 0 && dst_offset <= (allocate_len - len | 0);
      } else {
        _tmp$3 = false;
      }
      _tmp$2 = _tmp$3;
    } else {
      _tmp$2 = false;
    }
    _tmp = _tmp$2;
  } else {
    _tmp = false;
  }
  if (_tmp) {
    return _M0MPB18UninitializedArray23unsafe__make__and__blitGcE(src, allocate_len, src_offset, dst_offset, len);
  } else {
    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _p = "bounds check failed: allocate_len = ";
    _string_builder.val = `${_string_builder.val}${_p}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, allocate_len);
    const _p$2 = ", src_offset = ";
    _string_builder.val = `${_string_builder.val}${_p$2}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, src_offset);
    const _p$3 = ", dst_offset = ";
    _string_builder.val = `${_string_builder.val}${_p$3}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, dst_offset);
    const _p$4 = ", len = ";
    _string_builder.val = `${_string_builder.val}${_p$4}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, len);
    const _p$5 = ", src.length = ";
    _string_builder.val = `${_string_builder.val}${_p$5}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, src.length);
    return $panic(_string_builder.val);
  }
}
function _M0MPB18UninitializedArray23make__and__blit_2einnerGiE(src, allocate_len, len, src_offset, dst_offset) {
  let _tmp;
  if (allocate_len >= 0) {
    let _tmp$2;
    if (len >= 0) {
      let _tmp$3;
      const _p = src.length;
      if (src_offset >= 0 && src_offset <= (_p - len | 0)) {
        _tmp$3 = dst_offset >= 0 && dst_offset <= (allocate_len - len | 0);
      } else {
        _tmp$3 = false;
      }
      _tmp$2 = _tmp$3;
    } else {
      _tmp$2 = false;
    }
    _tmp = _tmp$2;
  } else {
    _tmp = false;
  }
  if (_tmp) {
    return _M0MPB18UninitializedArray23unsafe__make__and__blitGiE(src, allocate_len, src_offset, dst_offset, len);
  } else {
    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _p = "bounds check failed: allocate_len = ";
    _string_builder.val = `${_string_builder.val}${_p}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, allocate_len);
    const _p$2 = ", src_offset = ";
    _string_builder.val = `${_string_builder.val}${_p$2}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, src_offset);
    const _p$3 = ", dst_offset = ";
    _string_builder.val = `${_string_builder.val}${_p$3}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, dst_offset);
    const _p$4 = ", len = ";
    _string_builder.val = `${_string_builder.val}${_p$4}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, len);
    const _p$5 = ", src.length = ";
    _string_builder.val = `${_string_builder.val}${_p$5}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, src.length);
    return $panic(_string_builder.val);
  }
}
function _M0MPB13StringBuilder21StringBuilder_2einner(capacity) {
  return capacity >= 0 ? new _M0TPB13StringBuilder("") : $panic("capacity must be non-negative");
}
function _M0IPB13StringBuilderPB6Logger11write__char(self, ch) {
  self.val = `${self.val}${String.fromCodePoint(ch)}`;
}
function _M0IPB13StringBuilderPB6Logger13write__string(self, str) {
  self.val = `${self.val}${str}`;
}
function _M0FPB32code__point__of__surrogate__pair(leading, trailing) {
  return (((Math.imul(leading - 55296 | 0, 1024) | 0) + trailing | 0) - 56320 | 0) + 65536 | 0;
}
function _M0MPC16string6String16unsafe__char__at(self, index) {
  const c1 = self.charCodeAt(index);
  if (c1 >= 55296 && c1 <= 56319) {
    const c2 = self.charCodeAt(index + 1 | 0);
    return _M0FPB32code__point__of__surrogate__pair(c1, c2);
  } else {
    return c1;
  }
}
function _M0MPC16string6String26unsafe__clamp__end__offset(self, base, lo, end_bound, end) {
  const rel_lo = lo - base | 0;
  const len = end_bound - base | 0;
  if (end <= rel_lo) {
    return lo;
  } else {
    if (end >= len) {
      return end_bound;
    } else {
      const pos = base + end | 0;
      let _tmp;
      const _p = self.charCodeAt(pos);
      if (_p >= 56320 && _p <= 57343) {
        const _p$2 = self.charCodeAt(pos - 1 | 0);
        _tmp = _p$2 >= 55296 && _p$2 <= 56319;
      } else {
        _tmp = false;
      }
      if (_tmp) {
        return pos - 1 | 0;
      } else {
        return pos;
      }
    }
  }
}
function _M0MPC16string6String28unsafe__clamp__start__offset(self, base, end_bound, start) {
  const len = end_bound - base | 0;
  if (start <= 0) {
    return base;
  } else {
    if (start >= len) {
      return end_bound;
    } else {
      const pos = base + start | 0;
      let _tmp;
      const _p = self.charCodeAt(pos);
      if (_p >= 56320 && _p <= 57343) {
        const _p$2 = self.charCodeAt(pos - 1 | 0);
        _tmp = _p$2 >= 55296 && _p$2 <= 56319;
      } else {
        _tmp = false;
      }
      if (_tmp) {
        return pos + 1 | 0;
      } else {
        return pos;
      }
    }
  }
}
function _M0FPB14avalanche__acc(acc) {
  let acc$2 = acc;
  acc$2 = acc$2 ^ (acc$2 >>> 15 | 0);
  acc$2 = Math.imul(acc$2, -2048144777) | 0;
  acc$2 = acc$2 ^ (acc$2 >>> 13 | 0);
  acc$2 = Math.imul(acc$2, -1028477379) | 0;
  acc$2 = acc$2 ^ (acc$2 >>> 16 | 0);
  return acc$2;
}
function _M0FPB13finalize__acc(acc) {
  return _M0FPB14avalanche__acc(acc);
}
function _M0IP016_24default__implPB6Logger28write__string__interpolationGRPB13StringBuilderE(self, show) {
  show.method_table.method_0(show.self, { self: self, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger });
}
function _M0IP016_24default__implPB6Logger5writeGRPB13StringBuilderE(self, show) {
  show.method_table.method_0(show.self, { self: self, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger });
}
function _M0IP016_24default__implPB6Logger16write__substringGRPB13StringBuilderE(self, value, start, len) {
  const _bind = start + len | 0;
  const _bind$2 = value.length;
  const _bind$3 = _M0MPC16string6String28unsafe__clamp__start__offset(value, 0, _bind$2, start);
  const _bind$4 = _M0MPC16string6String26unsafe__clamp__end__offset(value, 0, _bind$3, _bind$2, _bind);
  _M0IPB13StringBuilderPB6Logger11write__view(self, new _M0TPC16string10StringView(value, _bind$3, _bind$4));
}
function _M0IP016_24default__implPB4Show6outputGiE(self, logger) {
  logger.method_table.method_0(logger.self, _M0IPC13int3IntPB4Show10to__string(self));
}
function _M0IP016_24default__implPB4Show6outputGsE(self, logger) {
  logger.method_table.method_0(logger.self, self);
}
function _M0MPC13int3Int18to__string_2einner(self, radix) {
  return _M0FPB19int__to__string__js(self, radix);
}
function _M0MPC16string10StringView9to__owned(self) {
  return self.str.substring(self.start, self.end);
}
function _M0MPC16string6String20unsafe__range__equal(self, start, other, other_start, len) {
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < len) {
      if (self.charCodeAt(start + i | 0) === other.charCodeAt(other_start + i | 0)) {
      } else {
        return false;
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return true;
}
function _M0MPC16string6String31offset__of__nth__char__backward(self, n, start_offset, end_offset) {
  let _tmp = end_offset;
  let _tmp$2 = 0;
  while (true) {
    const utf16_offset = _tmp;
    const char_count = _tmp$2;
    if ((utf16_offset - 1 | 0) >= start_offset && char_count < n) {
      const c = self.charCodeAt(utf16_offset - 1 | 0);
      if (c >= 56320 && c <= 57343) {
        _tmp = utf16_offset - 2 | 0;
        _tmp$2 = char_count + 1 | 0;
        continue;
      } else {
        _tmp = utf16_offset - 1 | 0;
        _tmp$2 = char_count + 1 | 0;
        continue;
      }
    } else {
      return char_count < n || utf16_offset < start_offset ? undefined : utf16_offset;
    }
  }
}
function _M0MPC16string6String30offset__of__nth__char__forward(self, n, start_offset, end_offset) {
  if (start_offset >= 0 && start_offset <= end_offset) {
    let _tmp = start_offset;
    let _tmp$2 = 0;
    while (true) {
      const utf16_offset = _tmp;
      const char_count = _tmp$2;
      if (utf16_offset < end_offset && char_count < n) {
        const c = self.charCodeAt(utf16_offset);
        if (c >= 55296 && c <= 56319) {
          _tmp = utf16_offset + 2 | 0;
          _tmp$2 = char_count + 1 | 0;
          continue;
        } else {
          _tmp = utf16_offset + 1 | 0;
          _tmp$2 = char_count + 1 | 0;
          continue;
        }
      } else {
        return char_count < n || utf16_offset >= end_offset ? undefined : utf16_offset;
      }
    }
  } else {
    return $panic("Invalid start index");
  }
}
function _M0MPC16string6String29offset__of__nth__char_2einner(self, i, start, end) {
  let end$2;
  if (end === undefined) {
    end$2 = self.length;
  } else {
    const _Some = end;
    end$2 = _Some;
  }
  return i >= 0 ? _M0MPC16string6String30offset__of__nth__char__forward(self, i, start, end$2) : i < (start - end$2 | 0) ? undefined : _M0MPC16string6String31offset__of__nth__char__backward(self, -i | 0, start, end$2);
}
function _M0IPB13StringBuilderPB6Logger11write__view(self, str) {
  self.val = `${self.val}${_M0MPC16string10StringView9to__owned(str)}`;
}
function _M0MPC16string6String8find__by(self, pred) {
  const _p = new _M0TPC16string10StringView(self, 0, self.length);
  const _p$2 = _p.str;
  const _p$3 = _p.start;
  const _p$4 = _p.end;
  let _tmp = _p$3;
  let _tmp$2 = 0;
  while (true) {
    const _p$5 = _tmp;
    const _p$6 = _tmp$2;
    if (_p$5 < _p$4) {
      let _p$7;
      let _p$8;
      _L: {
        const _p$9 = _p$2.charCodeAt(_p$5);
        if (_p$9 >= 55296 && _p$9 <= 56319 && (_p$5 + 1 | 0) < _p$4) {
          const _p$10 = _p$2.charCodeAt(_p$5 + 1 | 0);
          if (_p$10 >= 56320 && _p$10 <= 57343) {
            const _tmp$3 = _p$5 + 2 | 0;
            const _p$11 = (((Math.imul(_p$9 - 55296 | 0, 1024) | 0) + _p$10 | 0) - 56320 | 0) + 65536 | 0;
            _p$7 = _tmp$3;
            _p$8 = _p$11;
            break _L;
          } else {
            const _tmp$3 = _p$5 + 1 | 0;
            const _p$11 = _p$9;
            _p$7 = _tmp$3;
            _p$8 = _p$11;
            break _L;
          }
        } else {
          const _tmp$3 = _p$5 + 1 | 0;
          const _p$10 = _p$9;
          _p$7 = _tmp$3;
          _p$8 = _p$10;
          break _L;
        }
      }
      if (pred(_p$8)) {
        return _p$6;
      }
      _tmp = _p$7;
      const _p$9 = _p$8;
      _tmp$2 = _p$6 + (_p$9 <= 65535 ? 1 : 2) | 0;
      continue;
    } else {
      return undefined;
    }
  }
}
function _M0MPC16string10StringView11has__prefix(self, str) {
  const str_len = str.end - str.start | 0;
  return str_len <= (self.end - self.start | 0) ? (str_len === 0 || self.str.charCodeAt(self.start) === str.str.charCodeAt(str.start) ? _M0MPC16string6String20unsafe__range__equal(self.str, self.start, str.str, str.start, str_len) : false) : false;
}
function _M0MPC16string6String11has__prefix(self, str) {
  return _M0MPC16string10StringView11has__prefix(new _M0TPC16string10StringView(self, 0, self.length), str);
}
function _M0MPC15array5Array13Array_2einnerGcE(capacity) {
  return capacity >= 0 ? (capacity === 0 ? new _M0TPB5ArrayGcE([], 0) : new _M0TPB5ArrayGcE(new Array(capacity), 0)) : $panic("capacity must be non-negative");
}
function _M0FPB23array__growth__capacity(current, len, required) {
  if (required < len) {
    $panic("Array capacity overflow");
  }
  const start = current === 0 ? 8 : current;
  let _tmp = start;
  while (true) {
    const space = _tmp;
    if (space < required) {
      const next = Math.imul(space, 2) | 0;
      if (next <= space) {
        return required;
      }
      _tmp = next;
      continue;
    } else {
      return space;
    }
  }
}
function _M0MPC15array5Array8capacityGRP214layooo_2dlyers3ris10DiagnosticE(self) {
  return self.buf.length;
}
function _M0MPC15array5Array8capacityGcE(self) {
  return self.buf.length;
}
function _M0MPC15array5Array8capacityGiE(self) {
  return self.buf.length;
}
function _M0MPC15array5Array14resize__bufferGRP214layooo_2dlyers3ris10DiagnosticE(self, new_capacity) {
  const old_buf = self.buf;
  self.buf = [];
  const len = self.len;
  const copy_len = len < new_capacity ? len : new_capacity;
  const new_buf = _M0MPB18UninitializedArray23make__and__blit_2einnerGRP214layooo_2dlyers3ris10DiagnosticE(old_buf, new_capacity, copy_len, 0, 0);
  self.buf = new_buf;
}
function _M0MPC15array5Array14resize__bufferGcE(self, new_capacity) {
  const old_buf = self.buf;
  self.buf = [];
  const len = self.len;
  const copy_len = len < new_capacity ? len : new_capacity;
  const new_buf = _M0MPB18UninitializedArray23make__and__blit_2einnerGcE(old_buf, new_capacity, copy_len, 0, 0);
  self.buf = new_buf;
}
function _M0MPC15array5Array14resize__bufferGiE(self, new_capacity) {
  const old_buf = self.buf;
  self.buf = [];
  const len = self.len;
  const copy_len = len < new_capacity ? len : new_capacity;
  const new_buf = _M0MPB18UninitializedArray23make__and__blit_2einnerGiE(old_buf, new_capacity, copy_len, 0, 0);
  self.buf = new_buf;
}
function _M0MPC15array5Array7reallocGRP214layooo_2dlyers3ris10DiagnosticE(self, required) {
  const old_cap = _M0MPC15array5Array8capacityGRP214layooo_2dlyers3ris10DiagnosticE(self);
  const new_cap = _M0FPB23array__growth__capacity(old_cap, self.len, required);
  _M0MPC15array5Array14resize__bufferGRP214layooo_2dlyers3ris10DiagnosticE(self, new_cap);
}
function _M0MPC15array5Array7reallocGcE(self, required) {
  const old_cap = _M0MPC15array5Array8capacityGcE(self);
  const new_cap = _M0FPB23array__growth__capacity(old_cap, self.len, required);
  _M0MPC15array5Array14resize__bufferGcE(self, new_cap);
}
function _M0MPC15array5Array7reallocGiE(self, required) {
  const old_cap = _M0MPC15array5Array8capacityGiE(self);
  const new_cap = _M0FPB23array__growth__capacity(old_cap, self.len, required);
  _M0MPC15array5Array14resize__bufferGiE(self, new_cap);
}
function _M0MPC15array5Array4pushGRP214layooo_2dlyers3ris10DiagnosticE(self, value) {
  if (self.len === self.buf.length) {
    _M0MPC15array5Array7reallocGRP214layooo_2dlyers3ris10DiagnosticE(self, self.len + 1 | 0);
  }
  const length = self.len;
  self.buf[length] = value;
  self.len = length + 1 | 0;
}
function _M0MPC15array5Array4pushGcE(self, value) {
  if (self.len === self.buf.length) {
    _M0MPC15array5Array7reallocGcE(self, self.len + 1 | 0);
  }
  const length = self.len;
  self.buf[length] = value;
  self.len = length + 1 | 0;
}
function _M0MPC15array5Array4pushGiE(self, value) {
  if (self.len === self.buf.length) {
    _M0MPC15array5Array7reallocGiE(self, self.len + 1 | 0);
  }
  const length = self.len;
  self.buf[length] = value;
  self.len = length + 1 | 0;
}
function _M0FPB36string__contains__code__unit__scalar(str, start, end, code) {
  let _tmp = start;
  while (true) {
    const i = _tmp;
    if (i < end) {
      if (str.charCodeAt(i) === code) {
        return true;
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return false;
}
function _M0FPB28string__contains__code__unit(str, start, end, code) {
  return _M0FPB36string__contains__code__unit__scalar(str, start, end, code);
}
function _M0MPC16string10StringView20contains__code__unit(self, code) {
  return _M0FPB28string__contains__code__unit(self.str, self.start, self.end, code);
}
function _M0FPB23build__ascii__char__set(chars) {
  let bits0 = 0;
  let bits1 = 0;
  let bits2 = 0;
  let bits3 = 0;
  const _bind = chars.str;
  const _bind$2 = chars.start;
  const _bind$3 = chars.end;
  let _tmp = _bind$2;
  while (true) {
    const _string_index = _tmp;
    if (_string_index < _bind$3) {
      let _decoded_next_string_index;
      let _decoded_char;
      _L: {
        const _bind$4 = _bind.charCodeAt(_string_index);
        if (_bind$4 >= 55296 && _bind$4 <= 56319 && (_string_index + 1 | 0) < _bind$3) {
          const _bind$5 = _bind.charCodeAt(_string_index + 1 | 0);
          if (_bind$5 >= 56320 && _bind$5 <= 57343) {
            const _tmp$2 = _string_index + 2 | 0;
            const _p = (((Math.imul(_bind$4 - 55296 | 0, 1024) | 0) + _bind$5 | 0) - 56320 | 0) + 65536 | 0;
            _decoded_next_string_index = _tmp$2;
            _decoded_char = _p;
            break _L;
          } else {
            const _tmp$2 = _string_index + 1 | 0;
            const _p = _bind$4;
            _decoded_next_string_index = _tmp$2;
            _decoded_char = _p;
            break _L;
          }
        } else {
          const _tmp$2 = _string_index + 1 | 0;
          const _p = _bind$4;
          _decoded_next_string_index = _tmp$2;
          _decoded_char = _p;
          break _L;
        }
      }
      const code = _decoded_char;
      if (code >>> 0 < 128 >>> 0) {
        const bit = 1 << (code & 31);
        const _bind$4 = code >>> 5 | 0;
        switch (_bind$4) {
          case 0: {
            bits0 = bits0 | bit;
            break;
          }
          case 1: {
            bits1 = bits1 | bit;
            break;
          }
          case 2: {
            bits2 = bits2 | bit;
            break;
          }
          default: {
            bits3 = bits3 | bit;
          }
        }
      } else {
        return undefined;
      }
      _tmp = _decoded_next_string_index;
      continue;
    } else {
      break;
    }
  }
  return { _0: bits0, _1: bits1, _2: bits2, _3: bits3 };
}
function _M0FPB26ascii__char__set__contains(bits0, bits1, bits2, bits3, code) {
  if (code >>> 0 < 128 >>> 0) {
    const bit = 1 << (code & 31);
    const _bind = code >>> 5 | 0;
    switch (_bind) {
      case 0: {
        return (bits0 & bit) !== 0;
      }
      case 1: {
        return (bits1 & bit) !== 0;
      }
      case 2: {
        return (bits2 & bit) !== 0;
      }
      default: {
        return (bits3 & bit) !== 0;
      }
    }
  } else {
    return false;
  }
}
function _M0FPB34string__trim__start__ascii__scalar(str, start, end, bits0, bits1, bits2, bits3) {
  let _tmp = start;
  while (true) {
    const pos = _tmp;
    let _tmp$2;
    if (pos < end) {
      const _p = str.charCodeAt(pos);
      _tmp$2 = _M0FPB26ascii__char__set__contains(bits0, bits1, bits2, bits3, _p);
    } else {
      _tmp$2 = false;
    }
    if (_tmp$2) {
      _tmp = pos + 1 | 0;
      continue;
    } else {
      return pos;
    }
  }
}
function _M0FPB32string__trim__end__ascii__scalar(str, start, end, bits0, bits1, bits2, bits3) {
  let _tmp = end;
  while (true) {
    const pos = _tmp;
    let _tmp$2;
    if (pos > start) {
      const _p = str.charCodeAt(pos - 1 | 0);
      _tmp$2 = _M0FPB26ascii__char__set__contains(bits0, bits1, bits2, bits3, _p);
    } else {
      _tmp$2 = false;
    }
    if (_tmp$2) {
      _tmp = pos - 1 | 0;
      continue;
    } else {
      return pos;
    }
  }
}
function _M0FPB26string__trim__start__ascii(str, start, end, _chars, bits0, bits1, bits2, bits3) {
  return _M0FPB34string__trim__start__ascii__scalar(str, start, end, bits0, bits1, bits2, bits3);
}
function _M0FPB24string__trim__end__ascii(str, start, end, _chars, bits0, bits1, bits2, bits3) {
  return _M0FPB32string__trim__end__ascii__scalar(str, start, end, bits0, bits1, bits2, bits3);
}
function _M0MPC16string10StringView14contains__char(self, c) {
  const len = self.end - self.start | 0;
  if (len > 0) {
    const c$2 = c;
    if (c$2 >= 0 && c$2 <= 65535) {
      return _M0MPC16string10StringView20contains__code__unit(self, c$2 & 65535);
    } else {
      if (c$2 < 0) {
        return false;
      } else {
        if (len >= 2) {
          const adj = c$2 - 65536 | 0;
          const high = 55296 + (adj >> 10) | 0;
          if (high <= 65535) {
            const high$2 = high & 65535;
            const low = (56320 + (adj & 1023) | 0) & 65535;
            let _tmp = 0;
            while (true) {
              const i = _tmp;
              if (i < (len - 1 | 0)) {
                if (self.str.charCodeAt(self.start + i | 0) === high$2) {
                  if (self.str.charCodeAt(self.start + (i + 1 | 0) | 0) === low) {
                    return true;
                  }
                  _tmp = i + 2 | 0;
                  continue;
                }
                _tmp = i + 1 | 0;
                continue;
              } else {
                break;
              }
            }
          } else {
            return false;
          }
        } else {
          return false;
        }
      }
    }
    return false;
  } else {
    return false;
  }
}
function _M0MPC16string10StringView24trim__start__with__chars(self, chars) {
  let _tmp = self;
  while (true) {
    const x = _tmp;
    if ((x.end - x.start | 0) === 0) {
      return x;
    } else {
      const _c = _M0MPC16string6String16unsafe__char__at(x.str, _M0MPC16string6String29offset__of__nth__char_2einner(x.str, 0, x.start, x.end));
      const _tmp$2 = x.str;
      const _bind = _M0MPC16string6String29offset__of__nth__char_2einner(x.str, 1, x.start, x.end);
      let _tmp$3;
      if (_bind === undefined) {
        _tmp$3 = x.end;
      } else {
        const _Some = _bind;
        _tmp$3 = _Some;
      }
      const _x = new _M0TPC16string10StringView(_tmp$2, _tmp$3, x.end);
      if (_M0MPC16string10StringView14contains__char(chars, _c)) {
        _tmp = _x;
        continue;
      } else {
        return x;
      }
    }
  }
}
function _M0MPC16string10StringView22trim__end__with__chars(self, chars) {
  let _tmp = self;
  while (true) {
    const x = _tmp;
    if ((x.end - x.start | 0) === 0) {
      return x;
    } else {
      const _c = _M0MPC16string6String16unsafe__char__at(x.str, _M0MPC16string6String29offset__of__nth__char_2einner(x.str, -1, x.start, x.end));
      const _x = new _M0TPC16string10StringView(x.str, x.start, _M0MPC16string6String29offset__of__nth__char_2einner(x.str, -1, x.start, x.end));
      if (_M0MPC16string10StringView14contains__char(chars, _c)) {
        _tmp = _x;
        continue;
      } else {
        return x;
      }
    }
  }
}
function _M0MPC16string10StringView12trim_2einner(self, chars) {
  const _bind = _M0FPB23build__ascii__char__set(chars);
  if (_bind === undefined) {
    return _M0MPC16string10StringView22trim__end__with__chars(_M0MPC16string10StringView24trim__start__with__chars(self, chars), chars);
  } else {
    const _Some = _bind;
    const _x = _Some;
    const _bits0 = _x._0;
    const _bits1 = _x._1;
    const _bits2 = _x._2;
    const _bits3 = _x._3;
    const start = _M0FPB26string__trim__start__ascii(self.str, self.start, self.end, chars, _bits0, _bits1, _bits2, _bits3);
    const end = _M0FPB24string__trim__end__ascii(self.str, start, self.end, chars, _bits0, _bits1, _bits2, _bits3);
    return new _M0TPC16string10StringView(self.str, start, end);
  }
}
function _M0MPC16string10StringView4trim(self, chars$46$opt) {
  let chars;
  if (chars$46$opt === undefined) {
    chars = _M0MPC16string10StringView4trimN6recordS696;
  } else {
    const _Some = chars$46$opt;
    chars = _Some;
  }
  return _M0MPC16string10StringView12trim_2einner(self, chars);
}
function _M0MPC16string10StringView17trim__end_2einner(self, chars) {
  const _bind = _M0FPB23build__ascii__char__set(chars);
  if (_bind === undefined) {
    return _M0MPC16string10StringView22trim__end__with__chars(self, chars);
  } else {
    const _Some = _bind;
    const _x = _Some;
    const _bits0 = _x._0;
    const _bits1 = _x._1;
    const _bits2 = _x._2;
    const _bits3 = _x._3;
    const end = _M0FPB24string__trim__end__ascii(self.str, self.start, self.end, chars, _bits0, _bits1, _bits2, _bits3);
    return new _M0TPC16string10StringView(self.str, self.start, end);
  }
}
function _M0MPC16string10StringView9trim__end(self, chars$46$opt) {
  let chars;
  if (chars$46$opt === undefined) {
    chars = _M0MPC16string10StringView9trim__endN6recordS711;
  } else {
    const _Some = chars$46$opt;
    chars = _Some;
  }
  return _M0MPC16string10StringView17trim__end_2einner(self, chars);
}
function _M0MPC16string6String12trim_2einner(self, chars) {
  return _M0MPC16string10StringView12trim_2einner(new _M0TPC16string10StringView(self, 0, self.length), chars);
}
function _M0MPC16string6String4trim(self, chars$46$opt) {
  let chars;
  if (chars$46$opt === undefined) {
    chars = _M0MPC16string6String4trimN6recordS718;
  } else {
    const _Some = chars$46$opt;
    chars = _Some;
  }
  return _M0MPC16string6String12trim_2einner(self, chars);
}
function _M0MPC14char4Char20is__ascii__uppercase(self) {
  return self >= 65 && self <= 90;
}
function _M0MPC16string10StringView9to__lower(self) {
  const _p = self.str;
  const _p$2 = self.start;
  const _p$3 = self.end;
  let _bind;
  let _tmp = _p$2;
  let _tmp$2 = 0;
  while (true) {
    const _p$4 = _tmp;
    const _p$5 = _tmp$2;
    if (_p$4 < _p$3) {
      let _p$6;
      let _p$7;
      _L: {
        const _p$8 = _p.charCodeAt(_p$4);
        if (_p$8 >= 55296 && _p$8 <= 56319 && (_p$4 + 1 | 0) < _p$3) {
          const _p$9 = _p.charCodeAt(_p$4 + 1 | 0);
          if (_p$9 >= 56320 && _p$9 <= 57343) {
            const _tmp$3 = _p$4 + 2 | 0;
            const _p$10 = (((Math.imul(_p$8 - 55296 | 0, 1024) | 0) + _p$9 | 0) - 56320 | 0) + 65536 | 0;
            _p$6 = _tmp$3;
            _p$7 = _p$10;
            break _L;
          } else {
            const _tmp$3 = _p$4 + 1 | 0;
            const _p$10 = _p$8;
            _p$6 = _tmp$3;
            _p$7 = _p$10;
            break _L;
          }
        } else {
          const _tmp$3 = _p$4 + 1 | 0;
          const _p$9 = _p$8;
          _p$6 = _tmp$3;
          _p$7 = _p$9;
          break _L;
        }
      }
      if (_M0MPC14char4Char20is__ascii__uppercase(_p$7)) {
        _bind = _p$5;
        break;
      }
      _tmp = _p$6;
      const _p$8 = _p$7;
      _tmp$2 = _p$5 + (_p$8 <= 65535 ? 1 : 2) | 0;
      continue;
    } else {
      _bind = undefined;
      break;
    }
  }
  if (_bind === undefined) {
    return self;
  } else {
    const _Some = _bind;
    const _idx = _Some;
    const buf = _M0MPB13StringBuilder21StringBuilder_2einner(self.end - self.start | 0);
    const head = _M0MPC16string10StringView12unsafe__view(self, 0, _idx);
    _M0IP016_24default__implPB6Logger16write__substringGRPB13StringBuilderE(buf, head.str, head.start, head.end - head.start | 0);
    const _bind$2 = _M0MPC16string10StringView12unsafe__view(self, _idx, self.end - self.start | 0);
    const _bind$3 = _bind$2.str;
    const _bind$4 = _bind$2.start;
    const _bind$5 = _bind$2.end;
    let _tmp$3 = _bind$4;
    while (true) {
      const _string_index = _tmp$3;
      if (_string_index < _bind$5) {
        let _decoded_next_string_index;
        let _decoded_char;
        _L: {
          const _bind$6 = _bind$3.charCodeAt(_string_index);
          if (_bind$6 >= 55296 && _bind$6 <= 56319 && (_string_index + 1 | 0) < _bind$5) {
            const _bind$7 = _bind$3.charCodeAt(_string_index + 1 | 0);
            if (_bind$7 >= 56320 && _bind$7 <= 57343) {
              const _tmp$4 = _string_index + 2 | 0;
              const _p$4 = (((Math.imul(_bind$6 - 55296 | 0, 1024) | 0) + _bind$7 | 0) - 56320 | 0) + 65536 | 0;
              _decoded_next_string_index = _tmp$4;
              _decoded_char = _p$4;
              break _L;
            } else {
              const _tmp$4 = _string_index + 1 | 0;
              const _p$4 = _bind$6;
              _decoded_next_string_index = _tmp$4;
              _decoded_char = _p$4;
              break _L;
            }
          } else {
            const _tmp$4 = _string_index + 1 | 0;
            const _p$4 = _bind$6;
            _decoded_next_string_index = _tmp$4;
            _decoded_char = _p$4;
            break _L;
          }
        }
        if (_M0MPC14char4Char20is__ascii__uppercase(_decoded_char)) {
          _M0IPB13StringBuilderPB6Logger11write__char(buf, _decoded_char + 32 | 0);
        } else {
          _M0IPB13StringBuilderPB6Logger11write__char(buf, _decoded_char);
        }
        _tmp$3 = _decoded_next_string_index;
        continue;
      } else {
        break;
      }
    }
    const _bind$6 = buf.val;
    return new _M0TPC16string10StringView(_bind$6, 0, _bind$6.length);
  }
}
function _M0MPC16string6String9to__lower(self) {
  const _bind = _M0MPC16string6String8find__by(self, (c) => _M0MPC14char4Char20is__ascii__uppercase(c));
  if (_bind === undefined) {
    return self;
  } else {
    const _Some = _bind;
    const _idx = _Some;
    const buf = _M0MPB13StringBuilder21StringBuilder_2einner(self.length);
    const head = new _M0TPC16string10StringView(self, 0, _idx);
    _M0IP016_24default__implPB6Logger16write__substringGRPB13StringBuilderE(buf, head.str, head.start, _idx);
    const _bind_end = self.length;
    let _tmp = _idx;
    while (true) {
      const _string_index = _tmp;
      if (_string_index < _bind_end) {
        let _decoded_next_string_index;
        let _decoded_char;
        _L: {
          const _bind$2 = self.charCodeAt(_string_index);
          if (_bind$2 >= 55296 && _bind$2 <= 56319 && (_string_index + 1 | 0) < _bind_end) {
            const _bind$3 = self.charCodeAt(_string_index + 1 | 0);
            if (_bind$3 >= 56320 && _bind$3 <= 57343) {
              const _tmp$2 = _string_index + 2 | 0;
              const _p = (((Math.imul(_bind$2 - 55296 | 0, 1024) | 0) + _bind$3 | 0) - 56320 | 0) + 65536 | 0;
              _decoded_next_string_index = _tmp$2;
              _decoded_char = _p;
              break _L;
            } else {
              const _tmp$2 = _string_index + 1 | 0;
              const _p = _bind$2;
              _decoded_next_string_index = _tmp$2;
              _decoded_char = _p;
              break _L;
            }
          } else {
            const _tmp$2 = _string_index + 1 | 0;
            const _p = _bind$2;
            _decoded_next_string_index = _tmp$2;
            _decoded_char = _p;
            break _L;
          }
        }
        if (_M0MPC14char4Char20is__ascii__uppercase(_decoded_char)) {
          _M0IPB13StringBuilderPB6Logger11write__char(buf, _decoded_char + 32 | 0);
        } else {
          _M0IPB13StringBuilderPB6Logger11write__char(buf, _decoded_char);
        }
        _tmp = _decoded_next_string_index;
        continue;
      } else {
        break;
      }
    }
    return buf.val;
  }
}
function _M0MPC14char4Char20is__ascii__lowercase(self) {
  return self >= 97 && self <= 122;
}
function _M0MPC16string10StringView9to__upper(self) {
  const _p = self.str;
  const _p$2 = self.start;
  const _p$3 = self.end;
  let _bind;
  let _tmp = _p$2;
  let _tmp$2 = 0;
  while (true) {
    const _p$4 = _tmp;
    const _p$5 = _tmp$2;
    if (_p$4 < _p$3) {
      let _p$6;
      let _p$7;
      _L: {
        const _p$8 = _p.charCodeAt(_p$4);
        if (_p$8 >= 55296 && _p$8 <= 56319 && (_p$4 + 1 | 0) < _p$3) {
          const _p$9 = _p.charCodeAt(_p$4 + 1 | 0);
          if (_p$9 >= 56320 && _p$9 <= 57343) {
            const _tmp$3 = _p$4 + 2 | 0;
            const _p$10 = (((Math.imul(_p$8 - 55296 | 0, 1024) | 0) + _p$9 | 0) - 56320 | 0) + 65536 | 0;
            _p$6 = _tmp$3;
            _p$7 = _p$10;
            break _L;
          } else {
            const _tmp$3 = _p$4 + 1 | 0;
            const _p$10 = _p$8;
            _p$6 = _tmp$3;
            _p$7 = _p$10;
            break _L;
          }
        } else {
          const _tmp$3 = _p$4 + 1 | 0;
          const _p$9 = _p$8;
          _p$6 = _tmp$3;
          _p$7 = _p$9;
          break _L;
        }
      }
      if (_M0MPC14char4Char20is__ascii__lowercase(_p$7)) {
        _bind = _p$5;
        break;
      }
      _tmp = _p$6;
      const _p$8 = _p$7;
      _tmp$2 = _p$5 + (_p$8 <= 65535 ? 1 : 2) | 0;
      continue;
    } else {
      _bind = undefined;
      break;
    }
  }
  if (_bind === undefined) {
    return self;
  } else {
    const _Some = _bind;
    const _idx = _Some;
    const buf = _M0MPB13StringBuilder21StringBuilder_2einner(self.end - self.start | 0);
    const head = _M0MPC16string10StringView12unsafe__view(self, 0, _idx);
    _M0IP016_24default__implPB6Logger16write__substringGRPB13StringBuilderE(buf, head.str, head.start, head.end - head.start | 0);
    const _bind$2 = _M0MPC16string10StringView12unsafe__view(self, _idx, self.end - self.start | 0);
    const _bind$3 = _bind$2.str;
    const _bind$4 = _bind$2.start;
    const _bind$5 = _bind$2.end;
    let _tmp$3 = _bind$4;
    while (true) {
      const _string_index = _tmp$3;
      if (_string_index < _bind$5) {
        let _decoded_next_string_index;
        let _decoded_char;
        _L: {
          const _bind$6 = _bind$3.charCodeAt(_string_index);
          if (_bind$6 >= 55296 && _bind$6 <= 56319 && (_string_index + 1 | 0) < _bind$5) {
            const _bind$7 = _bind$3.charCodeAt(_string_index + 1 | 0);
            if (_bind$7 >= 56320 && _bind$7 <= 57343) {
              const _tmp$4 = _string_index + 2 | 0;
              const _p$4 = (((Math.imul(_bind$6 - 55296 | 0, 1024) | 0) + _bind$7 | 0) - 56320 | 0) + 65536 | 0;
              _decoded_next_string_index = _tmp$4;
              _decoded_char = _p$4;
              break _L;
            } else {
              const _tmp$4 = _string_index + 1 | 0;
              const _p$4 = _bind$6;
              _decoded_next_string_index = _tmp$4;
              _decoded_char = _p$4;
              break _L;
            }
          } else {
            const _tmp$4 = _string_index + 1 | 0;
            const _p$4 = _bind$6;
            _decoded_next_string_index = _tmp$4;
            _decoded_char = _p$4;
            break _L;
          }
        }
        if (_M0MPC14char4Char20is__ascii__lowercase(_decoded_char)) {
          _M0IPB13StringBuilderPB6Logger11write__char(buf, _decoded_char - 32 | 0);
        } else {
          _M0IPB13StringBuilderPB6Logger11write__char(buf, _decoded_char);
        }
        _tmp$3 = _decoded_next_string_index;
        continue;
      } else {
        break;
      }
    }
    const _bind$6 = buf.val;
    return new _M0TPC16string10StringView(_bind$6, 0, _bind$6.length);
  }
}
function _M0MPC16string6String9to__array(self) {
  const chars = _M0MPC15array5Array13Array_2einnerGcE(self.length);
  const _bind = self.length;
  let _tmp = 0;
  while (true) {
    const _string_index = _tmp;
    if (_string_index < _bind) {
      let _decoded_next_string_index;
      let _decoded_char;
      _L: {
        const _bind$2 = self.charCodeAt(_string_index);
        if (_bind$2 >= 55296 && _bind$2 <= 56319 && (_string_index + 1 | 0) < _bind) {
          const _bind$3 = self.charCodeAt(_string_index + 1 | 0);
          if (_bind$3 >= 56320 && _bind$3 <= 57343) {
            const _tmp$2 = _string_index + 2 | 0;
            const _p = (((Math.imul(_bind$2 - 55296 | 0, 1024) | 0) + _bind$3 | 0) - 56320 | 0) + 65536 | 0;
            _decoded_next_string_index = _tmp$2;
            _decoded_char = _p;
            break _L;
          } else {
            const _tmp$2 = _string_index + 1 | 0;
            const _p = _bind$2;
            _decoded_next_string_index = _tmp$2;
            _decoded_char = _p;
            break _L;
          }
        } else {
          const _tmp$2 = _string_index + 1 | 0;
          const _p = _bind$2;
          _decoded_next_string_index = _tmp$2;
          _decoded_char = _p;
          break _L;
        }
      }
      _M0MPC15array5Array4pushGcE(chars, _decoded_char);
      _tmp = _decoded_next_string_index;
      continue;
    } else {
      break;
    }
  }
  return chars;
}
function _M0IPC13int3IntPB4Show10to__string(self) {
  return _M0MPC13int3Int18to__string_2einner(self, 10);
}
function _M0FPB21calc__grow__threshold(capacity) {
  return (Math.imul(capacity / 16 | 0, 13) | 0) + ((Math.imul(capacity % 16 | 0, 13) | 0) / 16 | 0) | 0;
}
function _M0MPC13int3Int20next__power__of__two(self) {
  if (self >= 0) {
    if (self <= 1) {
      return 1;
    }
    if (self > 1073741824) {
      return 1073741824;
    }
    return (2147483647 >> (Math.clz32(self - 1 | 0) - 1 | 0)) + 1 | 0;
  } else {
    return $panic();
  }
}
function _M0FPB8new__mapGsiE(capacity) {
  const capacity$2 = _M0MPC13int3Int20next__power__of__two(capacity);
  const _bind = capacity$2 - 1 | 0;
  const _bind$2 = _M0FPB21calc__grow__threshold(capacity$2);
  const _bind$3 = $make_array_len_and_init(capacity$2, undefined);
  const _bind$4 = undefined;
  return new _M0TPB3MapGsiE(_bind$3, 0, capacity$2, _bind, _bind$2, _bind$4, -1);
}
function _M0FPB8new__mapGiiE(capacity) {
  const capacity$2 = _M0MPC13int3Int20next__power__of__two(capacity);
  const _bind = capacity$2 - 1 | 0;
  const _bind$2 = _M0FPB21calc__grow__threshold(capacity$2);
  const _bind$3 = $make_array_len_and_init(capacity$2, undefined);
  const _bind$4 = undefined;
  return new _M0TPB3MapGiiE(_bind$3, 0, capacity$2, _bind, _bind$2, _bind$4, -1);
}
function _M0FPB8new__mapGsRP214layooo_2dlyers3ris9TypeCountE(capacity) {
  const capacity$2 = _M0MPC13int3Int20next__power__of__two(capacity);
  const _bind = capacity$2 - 1 | 0;
  const _bind$2 = _M0FPB21calc__grow__threshold(capacity$2);
  const _bind$3 = $make_array_len_and_init(capacity$2, undefined);
  const _bind$4 = undefined;
  return new _M0TPB3MapGsRP214layooo_2dlyers3ris9TypeCountE(_bind$3, 0, capacity$2, _bind, _bind$2, _bind$4, -1);
}
function _M0FPB8new__mapGsbE(capacity) {
  const capacity$2 = _M0MPC13int3Int20next__power__of__two(capacity);
  const _bind = capacity$2 - 1 | 0;
  const _bind$2 = _M0FPB21calc__grow__threshold(capacity$2);
  const _bind$3 = $make_array_len_and_init(capacity$2, undefined);
  const _bind$4 = undefined;
  return new _M0TPB3MapGsbE(_bind$3, 0, capacity$2, _bind, _bind$2, _bind$4, -1);
}
function _M0FPB21capacity__for__length(length) {
  if (length <= _M0FPB21calc__grow__threshold(1073741824)) {
    let capacity = _M0MPC13int3Int20next__power__of__two(length);
    if (length > _M0FPB21calc__grow__threshold(capacity)) {
      capacity = Math.imul(capacity, 2) | 0;
    }
    return capacity;
  } else {
    return $panic("Map capacity overflow");
  }
}
function _M0MPB3Map20add__entry__to__tailGsiE(self, idx, entry) {
  const _bind = self.tail;
  if (_bind === -1) {
    self.head = entry;
  } else {
    const _tmp = self.entries;
    const _p = _bind >>> 0 < _tmp.length ? _tmp[_bind] : $oob();
    let _tmp$2;
    if (_p === undefined) {
      _tmp$2 = $panic();
    } else {
      const _p$2 = _p;
      _tmp$2 = _p$2;
    }
    _tmp$2.next = entry;
  }
  self.tail = idx;
  self.entries[idx] = entry;
  self.size = self.size + 1 | 0;
}
function _M0MPB3Map20add__entry__to__tailGiiE(self, idx, entry) {
  const _bind = self.tail;
  if (_bind === -1) {
    self.head = entry;
  } else {
    const _tmp = self.entries;
    const _p = _bind >>> 0 < _tmp.length ? _tmp[_bind] : $oob();
    let _tmp$2;
    if (_p === undefined) {
      _tmp$2 = $panic();
    } else {
      const _p$2 = _p;
      _tmp$2 = _p$2;
    }
    _tmp$2.next = entry;
  }
  self.tail = idx;
  self.entries[idx] = entry;
  self.size = self.size + 1 | 0;
}
function _M0MPB3Map20add__entry__to__tailGsRP214layooo_2dlyers3ris9TypeCountE(self, idx, entry) {
  const _bind = self.tail;
  if (_bind === -1) {
    self.head = entry;
  } else {
    const _tmp = self.entries;
    const _p = _bind >>> 0 < _tmp.length ? _tmp[_bind] : $oob();
    let _tmp$2;
    if (_p === undefined) {
      _tmp$2 = $panic();
    } else {
      const _p$2 = _p;
      _tmp$2 = _p$2;
    }
    _tmp$2.next = entry;
  }
  self.tail = idx;
  self.entries[idx] = entry;
  self.size = self.size + 1 | 0;
}
function _M0MPB3Map20add__entry__to__tailGsbE(self, idx, entry) {
  const _bind = self.tail;
  if (_bind === -1) {
    self.head = entry;
  } else {
    const _tmp = self.entries;
    const _p = _bind >>> 0 < _tmp.length ? _tmp[_bind] : $oob();
    let _tmp$2;
    if (_p === undefined) {
      _tmp$2 = $panic();
    } else {
      const _p$2 = _p;
      _tmp$2 = _p$2;
    }
    _tmp$2.next = entry;
  }
  self.tail = idx;
  self.entries[idx] = entry;
  self.size = self.size + 1 | 0;
}
function _M0MPB3Map10set__entryGsiE(self, entry, new_idx) {
  const _bind = entry.next;
  if (_bind === undefined) {
    self.tail = new_idx;
  } else {
    const _Some = _bind;
    const _next = _Some;
    _next.prev = new_idx;
  }
  self.entries[new_idx] = entry;
}
function _M0MPB3Map10set__entryGiiE(self, entry, new_idx) {
  const _bind = entry.next;
  if (_bind === undefined) {
    self.tail = new_idx;
  } else {
    const _Some = _bind;
    const _next = _Some;
    _next.prev = new_idx;
  }
  self.entries[new_idx] = entry;
}
function _M0MPB3Map10set__entryGsRP214layooo_2dlyers3ris9TypeCountE(self, entry, new_idx) {
  const _bind = entry.next;
  if (_bind === undefined) {
    self.tail = new_idx;
  } else {
    const _Some = _bind;
    const _next = _Some;
    _next.prev = new_idx;
  }
  self.entries[new_idx] = entry;
}
function _M0MPB3Map10set__entryGsbE(self, entry, new_idx) {
  const _bind = entry.next;
  if (_bind === undefined) {
    self.tail = new_idx;
  } else {
    const _Some = _bind;
    const _next = _Some;
    _next.prev = new_idx;
  }
  self.entries[new_idx] = entry;
}
function _M0MPB3Map10push__awayGsiE(self, idx, entry) {
  let _tmp = entry.psl + 1 | 0;
  let _tmp$2 = idx + 1 & self.capacity_mask;
  let _tmp$3 = entry;
  while (true) {
    const psl = _tmp;
    const idx$2 = _tmp$2;
    const entry$2 = _tmp$3;
    const _bind = self.entries[idx$2];
    if (_bind === undefined) {
      entry$2.psl = psl;
      _M0MPB3Map10set__entryGsiE(self, entry$2, idx$2);
      return;
    } else {
      const _Some = _bind;
      const _curr_entry = _Some;
      if (psl > _curr_entry.psl) {
        entry$2.psl = psl;
        _M0MPB3Map10set__entryGsiE(self, entry$2, idx$2);
        _tmp = _curr_entry.psl + 1 | 0;
        _tmp$2 = idx$2 + 1 & self.capacity_mask;
        _tmp$3 = _curr_entry;
        continue;
      } else {
        _tmp = psl + 1 | 0;
        _tmp$2 = idx$2 + 1 & self.capacity_mask;
        continue;
      }
    }
  }
}
function _M0MPB3Map10push__awayGiiE(self, idx, entry) {
  let _tmp = entry.psl + 1 | 0;
  let _tmp$2 = idx + 1 & self.capacity_mask;
  let _tmp$3 = entry;
  while (true) {
    const psl = _tmp;
    const idx$2 = _tmp$2;
    const entry$2 = _tmp$3;
    const _bind = self.entries[idx$2];
    if (_bind === undefined) {
      entry$2.psl = psl;
      _M0MPB3Map10set__entryGiiE(self, entry$2, idx$2);
      return;
    } else {
      const _Some = _bind;
      const _curr_entry = _Some;
      if (psl > _curr_entry.psl) {
        entry$2.psl = psl;
        _M0MPB3Map10set__entryGiiE(self, entry$2, idx$2);
        _tmp = _curr_entry.psl + 1 | 0;
        _tmp$2 = idx$2 + 1 & self.capacity_mask;
        _tmp$3 = _curr_entry;
        continue;
      } else {
        _tmp = psl + 1 | 0;
        _tmp$2 = idx$2 + 1 & self.capacity_mask;
        continue;
      }
    }
  }
}
function _M0MPB3Map10push__awayGsRP214layooo_2dlyers3ris9TypeCountE(self, idx, entry) {
  let _tmp = entry.psl + 1 | 0;
  let _tmp$2 = idx + 1 & self.capacity_mask;
  let _tmp$3 = entry;
  while (true) {
    const psl = _tmp;
    const idx$2 = _tmp$2;
    const entry$2 = _tmp$3;
    const _bind = self.entries[idx$2];
    if (_bind === undefined) {
      entry$2.psl = psl;
      _M0MPB3Map10set__entryGsRP214layooo_2dlyers3ris9TypeCountE(self, entry$2, idx$2);
      return;
    } else {
      const _Some = _bind;
      const _curr_entry = _Some;
      if (psl > _curr_entry.psl) {
        entry$2.psl = psl;
        _M0MPB3Map10set__entryGsRP214layooo_2dlyers3ris9TypeCountE(self, entry$2, idx$2);
        _tmp = _curr_entry.psl + 1 | 0;
        _tmp$2 = idx$2 + 1 & self.capacity_mask;
        _tmp$3 = _curr_entry;
        continue;
      } else {
        _tmp = psl + 1 | 0;
        _tmp$2 = idx$2 + 1 & self.capacity_mask;
        continue;
      }
    }
  }
}
function _M0MPB3Map10push__awayGsbE(self, idx, entry) {
  let _tmp = entry.psl + 1 | 0;
  let _tmp$2 = idx + 1 & self.capacity_mask;
  let _tmp$3 = entry;
  while (true) {
    const psl = _tmp;
    const idx$2 = _tmp$2;
    const entry$2 = _tmp$3;
    const _bind = self.entries[idx$2];
    if (_bind === undefined) {
      entry$2.psl = psl;
      _M0MPB3Map10set__entryGsbE(self, entry$2, idx$2);
      return;
    } else {
      const _Some = _bind;
      const _curr_entry = _Some;
      if (psl > _curr_entry.psl) {
        entry$2.psl = psl;
        _M0MPB3Map10set__entryGsbE(self, entry$2, idx$2);
        _tmp = _curr_entry.psl + 1 | 0;
        _tmp$2 = idx$2 + 1 & self.capacity_mask;
        _tmp$3 = _curr_entry;
        continue;
      } else {
        _tmp = psl + 1 | 0;
        _tmp$2 = idx$2 + 1 & self.capacity_mask;
        continue;
      }
    }
  }
}
function _M0MPB3Map20rehash__place__entryGsiE(self, outer) {
  const hash = outer.hash;
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const psl = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      outer.psl = psl;
      outer.prev = self.tail;
      _M0MPB3Map20add__entry__to__tailGsiE(self, idx, outer);
      return undefined;
    } else {
      const _Some = _bind;
      const _curr = _Some;
      if (psl > _curr.psl) {
        _M0MPB3Map10push__awayGsiE(self, idx, _curr);
        outer.psl = psl;
        outer.prev = self.tail;
        _M0MPB3Map20add__entry__to__tailGsiE(self, idx, outer);
        return undefined;
      } else {
        _tmp = psl + 1 | 0;
        _tmp$2 = idx + 1 & self.capacity_mask;
        continue;
      }
    }
  }
}
function _M0MPB3Map20rehash__place__entryGiiE(self, outer) {
  const hash = outer.hash;
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const psl = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      outer.psl = psl;
      outer.prev = self.tail;
      _M0MPB3Map20add__entry__to__tailGiiE(self, idx, outer);
      return undefined;
    } else {
      const _Some = _bind;
      const _curr = _Some;
      if (psl > _curr.psl) {
        _M0MPB3Map10push__awayGiiE(self, idx, _curr);
        outer.psl = psl;
        outer.prev = self.tail;
        _M0MPB3Map20add__entry__to__tailGiiE(self, idx, outer);
        return undefined;
      } else {
        _tmp = psl + 1 | 0;
        _tmp$2 = idx + 1 & self.capacity_mask;
        continue;
      }
    }
  }
}
function _M0MPB3Map20rehash__place__entryGsRP214layooo_2dlyers3ris9TypeCountE(self, outer) {
  const hash = outer.hash;
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const psl = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      outer.psl = psl;
      outer.prev = self.tail;
      _M0MPB3Map20add__entry__to__tailGsRP214layooo_2dlyers3ris9TypeCountE(self, idx, outer);
      return undefined;
    } else {
      const _Some = _bind;
      const _curr = _Some;
      if (psl > _curr.psl) {
        _M0MPB3Map10push__awayGsRP214layooo_2dlyers3ris9TypeCountE(self, idx, _curr);
        outer.psl = psl;
        outer.prev = self.tail;
        _M0MPB3Map20add__entry__to__tailGsRP214layooo_2dlyers3ris9TypeCountE(self, idx, outer);
        return undefined;
      } else {
        _tmp = psl + 1 | 0;
        _tmp$2 = idx + 1 & self.capacity_mask;
        continue;
      }
    }
  }
}
function _M0MPB3Map20rehash__place__entryGsbE(self, outer) {
  const hash = outer.hash;
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const psl = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      outer.psl = psl;
      outer.prev = self.tail;
      _M0MPB3Map20add__entry__to__tailGsbE(self, idx, outer);
      return undefined;
    } else {
      const _Some = _bind;
      const _curr = _Some;
      if (psl > _curr.psl) {
        _M0MPB3Map10push__awayGsbE(self, idx, _curr);
        outer.psl = psl;
        outer.prev = self.tail;
        _M0MPB3Map20add__entry__to__tailGsbE(self, idx, outer);
        return undefined;
      } else {
        _tmp = psl + 1 | 0;
        _tmp$2 = idx + 1 & self.capacity_mask;
        continue;
      }
    }
  }
}
function _M0MPB3Map4growGsiE(self) {
  const old_head = self.head;
  const new_capacity = self.capacity << 1;
  self.entries = $make_array_len_and_init(new_capacity, undefined);
  self.capacity = new_capacity;
  self.capacity_mask = new_capacity - 1 | 0;
  self.grow_at = _M0FPB21calc__grow__threshold(self.capacity);
  self.size = 0;
  self.head = undefined;
  self.tail = -1;
  let _tmp = old_head;
  while (true) {
    const x = _tmp;
    if (x === undefined) {
      return;
    } else {
      const _Some = x;
      const _e = _Some;
      const next_in_chain = _e.next;
      _e.next = undefined;
      _M0MPB3Map20rehash__place__entryGsiE(self, _e);
      _tmp = next_in_chain;
      continue;
    }
  }
}
function _M0MPB3Map4growGiiE(self) {
  const old_head = self.head;
  const new_capacity = self.capacity << 1;
  self.entries = $make_array_len_and_init(new_capacity, undefined);
  self.capacity = new_capacity;
  self.capacity_mask = new_capacity - 1 | 0;
  self.grow_at = _M0FPB21calc__grow__threshold(self.capacity);
  self.size = 0;
  self.head = undefined;
  self.tail = -1;
  let _tmp = old_head;
  while (true) {
    const x = _tmp;
    if (x === undefined) {
      return;
    } else {
      const _Some = x;
      const _e = _Some;
      const next_in_chain = _e.next;
      _e.next = undefined;
      _M0MPB3Map20rehash__place__entryGiiE(self, _e);
      _tmp = next_in_chain;
      continue;
    }
  }
}
function _M0MPB3Map4growGsRP214layooo_2dlyers3ris9TypeCountE(self) {
  const old_head = self.head;
  const new_capacity = self.capacity << 1;
  self.entries = $make_array_len_and_init(new_capacity, undefined);
  self.capacity = new_capacity;
  self.capacity_mask = new_capacity - 1 | 0;
  self.grow_at = _M0FPB21calc__grow__threshold(self.capacity);
  self.size = 0;
  self.head = undefined;
  self.tail = -1;
  let _tmp = old_head;
  while (true) {
    const x = _tmp;
    if (x === undefined) {
      return;
    } else {
      const _Some = x;
      const _e = _Some;
      const next_in_chain = _e.next;
      _e.next = undefined;
      _M0MPB3Map20rehash__place__entryGsRP214layooo_2dlyers3ris9TypeCountE(self, _e);
      _tmp = next_in_chain;
      continue;
    }
  }
}
function _M0MPB3Map4growGsbE(self) {
  const old_head = self.head;
  const new_capacity = self.capacity << 1;
  self.entries = $make_array_len_and_init(new_capacity, undefined);
  self.capacity = new_capacity;
  self.capacity_mask = new_capacity - 1 | 0;
  self.grow_at = _M0FPB21calc__grow__threshold(self.capacity);
  self.size = 0;
  self.head = undefined;
  self.tail = -1;
  let _tmp = old_head;
  while (true) {
    const x = _tmp;
    if (x === undefined) {
      return;
    } else {
      const _Some = x;
      const _e = _Some;
      const next_in_chain = _e.next;
      _e.next = undefined;
      _M0MPB3Map20rehash__place__entryGsbE(self, _e);
      _tmp = next_in_chain;
      continue;
    }
  }
}
function _M0MPB3Map15set__with__hashGsiE(self, key, value, hash) {
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const psl = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      if (self.size >= self.grow_at) {
        _M0MPB3Map4growGsiE(self);
        _tmp = 0;
        _tmp$2 = hash & self.capacity_mask;
        continue;
      }
      const _bind$2 = self.tail;
      const _bind$3 = undefined;
      const entry = new _M0TPB5EntryGsiE(_bind$2, _bind$3, psl, hash, key, value);
      _M0MPB3Map20add__entry__to__tailGsiE(self, idx, entry);
      return undefined;
    } else {
      const _Some = _bind;
      const _curr_entry = _Some;
      if (_curr_entry.hash === hash && _curr_entry.key === key) {
        _curr_entry.value = value;
        return undefined;
      }
      if (psl > _curr_entry.psl) {
        if (self.size >= self.grow_at) {
          _M0MPB3Map4growGsiE(self);
          _tmp = 0;
          _tmp$2 = hash & self.capacity_mask;
          continue;
        }
        _M0MPB3Map10push__awayGsiE(self, idx, _curr_entry);
        const _bind$2 = self.tail;
        const _bind$3 = undefined;
        const entry = new _M0TPB5EntryGsiE(_bind$2, _bind$3, psl, hash, key, value);
        _M0MPB3Map20add__entry__to__tailGsiE(self, idx, entry);
        return undefined;
      }
      _tmp = psl + 1 | 0;
      _tmp$2 = idx + 1 & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPB3Map15set__with__hashGiiE(self, key, value, hash) {
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const psl = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      if (self.size >= self.grow_at) {
        _M0MPB3Map4growGiiE(self);
        _tmp = 0;
        _tmp$2 = hash & self.capacity_mask;
        continue;
      }
      const _bind$2 = self.tail;
      const _bind$3 = undefined;
      const entry = new _M0TPB5EntryGiiE(_bind$2, _bind$3, psl, hash, key, value);
      _M0MPB3Map20add__entry__to__tailGiiE(self, idx, entry);
      return undefined;
    } else {
      const _Some = _bind;
      const _curr_entry = _Some;
      if (_curr_entry.hash === hash && _curr_entry.key === key) {
        _curr_entry.value = value;
        return undefined;
      }
      if (psl > _curr_entry.psl) {
        if (self.size >= self.grow_at) {
          _M0MPB3Map4growGiiE(self);
          _tmp = 0;
          _tmp$2 = hash & self.capacity_mask;
          continue;
        }
        _M0MPB3Map10push__awayGiiE(self, idx, _curr_entry);
        const _bind$2 = self.tail;
        const _bind$3 = undefined;
        const entry = new _M0TPB5EntryGiiE(_bind$2, _bind$3, psl, hash, key, value);
        _M0MPB3Map20add__entry__to__tailGiiE(self, idx, entry);
        return undefined;
      }
      _tmp = psl + 1 | 0;
      _tmp$2 = idx + 1 & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPB3Map15set__with__hashGsRP214layooo_2dlyers3ris9TypeCountE(self, key, value, hash) {
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const psl = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      if (self.size >= self.grow_at) {
        _M0MPB3Map4growGsRP214layooo_2dlyers3ris9TypeCountE(self);
        _tmp = 0;
        _tmp$2 = hash & self.capacity_mask;
        continue;
      }
      const _bind$2 = self.tail;
      const _bind$3 = undefined;
      const entry = new _M0TPB5EntryGsRP214layooo_2dlyers3ris9TypeCountE(_bind$2, _bind$3, psl, hash, key, value);
      _M0MPB3Map20add__entry__to__tailGsRP214layooo_2dlyers3ris9TypeCountE(self, idx, entry);
      return undefined;
    } else {
      const _Some = _bind;
      const _curr_entry = _Some;
      if (_curr_entry.hash === hash && _curr_entry.key === key) {
        _curr_entry.value = value;
        return undefined;
      }
      if (psl > _curr_entry.psl) {
        if (self.size >= self.grow_at) {
          _M0MPB3Map4growGsRP214layooo_2dlyers3ris9TypeCountE(self);
          _tmp = 0;
          _tmp$2 = hash & self.capacity_mask;
          continue;
        }
        _M0MPB3Map10push__awayGsRP214layooo_2dlyers3ris9TypeCountE(self, idx, _curr_entry);
        const _bind$2 = self.tail;
        const _bind$3 = undefined;
        const entry = new _M0TPB5EntryGsRP214layooo_2dlyers3ris9TypeCountE(_bind$2, _bind$3, psl, hash, key, value);
        _M0MPB3Map20add__entry__to__tailGsRP214layooo_2dlyers3ris9TypeCountE(self, idx, entry);
        return undefined;
      }
      _tmp = psl + 1 | 0;
      _tmp$2 = idx + 1 & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPB3Map15set__with__hashGsRP214layooo_2dlyers3ris14DuplicateGroupE(self, key, value, hash) {
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const psl = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      if (self.size >= self.grow_at) {
        _M0MPB3Map4growGsRP214layooo_2dlyers3ris9TypeCountE(self);
        _tmp = 0;
        _tmp$2 = hash & self.capacity_mask;
        continue;
      }
      const _bind$2 = self.tail;
      const _bind$3 = undefined;
      const entry = new _M0TPB5EntryGsRP214layooo_2dlyers3ris14DuplicateGroupE(_bind$2, _bind$3, psl, hash, key, value);
      _M0MPB3Map20add__entry__to__tailGsRP214layooo_2dlyers3ris9TypeCountE(self, idx, entry);
      return undefined;
    } else {
      const _Some = _bind;
      const _curr_entry = _Some;
      if (_curr_entry.hash === hash && _curr_entry.key === key) {
        _curr_entry.value = value;
        return undefined;
      }
      if (psl > _curr_entry.psl) {
        if (self.size >= self.grow_at) {
          _M0MPB3Map4growGsRP214layooo_2dlyers3ris9TypeCountE(self);
          _tmp = 0;
          _tmp$2 = hash & self.capacity_mask;
          continue;
        }
        _M0MPB3Map10push__awayGsRP214layooo_2dlyers3ris9TypeCountE(self, idx, _curr_entry);
        const _bind$2 = self.tail;
        const _bind$3 = undefined;
        const entry = new _M0TPB5EntryGsRP214layooo_2dlyers3ris14DuplicateGroupE(_bind$2, _bind$3, psl, hash, key, value);
        _M0MPB3Map20add__entry__to__tailGsRP214layooo_2dlyers3ris9TypeCountE(self, idx, entry);
        return undefined;
      }
      _tmp = psl + 1 | 0;
      _tmp$2 = idx + 1 & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPB3Map15set__with__hashGsbE(self, key, value, hash) {
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const psl = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      if (self.size >= self.grow_at) {
        _M0MPB3Map4growGsbE(self);
        _tmp = 0;
        _tmp$2 = hash & self.capacity_mask;
        continue;
      }
      const _bind$2 = self.tail;
      const _bind$3 = undefined;
      const entry = new _M0TPB5EntryGsbE(_bind$2, _bind$3, psl, hash, key, value);
      _M0MPB3Map20add__entry__to__tailGsbE(self, idx, entry);
      return undefined;
    } else {
      const _Some = _bind;
      const _curr_entry = _Some;
      if (_curr_entry.hash === hash && _curr_entry.key === key) {
        _curr_entry.value = value;
        return undefined;
      }
      if (psl > _curr_entry.psl) {
        if (self.size >= self.grow_at) {
          _M0MPB3Map4growGsbE(self);
          _tmp = 0;
          _tmp$2 = hash & self.capacity_mask;
          continue;
        }
        _M0MPB3Map10push__awayGsbE(self, idx, _curr_entry);
        const _bind$2 = self.tail;
        const _bind$3 = undefined;
        const entry = new _M0TPB5EntryGsbE(_bind$2, _bind$3, psl, hash, key, value);
        _M0MPB3Map20add__entry__to__tailGsbE(self, idx, entry);
        return undefined;
      }
      _tmp = psl + 1 | 0;
      _tmp$2 = idx + 1 & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPB3Map3setGsiE(self, key, value) {
  _M0MPB3Map15set__with__hashGsiE(self, key, value, _M0IPC16string6StringPB4Hash4hash(key));
}
function _M0MPB3Map3setGiiE(self, key, value) {
  _M0MPB3Map15set__with__hashGiiE(self, key, value, _M0IPC13int3IntPB4Hash4hash(key));
}
function _M0MPB3Map3setGsRP214layooo_2dlyers3ris9TypeCountE(self, key, value) {
  _M0MPB3Map15set__with__hashGsRP214layooo_2dlyers3ris9TypeCountE(self, key, value, _M0IPC16string6StringPB4Hash4hash(key));
}
function _M0MPB3Map3setGsRP214layooo_2dlyers3ris14DuplicateGroupE(self, key, value) {
  _M0MPB3Map15set__with__hashGsRP214layooo_2dlyers3ris14DuplicateGroupE(self, key, value, _M0IPC16string6StringPB4Hash4hash(key));
}
function _M0MPB3Map3setGsbE(self, key, value) {
  _M0MPB3Map15set__with__hashGsbE(self, key, value, _M0IPC16string6StringPB4Hash4hash(key));
}
function _M0MPB3Map3MapGsiE(arr, capacity) {
  const length = arr.end - arr.start | 0;
  let capacity$2;
  if (capacity === undefined) {
    capacity$2 = length === 0 ? 8 : _M0FPB21capacity__for__length(length);
  } else {
    const _Some = capacity;
    const _capacity = _Some;
    capacity$2 = _capacity >= 0 ? _M0FPB21capacity__for__length(_capacity > length ? _capacity : length) : $panic("capacity must be non-negative");
  }
  const m = _M0FPB8new__mapGsiE(capacity$2);
  const _bind = arr.end - arr.start | 0;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const e = arr.buf[arr.start + _ | 0];
      _M0MPB3Map3setGsiE(m, e._0, e._1);
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return m;
}
function _M0MPB3Map3MapGiiE(arr, capacity) {
  const length = arr.end - arr.start | 0;
  let capacity$2;
  if (capacity === undefined) {
    capacity$2 = length === 0 ? 8 : _M0FPB21capacity__for__length(length);
  } else {
    const _Some = capacity;
    const _capacity = _Some;
    capacity$2 = _capacity >= 0 ? _M0FPB21capacity__for__length(_capacity > length ? _capacity : length) : $panic("capacity must be non-negative");
  }
  const m = _M0FPB8new__mapGiiE(capacity$2);
  const _bind = arr.end - arr.start | 0;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const e = arr.buf[arr.start + _ | 0];
      _M0MPB3Map3setGiiE(m, e._0, e._1);
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return m;
}
function _M0MPB3Map3MapGsRP214layooo_2dlyers3ris9TypeCountE(arr, capacity) {
  const length = arr.end - arr.start | 0;
  let capacity$2;
  if (capacity === undefined) {
    capacity$2 = length === 0 ? 8 : _M0FPB21capacity__for__length(length);
  } else {
    const _Some = capacity;
    const _capacity = _Some;
    capacity$2 = _capacity >= 0 ? _M0FPB21capacity__for__length(_capacity > length ? _capacity : length) : $panic("capacity must be non-negative");
  }
  const m = _M0FPB8new__mapGsRP214layooo_2dlyers3ris9TypeCountE(capacity$2);
  const _bind = arr.end - arr.start | 0;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const e = arr.buf[arr.start + _ | 0];
      _M0MPB3Map3setGsRP214layooo_2dlyers3ris9TypeCountE(m, e._0, e._1);
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return m;
}
function _M0MPB3Map3MapGsRP214layooo_2dlyers3ris14DuplicateGroupE(arr, capacity) {
  const length = arr.end - arr.start | 0;
  let capacity$2;
  if (capacity === undefined) {
    capacity$2 = length === 0 ? 8 : _M0FPB21capacity__for__length(length);
  } else {
    const _Some = capacity;
    const _capacity = _Some;
    capacity$2 = _capacity >= 0 ? _M0FPB21capacity__for__length(_capacity > length ? _capacity : length) : $panic("capacity must be non-negative");
  }
  const m = _M0FPB8new__mapGsRP214layooo_2dlyers3ris9TypeCountE(capacity$2);
  const _bind = arr.end - arr.start | 0;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const e = arr.buf[arr.start + _ | 0];
      _M0MPB3Map3setGsRP214layooo_2dlyers3ris14DuplicateGroupE(m, e._0, e._1);
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return m;
}
function _M0MPB3Map3MapGsbE(arr, capacity) {
  const length = arr.end - arr.start | 0;
  let capacity$2;
  if (capacity === undefined) {
    capacity$2 = length === 0 ? 8 : _M0FPB21capacity__for__length(length);
  } else {
    const _Some = capacity;
    const _capacity = _Some;
    capacity$2 = _capacity >= 0 ? _M0FPB21capacity__for__length(_capacity > length ? _capacity : length) : $panic("capacity must be non-negative");
  }
  const m = _M0FPB8new__mapGsbE(capacity$2);
  const _bind = arr.end - arr.start | 0;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const e = arr.buf[arr.start + _ | 0];
      _M0MPB3Map3setGsbE(m, e._0, e._1);
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return m;
}
function _M0MPB3Map3getGsiE(self, key) {
  const hash = _M0IPC16string6StringPB4Hash4hash(key);
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const i = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      return undefined;
    } else {
      const _Some = _bind;
      const _entry = _Some;
      if (_entry.hash === hash && _entry.key === key) {
        return _entry.value;
      }
      if (i > _entry.psl) {
        return undefined;
      }
      _tmp = i + 1 | 0;
      _tmp$2 = idx + 1 & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPB3Map3getGiiE(self, key) {
  const hash = _M0IPC13int3IntPB4Hash4hash(key);
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const i = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      return undefined;
    } else {
      const _Some = _bind;
      const _entry = _Some;
      if (_entry.hash === hash && _entry.key === key) {
        return _entry.value;
      }
      if (i > _entry.psl) {
        return undefined;
      }
      _tmp = i + 1 | 0;
      _tmp$2 = idx + 1 & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPB3Map3getGsRP214layooo_2dlyers3ris9TypeCountE(self, key) {
  const hash = _M0IPC16string6StringPB4Hash4hash(key);
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const i = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      return undefined;
    } else {
      const _Some = _bind;
      const _entry = _Some;
      if (_entry.hash === hash && _entry.key === key) {
        return _entry.value;
      }
      if (i > _entry.psl) {
        return undefined;
      }
      _tmp = i + 1 | 0;
      _tmp$2 = idx + 1 & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPB3Map3getGsRP214layooo_2dlyers3ris14DuplicateGroupE(self, key) {
  const hash = _M0IPC16string6StringPB4Hash4hash(key);
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const i = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      return undefined;
    } else {
      const _Some = _bind;
      const _entry = _Some;
      if (_entry.hash === hash && _entry.key === key) {
        return _entry.value;
      }
      if (i > _entry.psl) {
        return undefined;
      }
      _tmp = i + 1 | 0;
      _tmp$2 = idx + 1 & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPB3Map3getGsbE(self, key) {
  const hash = _M0IPC16string6StringPB4Hash4hash(key);
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const i = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      return -1;
    } else {
      const _Some = _bind;
      const _entry = _Some;
      if (_entry.hash === hash && _entry.key === key) {
        return _entry.value;
      }
      if (i > _entry.psl) {
        return -1;
      }
      _tmp = i + 1 | 0;
      _tmp$2 = idx + 1 & self.capacity_mask;
      continue;
    }
  }
}
function _M0IPC16string6StringPB4Hash4hash(self) {
  let acc = (_M0FPB4seed >>> 0) + (374761393 >>> 0) | 0;
  const _bind = self.length;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const cu = self.charCodeAt(_);
      acc = (acc >>> 0) + (4 >>> 0) | 0;
      acc = _M0FPB13consume4__acc(acc, cu);
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return _M0FPB13finalize__acc(acc);
}
function _M0IPC13int3IntPB4Hash4hash(self) {
  const acc = (((_M0FPB4seed >>> 0) + (374761393 >>> 0) | 0) >>> 0) + (4 >>> 0) | 0;
  return _M0FPB13finalize__acc(_M0FPB13consume4__acc(acc, self));
}
function _M0MPC15array12MutArrayView4swapGiE(arr, i, j) {
  const temp = arr.buf[arr.start + i | 0];
  arr.buf[arr.start + i | 0] = arr.buf[arr.start + j | 0];
  arr.buf[arr.start + j | 0] = temp;
}
function _M0MPC15array12MutArrayView5sliceGiE(arr, start, end) {
  const _bind = arr.end - arr.start | 0;
  if (start < 0 || (start > end || end > _bind)) {
    $panic();
  }
  return new _M0TPB12MutArrayViewGiE(arr.buf, start + arr.start | 0, end + arr.start | 0);
}
function _M0MPC15array12MutArrayView14rev__in__placeGiE(arr) {
  const len = arr.end - arr.start | 0;
  const mid_len = len / 2 | 0;
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < mid_len) {
      const j = (len - i | 0) - 1 | 0;
      const temp = arr.buf[arr.start + i | 0];
      arr.buf[arr.start + i | 0] = arr.buf[arr.start + j | 0];
      arr.buf[arr.start + j | 0] = temp;
      _tmp = i + 1 | 0;
      continue;
    } else {
      return;
    }
  }
}
function _M0FPB17fixed__get__limit(len) {
  let _tmp = len;
  let _tmp$2 = 0;
  while (true) {
    const len$2 = _tmp;
    const limit = _tmp$2;
    if (len$2 > 0) {
      _tmp = len$2 / 2 | 0;
      _tmp$2 = limit + 1 | 0;
      continue;
    } else {
      return limit;
    }
  }
}
function _M0FPB19fixed__bubble__sortGiE(arr) {
  const _bind = arr.end - arr.start | 0;
  let _tmp = 1;
  while (true) {
    const i = _tmp;
    if (i < _bind) {
      let _tmp$2 = i;
      while (true) {
        const j = _tmp$2;
        if (j > 0 && arr.buf[arr.start + (j - 1 | 0) | 0] > arr.buf[arr.start + j | 0]) {
          _M0MPC15array12MutArrayView4swapGiE(arr, j, j - 1 | 0);
          _tmp$2 = j - 1 | 0;
          continue;
        } else {
          break;
        }
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      return;
    }
  }
}
function _M0FPB20fixed__choose__pivotN7sort__2S1251GiE(arr, swaps, a, b) {
  if (arr.buf[arr.start + a | 0] > arr.buf[arr.start + b | 0]) {
    _M0MPC15array12MutArrayView4swapGiE(arr, a, b);
    swaps.val = swaps.val + 1 | 0;
    return;
  } else {
    return;
  }
}
function _M0FPB20fixed__choose__pivotN7sort__3S1252GiE(arr, swaps, a, b, c) {
  _M0FPB20fixed__choose__pivotN7sort__2S1251GiE(arr, swaps, a, b);
  _M0FPB20fixed__choose__pivotN7sort__2S1251GiE(arr, swaps, b, c);
  _M0FPB20fixed__choose__pivotN7sort__2S1251GiE(arr, swaps, a, b);
}
function _M0FPB20fixed__choose__pivotGiE(arr) {
  const len = arr.end - arr.start | 0;
  const swaps = new _M0TPB8MutLocalGiE(0);
  const b = Math.imul(len / 4 | 0, 2) | 0;
  if (len >= 8) {
    const a = Math.imul(len / 4 | 0, 1) | 0;
    const c = Math.imul(len / 4 | 0, 3) | 0;
    if (len > 50) {
      _M0FPB20fixed__choose__pivotN7sort__3S1252GiE(arr, swaps, a - 1 | 0, a, a + 1 | 0);
      _M0FPB20fixed__choose__pivotN7sort__3S1252GiE(arr, swaps, b - 1 | 0, b, b + 1 | 0);
      _M0FPB20fixed__choose__pivotN7sort__3S1252GiE(arr, swaps, c - 1 | 0, c, c + 1 | 0);
    }
    _M0FPB20fixed__choose__pivotN7sort__3S1252GiE(arr, swaps, a, b, c);
  }
  if (swaps.val === 12) {
    _M0MPC15array12MutArrayView14rev__in__placeGiE(arr);
    return { _0: (len - b | 0) - 1 | 0, _1: true };
  } else {
    return { _0: b, _1: swaps.val === 0 };
  }
}
function _M0FPB17fixed__sift__downGiE(arr, index) {
  const len = arr.end - arr.start | 0;
  const half = len / 2 | 0;
  let _tmp = index;
  while (true) {
    const index$2 = _tmp;
    if (index$2 < half) {
      const left = (Math.imul(index$2, 2) | 0) + 1 | 0;
      const right = left + 1 | 0;
      const child = right < len && arr.buf[arr.start + left | 0] < arr.buf[arr.start + right | 0] ? right : left;
      if (arr.buf[arr.start + index$2 | 0] >= arr.buf[arr.start + child | 0]) {
        return undefined;
      }
      _M0MPC15array12MutArrayView4swapGiE(arr, index$2, child);
      _tmp = child;
      continue;
    } else {
      return;
    }
  }
}
function _M0FPB17fixed__heap__sortGiE(arr) {
  const len = arr.end - arr.start | 0;
  const _bind = len / 2 | 0;
  let _tmp = _bind - 1 | 0;
  let _tmp$2 = _bind > 0;
  while (true) {
    const i = _tmp;
    const _more = _tmp$2;
    if (_more) {
      _M0FPB17fixed__sift__downGiE(arr, i);
      _tmp = i - 1 | 0;
      _tmp$2 = i > 0;
      continue;
    } else {
      break;
    }
  }
  let _tmp$3 = len - 1 | 0;
  let _tmp$4 = len > 1;
  while (true) {
    const i = _tmp$3;
    const _more = _tmp$4;
    if (_more) {
      _M0MPC15array12MutArrayView4swapGiE(arr, 0, i);
      _M0FPB17fixed__sift__downGiE(_M0MPC15array12MutArrayView5sliceGiE(arr, 0, i), 0);
      _tmp$3 = i - 1 | 0;
      _tmp$4 = i > 1;
      continue;
    } else {
      return;
    }
  }
}
function _M0FPB16fixed__partitionGiE(arr, pivot_index) {
  _M0MPC15array12MutArrayView4swapGiE(arr, pivot_index, (arr.end - arr.start | 0) - 1 | 0);
  const pivot = arr.buf[arr.start + ((arr.end - arr.start | 0) - 1 | 0) | 0];
  const _bind = (arr.end - arr.start | 0) - 1 | 0;
  let _tmp = 0;
  let _tmp$2 = 0;
  let _tmp$3 = true;
  while (true) {
    const j = _tmp;
    const i = _tmp$2;
    const partitioned = _tmp$3;
    if (j < _bind) {
      if (arr.buf[arr.start + j | 0] < pivot) {
        if (i !== j) {
          _M0MPC15array12MutArrayView4swapGiE(arr, i, j);
          _tmp = j + 1 | 0;
          _tmp$2 = i + 1 | 0;
          _tmp$3 = false;
          continue;
        } else {
          _tmp = j + 1 | 0;
          _tmp$2 = i + 1 | 0;
          continue;
        }
      } else {
        _tmp = j + 1 | 0;
        continue;
      }
    } else {
      _M0MPC15array12MutArrayView4swapGiE(arr, i, (arr.end - arr.start | 0) - 1 | 0);
      return { _0: i, _1: partitioned };
    }
  }
}
function _M0FPB24fixed__try__bubble__sortGiE(arr) {
  const _bind = arr.end - arr.start | 0;
  let _tmp = 1;
  let _tmp$2 = 0;
  while (true) {
    const i = _tmp;
    const tries = _tmp$2;
    if (i < _bind) {
      let sorted;
      let _tmp$3 = i;
      let _tmp$4 = true;
      while (true) {
        const j = _tmp$3;
        const sorted$2 = _tmp$4;
        if (j > 0 && arr.buf[arr.start + (j - 1 | 0) | 0] > arr.buf[arr.start + j | 0]) {
          _M0MPC15array12MutArrayView4swapGiE(arr, j, j - 1 | 0);
          _tmp$3 = j - 1 | 0;
          _tmp$4 = false;
          continue;
        } else {
          sorted = sorted$2;
          break;
        }
      }
      if (!sorted) {
        const tries$2 = tries + 1 | 0;
        if (tries$2 > 8) {
          return false;
        }
        _tmp = i + 1 | 0;
        _tmp$2 = tries$2;
        continue;
      } else {
        _tmp = i + 1 | 0;
        continue;
      }
    } else {
      return true;
    }
  }
}
function _M0FPB18fixed__quick__sortGiE(arr, pred, limit) {
  let _tmp = limit;
  let _tmp$2 = arr;
  let _tmp$3 = pred;
  let _tmp$4 = true;
  let _tmp$5 = true;
  while (true) {
    const limit$2 = _tmp;
    const arr$2 = _tmp$2;
    const pred$2 = _tmp$3;
    const was_partitioned = _tmp$4;
    const balanced = _tmp$5;
    const len = arr$2.end - arr$2.start | 0;
    if (len <= 16) {
      if (len >= 2) {
        _M0FPB19fixed__bubble__sortGiE(arr$2);
      }
      return undefined;
    }
    if (limit$2 === 0) {
      _M0FPB17fixed__heap__sortGiE(arr$2);
      return undefined;
    }
    const _bind = _M0FPB20fixed__choose__pivotGiE(arr$2);
    const _pivot_index = _bind._0;
    const _likely_sorted = _bind._1;
    if (was_partitioned && (balanced && _likely_sorted)) {
      if (_M0FPB24fixed__try__bubble__sortGiE(arr$2)) {
        return undefined;
      }
    }
    const _bind$2 = _M0FPB16fixed__partitionGiE(arr$2, _pivot_index);
    const _pivot = _bind$2._0;
    const _partitioned = _bind$2._1;
    const _p = len - _pivot | 0;
    const balanced$2 = (_pivot > _p ? _p : _pivot) >= (len / 8 | 0);
    const limit$3 = !balanced$2 ? limit$2 - 1 | 0 : limit$2;
    if (pred$2 === undefined) {
    } else {
      const _Some = pred$2;
      const _p$2 = _Some;
      if (_p$2 === arr$2.buf[arr$2.start + _pivot | 0]) {
        let i;
        let _tmp$6 = _pivot;
        while (true) {
          const i$2 = _tmp$6;
          if (i$2 < len && _p$2 === arr$2.buf[arr$2.start + i$2 | 0]) {
            _tmp$6 = i$2 + 1 | 0;
            continue;
          } else {
            i = i$2;
            break;
          }
        }
        _tmp = limit$3;
        _tmp$2 = _M0MPC15array12MutArrayView5sliceGiE(arr$2, i, len);
        _tmp$4 = _partitioned;
        _tmp$5 = balanced$2;
        continue;
      }
    }
    const left = _M0MPC15array12MutArrayView5sliceGiE(arr$2, 0, _pivot);
    const right = _M0MPC15array12MutArrayView5sliceGiE(arr$2, _pivot + 1 | 0, len);
    if ((left.end - left.start | 0) < (right.end - right.start | 0)) {
      _M0FPB18fixed__quick__sortGiE(left, pred$2, limit$3);
      _tmp = limit$3;
      _tmp$2 = right;
      _tmp$3 = arr$2.buf[arr$2.start + _pivot | 0];
      _tmp$4 = _partitioned;
      _tmp$5 = balanced$2;
      continue;
    } else {
      _M0FPB18fixed__quick__sortGiE(right, arr$2.buf[arr$2.start + _pivot | 0], limit$3);
      _tmp = limit$3;
      _tmp$2 = left;
      _tmp$4 = _partitioned;
      _tmp$5 = balanced$2;
      continue;
    }
  }
}
function _M0MPC15array12MutArrayView4sortGiE(self) {
  _M0FPB18fixed__quick__sortGiE(self, undefined, _M0FPB17fixed__get__limit(self.end - self.start | 0));
}
function _M0MPC15array5Array4sortGiE(self) {
  const _bind = self.len;
  _M0MPC15array12MutArrayView4sortGiE(new _M0TPB12MutArrayViewGiE(self.buf, 0, _bind));
}
function _M0IP214layooo_2dlyers3ris7RefTypePB2Eq5equal(_x_426, _x_427) {
  switch (_x_426.$tag) {
    case 0: {
      if (_x_427.$tag === 0) {
        return true;
      } else {
        return false;
      }
    }
    case 1: {
      if (_x_427.$tag === 1) {
        return true;
      } else {
        return false;
      }
    }
    case 2: {
      if (_x_427.$tag === 2) {
        return true;
      } else {
        return false;
      }
    }
    case 3: {
      if (_x_427.$tag === 3) {
        return true;
      } else {
        return false;
      }
    }
    case 4: {
      if (_x_427.$tag === 4) {
        return true;
      } else {
        return false;
      }
    }
    case 5: {
      if (_x_427.$tag === 5) {
        return true;
      } else {
        return false;
      }
    }
    case 6: {
      if (_x_427.$tag === 6) {
        return true;
      } else {
        return false;
      }
    }
    case 7: {
      if (_x_427.$tag === 7) {
        return true;
      } else {
        return false;
      }
    }
    case 8: {
      if (_x_427.$tag === 8) {
        return true;
      } else {
        return false;
      }
    }
    case 9: {
      if (_x_427.$tag === 9) {
        return true;
      } else {
        return false;
      }
    }
    case 10: {
      if (_x_427.$tag === 10) {
        return true;
      } else {
        return false;
      }
    }
    case 11: {
      if (_x_427.$tag === 11) {
        return true;
      } else {
        return false;
      }
    }
    default: {
      const _Unknown = _x_426;
      const _$42$x0_428 = _Unknown._0;
      if (_x_427.$tag === 12) {
        const _Unknown$2 = _x_427;
        const _$42$y0_429 = _Unknown$2._0;
        return _$42$x0_428 === _$42$y0_429;
      } else {
        return false;
      }
    }
  }
}
function _M0FP214layooo_2dlyers3ris14normalize__doi(raw) {
  let s = _M0MPC16string10StringView9to__owned(_M0MPC16string10StringView9to__lower(_M0MPC16string6String4trim(raw, undefined)));
  if (_M0MPC16string6String11has__prefix(s, _M0FP214layooo_2dlyers3ris14normalize__doiN6recordS1338)) {
    const _bind = s;
    const _bind$2 = _bind.length;
    const _bind$3 = _M0MPC16string6String28unsafe__clamp__start__offset(_bind, 0, _bind$2, 16);
    s = _M0MPC16string10StringView9to__owned(new _M0TPC16string10StringView(_bind, _bind$3, _bind$2));
  } else {
    if (_M0MPC16string6String11has__prefix(s, _M0FP214layooo_2dlyers3ris14normalize__doiN6recordS1339)) {
      const _bind = s;
      const _bind$2 = _bind.length;
      const _bind$3 = _M0MPC16string6String28unsafe__clamp__start__offset(_bind, 0, _bind$2, 15);
      s = _M0MPC16string10StringView9to__owned(new _M0TPC16string10StringView(_bind, _bind$3, _bind$2));
    } else {
      if (_M0MPC16string6String11has__prefix(s, _M0FP214layooo_2dlyers3ris14normalize__doiN6recordS1340)) {
        const _bind = s;
        const _bind$2 = _bind.length;
        const _bind$3 = _M0MPC16string6String28unsafe__clamp__start__offset(_bind, 0, _bind$2, 19);
        s = _M0MPC16string10StringView9to__owned(new _M0TPC16string10StringView(_bind, _bind$3, _bind$2));
      } else {
        if (_M0MPC16string6String11has__prefix(s, _M0FP214layooo_2dlyers3ris14normalize__doiN6recordS1341)) {
          const _bind = s;
          const _bind$2 = _bind.length;
          const _bind$3 = _M0MPC16string6String28unsafe__clamp__start__offset(_bind, 0, _bind$2, 18);
          s = _M0MPC16string10StringView9to__owned(new _M0TPC16string10StringView(_bind, _bind$3, _bind$2));
        } else {
          if (_M0MPC16string6String11has__prefix(s, _M0FP214layooo_2dlyers3ris14normalize__doiN6recordS1342)) {
            const _bind = s;
            const _bind$2 = _bind.length;
            const _bind$3 = _M0MPC16string6String28unsafe__clamp__start__offset(_bind, 0, _bind$2, 4);
            s = _M0MPC16string10StringView9to__owned(_M0MPC16string10StringView4trim(new _M0TPC16string10StringView(_bind, _bind$3, _bind$2), undefined));
          }
        }
      }
    }
  }
  return s;
}
function _M0FP214layooo_2dlyers3ris14is__valid__doi(raw) {
  const s = _M0FP214layooo_2dlyers3ris14normalize__doi(raw);
  if (!_M0MPC16string6String11has__prefix(s, _M0FP214layooo_2dlyers3ris14is__valid__doiN6recordS1361)) {
    return false;
  }
  const chars = _M0MPC16string6String9to__array(s);
  const len = chars.len;
  let i = 3;
  let prefix_digits = 0;
  while (true) {
    let _tmp;
    if (i < len) {
      const _bind = i;
      if (_bind < 0 || _bind >= chars.len) {
        $panic();
      }
      _tmp = chars.buf[_bind] !== 47;
    } else {
      _tmp = false;
    }
    if (_tmp) {
      const _bind = i;
      if (_bind < 0 || _bind >= chars.len) {
        $panic();
      }
      const ch = chars.buf[_bind];
      if (ch >= 48 && ch <= 57) {
        prefix_digits = prefix_digits + 1 | 0;
      } else {
        if (ch !== 46) {
          return false;
        }
      }
      i = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  let _tmp;
  if (prefix_digits < 4) {
    _tmp = true;
  } else {
    let _tmp$2;
    if (i >= (len - 1 | 0)) {
      _tmp$2 = true;
    } else {
      const _bind = i;
      if (_bind < 0 || _bind >= chars.len) {
        $panic();
      }
      _tmp$2 = chars.buf[_bind] !== 47;
    }
    _tmp = _tmp$2;
  }
  if (_tmp) {
    return false;
  }
  let j = i + 1 | 0;
  while (true) {
    if (j < len) {
      let _tmp$2;
      const _bind = j;
      if (_bind < 0 || _bind >= chars.len) {
        $panic();
      }
      if (chars.buf[_bind] === 32) {
        _tmp$2 = true;
      } else {
        const _bind$2 = j;
        if (_bind$2 < 0 || _bind$2 >= chars.len) {
          $panic();
        }
        _tmp$2 = chars.buf[_bind$2] === 9;
      }
      if (_tmp$2) {
        return false;
      }
      j = j + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return true;
}
function _M0FP214layooo_2dlyers3ris25is__valid__issn__or__isbn(raw) {
  const clean = new _M0TPB5ArrayGcE([], 0);
  const _bind = _M0MPC16string10StringView9to__upper(_M0MPC16string6String4trim(raw, undefined));
  const _bind$2 = _bind.str;
  const _bind$3 = _bind.start;
  const _bind$4 = _bind.end;
  let _tmp = _bind$3;
  while (true) {
    const _string_index = _tmp;
    if (_string_index < _bind$4) {
      let _decoded_next_string_index;
      let _decoded_char;
      _L: {
        const _bind$5 = _bind$2.charCodeAt(_string_index);
        if (_bind$5 >= 55296 && _bind$5 <= 56319 && (_string_index + 1 | 0) < _bind$4) {
          const _bind$6 = _bind$2.charCodeAt(_string_index + 1 | 0);
          if (_bind$6 >= 56320 && _bind$6 <= 57343) {
            const _tmp$2 = _string_index + 2 | 0;
            const _p = (((Math.imul(_bind$5 - 55296 | 0, 1024) | 0) + _bind$6 | 0) - 56320 | 0) + 65536 | 0;
            _decoded_next_string_index = _tmp$2;
            _decoded_char = _p;
            break _L;
          } else {
            const _tmp$2 = _string_index + 1 | 0;
            const _p = _bind$5;
            _decoded_next_string_index = _tmp$2;
            _decoded_char = _p;
            break _L;
          }
        } else {
          const _tmp$2 = _string_index + 1 | 0;
          const _p = _bind$5;
          _decoded_next_string_index = _tmp$2;
          _decoded_char = _p;
          break _L;
        }
      }
      _L$2: {
        if (_decoded_char >= 48 && _decoded_char <= 57 || _decoded_char === 88) {
          _M0MPC15array5Array4pushGcE(clean, _decoded_char);
        } else {
          if (_decoded_char === 45 || _decoded_char === 32) {
            break _L$2;
          } else {
            return false;
          }
        }
        break _L$2;
      }
      _tmp = _decoded_next_string_index;
      continue;
    } else {
      break;
    }
  }
  const n = clean.len;
  if (n === 8) {
    let sum = 0;
    const _bind$5 = clean.len;
    const _bind$6 = clean.buf;
    let _tmp$2 = 0;
    while (true) {
      const i = _tmp$2;
      if (i < _bind$5) {
        const ch = _bind$6[i];
        let v;
        if (ch === 88) {
          if (i === 7) {
            v = 10;
          } else {
            return false;
          }
        } else {
          v = ch - 48 | 0;
        }
        sum = sum + (Math.imul(8 - i | 0, v) | 0) | 0;
        _tmp$2 = i + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return (sum % 11 | 0) === 0;
  } else {
    if (n === 10) {
      let sum = 0;
      const _bind$5 = clean.len;
      const _bind$6 = clean.buf;
      let _tmp$2 = 0;
      while (true) {
        const i = _tmp$2;
        if (i < _bind$5) {
          const ch = _bind$6[i];
          let v;
          if (ch === 88) {
            if (i === 9) {
              v = 10;
            } else {
              return false;
            }
          } else {
            v = ch - 48 | 0;
          }
          sum = sum + (Math.imul(10 - i | 0, v) | 0) | 0;
          _tmp$2 = i + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      return (sum % 11 | 0) === 0;
    } else {
      if (n === 13) {
        let sum = 0;
        const _bind$5 = clean.len;
        const _bind$6 = clean.buf;
        let _tmp$2 = 0;
        while (true) {
          const i = _tmp$2;
          if (i < _bind$5) {
            const ch = _bind$6[i];
            if (ch === 88) {
              return false;
            }
            const v = ch - 48 | 0;
            const w = (i % 2 | 0) === 0 ? 1 : 3;
            sum = sum + (Math.imul(w, v) | 0) | 0;
            _tmp$2 = i + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        return (sum % 10 | 0) === 0;
      } else {
        return false;
      }
    }
  }
}
function _M0FP214layooo_2dlyers3ris11parse__uint(s) {
  const t = _M0MPC16string10StringView9to__owned(_M0MPC16string6String4trim(s, undefined));
  if (t.length === 0) {
    return undefined;
  }
  let acc = 0;
  const _bind = t.length;
  let _tmp = 0;
  while (true) {
    const _string_index = _tmp;
    if (_string_index < _bind) {
      let _decoded_next_string_index;
      let _decoded_char;
      _L: {
        const _bind$2 = t.charCodeAt(_string_index);
        if (_bind$2 >= 55296 && _bind$2 <= 56319 && (_string_index + 1 | 0) < _bind) {
          const _bind$3 = t.charCodeAt(_string_index + 1 | 0);
          if (_bind$3 >= 56320 && _bind$3 <= 57343) {
            const _tmp$2 = _string_index + 2 | 0;
            const _p = (((Math.imul(_bind$2 - 55296 | 0, 1024) | 0) + _bind$3 | 0) - 56320 | 0) + 65536 | 0;
            _decoded_next_string_index = _tmp$2;
            _decoded_char = _p;
            break _L;
          } else {
            const _tmp$2 = _string_index + 1 | 0;
            const _p = _bind$2;
            _decoded_next_string_index = _tmp$2;
            _decoded_char = _p;
            break _L;
          }
        } else {
          const _tmp$2 = _string_index + 1 | 0;
          const _p = _bind$2;
          _decoded_next_string_index = _tmp$2;
          _decoded_char = _p;
          break _L;
        }
      }
      if (!(_decoded_char >= 48 && _decoded_char <= 57)) {
        return undefined;
      }
      acc = (Math.imul(acc, 10) | 0) + (_decoded_char - 48 | 0) | 0;
      _tmp = _decoded_next_string_index;
      continue;
    } else {
      break;
    }
  }
  return acc;
}
function _M0FP214layooo_2dlyers3ris8validate(doc) {
  const diags = new _M0TPB5ArrayGRP214layooo_2dlyers3ris10DiagnosticE([], 0);
  const _bind = doc.records;
  const _bind$2 = _bind.len;
  const _bind$3 = _bind.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$2) {
      const rec = _bind$3[_];
      const _bind$4 = _M0MPC16string6String4trim(rec.title, undefined);
      if ((_bind$4.end - _bind$4.start | 0) === 0) {
        _M0MPC15array5Array4pushGRP214layooo_2dlyers3ris10DiagnosticE(diags, new _M0TP214layooo_2dlyers3ris10Diagnostic(0, "MISSING_TITLE", rec.start_line, `Record at line ${_M0MPC13int3Int18to__string_2einner(rec.start_line, 10)} is missing a title (TI/T1).`));
      }
      if (rec.authors.len === 0 && rec.editors.len === 0) {
        _M0MPC15array5Array4pushGRP214layooo_2dlyers3ris10DiagnosticE(diags, new _M0TP214layooo_2dlyers3ris10Diagnostic(1, "MISSING_AUTHOR", rec.start_line, `Record at line ${_M0MPC13int3Int18to__string_2einner(rec.start_line, 10)} has no author (AU/A1) or editor (ED/A2).`));
      }
      const _bind$5 = rec.date;
      if (_bind$5 === undefined) {
        _M0MPC15array5Array4pushGRP214layooo_2dlyers3ris10DiagnosticE(diags, new _M0TP214layooo_2dlyers3ris10Diagnostic(1, "MISSING_YEAR", rec.start_line, `Record at line ${_M0MPC13int3Int18to__string_2einner(rec.start_line, 10)} is missing a publication year (PY/Y1).`));
      }
      if (rec.doi.length > 0 && !_M0FP214layooo_2dlyers3ris14is__valid__doi(rec.doi)) {
        _M0MPC15array5Array4pushGRP214layooo_2dlyers3ris10DiagnosticE(diags, new _M0TP214layooo_2dlyers3ris10Diagnostic(0, "INVALID_DOI", rec.start_line, `Invalid DOI format: ${rec.doi}`));
      }
      const _bind$6 = rec.issn_isbn;
      const _bind$7 = _bind$6.len;
      const _bind$8 = _bind$6.buf;
      let _tmp$2 = 0;
      while (true) {
        const _$2 = _tmp$2;
        if (_$2 < _bind$7) {
          const sn = _bind$8[_$2];
          if (!_M0FP214layooo_2dlyers3ris25is__valid__issn__or__isbn(sn)) {
            _M0MPC15array5Array4pushGRP214layooo_2dlyers3ris10DiagnosticE(diags, new _M0TP214layooo_2dlyers3ris10Diagnostic(0, "INVALID_ISSN_ISBN", rec.start_line, `Invalid ISSN/ISBN check digit: ${sn}`));
          }
          _tmp$2 = _$2 + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      const _bind$9 = _M0FP214layooo_2dlyers3ris11parse__uint(rec.start_page);
      const _bind$10 = _M0FP214layooo_2dlyers3ris11parse__uint(rec.end_page);
      if (_bind$9 === undefined) {
      } else {
        const _Some = _bind$9;
        const _sp = _Some;
        if (_bind$10 === undefined) {
        } else {
          const _Some$2 = _bind$10;
          const _ep = _Some$2;
          if (_sp > _ep) {
            _M0MPC15array5Array4pushGRP214layooo_2dlyers3ris10DiagnosticE(diags, new _M0TP214layooo_2dlyers3ris10Diagnostic(0, "INVALID_PAGE_RANGE", rec.start_line, `Start page (${_M0MPC13int3Int18to__string_2einner(_sp, 10)}) exceeds end page (${_M0MPC13int3Int18to__string_2einner(_ep, 10)}).`));
          }
        }
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return diags;
}
function _M0FP214layooo_2dlyers3ris16normalize__alnum(s) {
  const buf = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _bind = _M0MPC16string6String9to__lower(s);
  const _bind$2 = _bind.length;
  let _tmp = 0;
  while (true) {
    const _string_index = _tmp;
    if (_string_index < _bind$2) {
      let _decoded_next_string_index;
      let _decoded_char;
      _L: {
        const _bind$3 = _bind.charCodeAt(_string_index);
        if (_bind$3 >= 55296 && _bind$3 <= 56319 && (_string_index + 1 | 0) < _bind$2) {
          const _bind$4 = _bind.charCodeAt(_string_index + 1 | 0);
          if (_bind$4 >= 56320 && _bind$4 <= 57343) {
            const _tmp$2 = _string_index + 2 | 0;
            const _p = (((Math.imul(_bind$3 - 55296 | 0, 1024) | 0) + _bind$4 | 0) - 56320 | 0) + 65536 | 0;
            _decoded_next_string_index = _tmp$2;
            _decoded_char = _p;
            break _L;
          } else {
            const _tmp$2 = _string_index + 1 | 0;
            const _p = _bind$3;
            _decoded_next_string_index = _tmp$2;
            _decoded_char = _p;
            break _L;
          }
        } else {
          const _tmp$2 = _string_index + 1 | 0;
          const _p = _bind$3;
          _decoded_next_string_index = _tmp$2;
          _decoded_char = _p;
          break _L;
        }
      }
      const ok = _decoded_char >= 97 && _decoded_char <= 122 || _decoded_char >= 48 && _decoded_char <= 57;
      if (ok) {
        _M0IPB13StringBuilderPB6Logger11write__char(buf, _decoded_char);
      }
      _tmp = _decoded_next_string_index;
      continue;
    } else {
      break;
    }
  }
  return buf.val;
}
function _M0FP214layooo_2dlyers3ris10dedup__key(rec) {
  if (rec.doi.length > 0) {
    return { _0: "DOI", _1: _M0FP214layooo_2dlyers3ris14normalize__doi(rec.doi) };
  }
  const _bind = rec.date;
  let yr;
  if (_bind === undefined) {
    yr = "0000";
  } else {
    const _Some = _bind;
    const _d = _Some;
    yr = _M0MPC13int3Int18to__string_2einner(_d.year, 10);
  }
  let first_au;
  if (rec.authors.len > 0) {
    const _bind$2 = rec.authors;
    if (0 >= _bind$2.len) {
      $panic();
    }
    first_au = _M0FP214layooo_2dlyers3ris16normalize__alnum(_bind$2.buf[0]);
  } else {
    first_au = "";
  }
  return { _0: "TITLE_YEAR_AUTHOR", _1: `${_M0FP214layooo_2dlyers3ris16normalize__alnum(rec.title)}|${yr}|${first_au}` };
}
function _M0FP214layooo_2dlyers3ris16find__duplicates(doc) {
  const _bind = [];
  const groups = _M0MPB3Map3MapGsRP214layooo_2dlyers3ris14DuplicateGroupE(new _M0TPB9ArrayViewGUsRP214layooo_2dlyers3ris14DuplicateGroupEE(_bind, 0, 0), undefined);
  const order = new _M0TPB5ArrayGsE([], 0);
  const _bind$2 = doc.records;
  const _bind$3 = _bind$2.len;
  const _bind$4 = _bind$2.buf;
  let _tmp = 0;
  while (true) {
    const idx = _tmp;
    if (idx < _bind$3) {
      const rec = _bind$4[idx];
      const _bind$5 = _M0FP214layooo_2dlyers3ris10dedup__key(rec);
      const _reason = _bind$5._0;
      const _key = _bind$5._1;
      const map_key = `${_reason}:${_key}`;
      const _bind$6 = _M0MPB3Map3getGsRP214layooo_2dlyers3ris14DuplicateGroupE(groups, map_key);
      if (_bind$6 === undefined) {
        _M0MPB3Map3setGsRP214layooo_2dlyers3ris14DuplicateGroupE(groups, map_key, new _M0TP214layooo_2dlyers3ris14DuplicateGroup(_reason, _key, new _M0TPB5ArrayGiE([idx], 1), new _M0TPB5ArrayGiE([rec.start_line], 1)));
        _M0MPC15array5Array4pushGRP214layooo_2dlyers3ris10DiagnosticE(order, map_key);
      } else {
        const _Some = _bind$6;
        const _g = _Some;
        _M0MPC15array5Array4pushGiE(_g.indices, idx);
        _M0MPC15array5Array4pushGiE(_g.lines, rec.start_line);
      }
      _tmp = idx + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const out = new _M0TPB5ArrayGRP214layooo_2dlyers3ris14DuplicateGroupE([], 0);
  const _bind$5 = order.len;
  const _bind$6 = order.buf;
  let _tmp$2 = 0;
  while (true) {
    const _ = _tmp$2;
    if (_ < _bind$5) {
      const k = _bind$6[_];
      const _bind$7 = _M0MPB3Map3getGsRP214layooo_2dlyers3ris14DuplicateGroupE(groups, k);
      if (_bind$7 === undefined) {
      } else {
        const _Some = _bind$7;
        const _g = _Some;
        if (_g.indices.len >= 2) {
          _M0MPC15array5Array4pushGRP214layooo_2dlyers3ris10DiagnosticE(out, _g);
        }
      }
      _tmp$2 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return out;
}
function _M0FP214layooo_2dlyers3ris11deduplicate(doc) {
  const _bind = [];
  const seen = _M0MPB3Map3MapGsbE(new _M0TPB9ArrayViewGUsbEE(_bind, 0, 0), undefined);
  const unique = new _M0TPB5ArrayGRP214layooo_2dlyers3ris9RisRecordE([], 0);
  const _bind$2 = doc.records;
  const _bind$3 = _bind$2.len;
  const _bind$4 = _bind$2.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$3) {
      const rec = _bind$4[_];
      const _bind$5 = _M0FP214layooo_2dlyers3ris10dedup__key(rec);
      const _reason = _bind$5._0;
      const _key = _bind$5._1;
      const map_key = `${_reason}:${_key}`;
      const _bind$6 = _M0MPB3Map3getGsbE(seen, map_key);
      if (_bind$6 === -1) {
        _M0MPB3Map3setGsbE(seen, map_key, true);
        _M0MPC15array5Array4pushGRP214layooo_2dlyers3ris10DiagnosticE(unique, rec);
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return new _M0TP214layooo_2dlyers3ris11RisDocument(unique);
}
function _M0MP214layooo_2dlyers3ris7RefType8to__code(self) {
  switch (self.$tag) {
    case 0: {
      return "JOUR";
    }
    case 1: {
      return "CONF";
    }
    case 2: {
      return "CPAPER";
    }
    case 3: {
      return "BOOK";
    }
    case 4: {
      return "CHAP";
    }
    case 5: {
      return "THES";
    }
    case 6: {
      return "RPRT";
    }
    case 7: {
      return "ELEC";
    }
    case 8: {
      return "PREPRINT";
    }
    case 9: {
      return "PAT";
    }
    case 10: {
      return "STD";
    }
    case 11: {
      return "GEN";
    }
    default: {
      const _Unknown = self;
      return _Unknown._0;
    }
  }
}
function _M0FP214layooo_2dlyers3ris19summarize__by__type(doc) {
  const _bind = [];
  const counts = _M0MPB3Map3MapGsRP214layooo_2dlyers3ris9TypeCountE(new _M0TPB9ArrayViewGUsRP214layooo_2dlyers3ris9TypeCountEE(_bind, 0, 0), undefined);
  const order = new _M0TPB5ArrayGsE([], 0);
  const _bind$2 = doc.records;
  const _bind$3 = _bind$2.len;
  const _bind$4 = _bind$2.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$3) {
      const rec = _bind$4[_];
      const code = _M0MP214layooo_2dlyers3ris7RefType8to__code(rec.ref_type);
      const _bind$5 = _M0MPB3Map3getGsRP214layooo_2dlyers3ris9TypeCountE(counts, code);
      if (_bind$5 === undefined) {
        _M0MPB3Map3setGsRP214layooo_2dlyers3ris9TypeCountE(counts, code, new _M0TP214layooo_2dlyers3ris9TypeCount(rec.ref_type, 1));
        _M0MPC15array5Array4pushGRP214layooo_2dlyers3ris10DiagnosticE(order, code);
      } else {
        const _Some = _bind$5;
        const _prev = _Some;
        _M0MPB3Map3setGsRP214layooo_2dlyers3ris9TypeCountE(counts, code, new _M0TP214layooo_2dlyers3ris9TypeCount(_prev.ref_type, _prev.count + 1 | 0));
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const out = new _M0TPB5ArrayGRP214layooo_2dlyers3ris9TypeCountE([], 0);
  const _bind$5 = order.len;
  const _bind$6 = order.buf;
  let _tmp$2 = 0;
  while (true) {
    const _ = _tmp$2;
    if (_ < _bind$5) {
      const code = _bind$6[_];
      const _bind$7 = _M0MPB3Map3getGsRP214layooo_2dlyers3ris9TypeCountE(counts, code);
      if (_bind$7 === undefined) {
      } else {
        const _Some = _bind$7;
        const _tc = _Some;
        _M0MPC15array5Array4pushGRP214layooo_2dlyers3ris10DiagnosticE(out, _tc);
      }
      _tmp$2 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return out;
}
function _M0FP214layooo_2dlyers3ris19summarize__by__year(doc) {
  const _bind = [];
  const counts = _M0MPB3Map3MapGiiE(new _M0TPB9ArrayViewGUiiEE(_bind, 0, 0), undefined);
  const years = new _M0TPB5ArrayGiE([], 0);
  const _bind$2 = doc.records;
  const _bind$3 = _bind$2.len;
  const _bind$4 = _bind$2.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$3) {
      const rec = _bind$4[_];
      const _bind$5 = rec.date;
      if (_bind$5 === undefined) {
      } else {
        const _Some = _bind$5;
        const _d = _Some;
        const _bind$6 = _M0MPB3Map3getGiiE(counts, _d.year);
        if (_bind$6 === undefined) {
          _M0MPB3Map3setGiiE(counts, _d.year, 1);
          _M0MPC15array5Array4pushGiE(years, _d.year);
        } else {
          const _Some$2 = _bind$6;
          const _c = _Some$2;
          _M0MPB3Map3setGiiE(counts, _d.year, _c + 1 | 0);
        }
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  _M0MPC15array5Array4sortGiE(years);
  const out = new _M0TPB5ArrayGRP214layooo_2dlyers3ris9YearCountE([], 0);
  const _bind$5 = years.len;
  const _bind$6 = years.buf;
  let _tmp$2 = 0;
  while (true) {
    const _ = _tmp$2;
    if (_ < _bind$5) {
      const y = _bind$6[_];
      const _bind$7 = _M0MPB3Map3getGiiE(counts, y);
      if (_bind$7 === undefined) {
      } else {
        const _Some = _bind$7;
        const _c = _Some;
        _M0MPC15array5Array4pushGRP214layooo_2dlyers3ris10DiagnosticE(out, new _M0TP214layooo_2dlyers3ris9YearCount(y, _c));
      }
      _tmp$2 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return out;
}
function _M0FP214layooo_2dlyers3ris19summarize__keywords(doc) {
  const _bind = [];
  const counts = _M0MPB3Map3MapGsiE(new _M0TPB9ArrayViewGUsiEE(_bind, 0, 0), undefined);
  const order = new _M0TPB5ArrayGsE([], 0);
  const _bind$2 = doc.records;
  const _bind$3 = _bind$2.len;
  const _bind$4 = _bind$2.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$3) {
      const rec = _bind$4[_];
      const _bind$5 = rec.keywords;
      const _bind$6 = _bind$5.len;
      const _bind$7 = _bind$5.buf;
      let _tmp$2 = 0;
      while (true) {
        const _$2 = _tmp$2;
        if (_$2 < _bind$6) {
          const kw = _bind$7[_$2];
          _L: {
            const key = _M0MPC16string10StringView9to__owned(_M0MPC16string10StringView9to__lower(_M0MPC16string6String4trim(kw, undefined)));
            if (key.length === 0) {
              break _L;
            }
            const _bind$8 = _M0MPB3Map3getGsiE(counts, key);
            if (_bind$8 === undefined) {
              _M0MPB3Map3setGsiE(counts, key, 1);
              _M0MPC15array5Array4pushGRP214layooo_2dlyers3ris10DiagnosticE(order, key);
            } else {
              const _Some = _bind$8;
              const _c = _Some;
              _M0MPB3Map3setGsiE(counts, key, _c + 1 | 0);
            }
            break _L;
          }
          _tmp$2 = _$2 + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const out = new _M0TPB5ArrayGRP214layooo_2dlyers3ris12KeywordCountE([], 0);
  const _bind$5 = order.len;
  const _bind$6 = order.buf;
  let _tmp$2 = 0;
  while (true) {
    const _ = _tmp$2;
    if (_ < _bind$5) {
      const k = _bind$6[_];
      const _bind$7 = _M0MPB3Map3getGsiE(counts, k);
      if (_bind$7 === undefined) {
      } else {
        const _Some = _bind$7;
        const _c = _Some;
        _M0MPC15array5Array4pushGRP214layooo_2dlyers3ris10DiagnosticE(out, new _M0TP214layooo_2dlyers3ris12KeywordCount(k, _c));
      }
      _tmp$2 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return out;
}
function _M0MP214layooo_2dlyers3ris7RefType16to__bibtex__type(self) {
  switch (self.$tag) {
    case 0: {
      return "article";
    }
    case 1: {
      return "inproceedings";
    }
    case 2: {
      return "inproceedings";
    }
    case 3: {
      return "book";
    }
    case 4: {
      return "incollection";
    }
    case 5: {
      return "phdthesis";
    }
    case 6: {
      return "techreport";
    }
    default: {
      return "misc";
    }
  }
}
function _M0MP214layooo_2dlyers3ris7RefType13to__csl__type(self) {
  switch (self.$tag) {
    case 0: {
      return "article-journal";
    }
    case 1: {
      return "paper-conference";
    }
    case 2: {
      return "paper-conference";
    }
    case 3: {
      return "book";
    }
    case 4: {
      return "chapter";
    }
    case 5: {
      return "thesis";
    }
    case 6: {
      return "report";
    }
    case 7: {
      return "webpage";
    }
    case 9: {
      return "patent";
    }
    case 10: {
      return "standard";
    }
    default: {
      return "article";
    }
  }
}
function _M0FP214layooo_2dlyers3ris16parse__ref__type(code) {
  const u = _M0MPC16string10StringView9to__owned(_M0MPC16string10StringView9to__upper(_M0MPC16string6String4trim(code, undefined)));
  switch (u) {
    case "JOUR": {
      return _M0DTP214layooo_2dlyers3ris7RefType4JOUR__;
    }
    case "CONF": {
      return _M0DTP214layooo_2dlyers3ris7RefType4CONF__;
    }
    case "CPAPER": {
      return _M0DTP214layooo_2dlyers3ris7RefType6CPAPER__;
    }
    case "BOOK": {
      return _M0DTP214layooo_2dlyers3ris7RefType4BOOK__;
    }
    case "CHAP": {
      return _M0DTP214layooo_2dlyers3ris7RefType4CHAP__;
    }
    case "THES": {
      return _M0DTP214layooo_2dlyers3ris7RefType4THES__;
    }
    case "RPRT": {
      return _M0DTP214layooo_2dlyers3ris7RefType4RPRT__;
    }
    case "ELEC": {
      return _M0DTP214layooo_2dlyers3ris7RefType4ELEC__;
    }
    case "PREPRINT": {
      return _M0DTP214layooo_2dlyers3ris7RefType8PREPRINT__;
    }
    case "PAT": {
      return _M0DTP214layooo_2dlyers3ris7RefType3PAT__;
    }
    case "STD": {
      return _M0DTP214layooo_2dlyers3ris7RefType3STD__;
    }
    case "GEN": {
      return _M0DTP214layooo_2dlyers3ris7RefType3GEN__;
    }
    default: {
      return new _M0DTP214layooo_2dlyers3ris7RefType7Unknown(u);
    }
  }
}
function _M0FP214layooo_2dlyers3ris16parse__ris__date(raw) {
  const s = _M0MPC16string10StringView9to__owned(_M0MPC16string6String4trim(raw, undefined));
  if (s.length === 0) {
    return undefined;
  }
  const parts = new _M0TPB5ArrayGsE([], 0);
  const buf = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _bind = s.length;
  let _tmp = 0;
  while (true) {
    const _string_index = _tmp;
    if (_string_index < _bind) {
      let _decoded_next_string_index;
      let _decoded_char;
      _L: {
        const _bind$2 = s.charCodeAt(_string_index);
        if (_bind$2 >= 55296 && _bind$2 <= 56319 && (_string_index + 1 | 0) < _bind) {
          const _bind$3 = s.charCodeAt(_string_index + 1 | 0);
          if (_bind$3 >= 56320 && _bind$3 <= 57343) {
            const _tmp$2 = _string_index + 2 | 0;
            const _p = (((Math.imul(_bind$2 - 55296 | 0, 1024) | 0) + _bind$3 | 0) - 56320 | 0) + 65536 | 0;
            _decoded_next_string_index = _tmp$2;
            _decoded_char = _p;
            break _L;
          } else {
            const _tmp$2 = _string_index + 1 | 0;
            const _p = _bind$2;
            _decoded_next_string_index = _tmp$2;
            _decoded_char = _p;
            break _L;
          }
        } else {
          const _tmp$2 = _string_index + 1 | 0;
          const _p = _bind$2;
          _decoded_next_string_index = _tmp$2;
          _decoded_char = _p;
          break _L;
        }
      }
      if (_decoded_char === 47 || _decoded_char === 45) {
        _M0MPC15array5Array4pushGRP214layooo_2dlyers3ris10DiagnosticE(parts, _M0MPC16string10StringView9to__owned(_M0MPC16string6String4trim(buf.val, undefined)));
        buf.val = "";
      } else {
        _M0IPB13StringBuilderPB6Logger11write__char(buf, _decoded_char);
      }
      _tmp = _decoded_next_string_index;
      continue;
    } else {
      break;
    }
  }
  _M0MPC15array5Array4pushGRP214layooo_2dlyers3ris10DiagnosticE(parts, _M0MPC16string10StringView9to__owned(_M0MPC16string6String4trim(buf.val, undefined)));
  if (parts.len === 0) {
    return undefined;
  }
  let year;
  _L: {
    _L$2: {
      if (0 >= parts.len) {
        $panic();
      }
      const _bind$2 = _M0FP214layooo_2dlyers3ris11parse__uint(parts.buf[0]);
      if (_bind$2 === undefined) {
        break _L$2;
      } else {
        const _Some = _bind$2;
        const _y = _Some;
        if (_y >= 1000 && _y <= 2199) {
          year = _y;
        } else {
          break _L$2;
        }
      }
      break _L;
    }
    return undefined;
  }
  let month;
  let _tmp$2;
  if (parts.len >= 2) {
    if (1 >= parts.len) {
      $panic();
    }
    _tmp$2 = parts.buf[1].length > 0;
  } else {
    _tmp$2 = false;
  }
  if (_tmp$2) {
    _L$2: {
      _L$3: {
        if (1 >= parts.len) {
          $panic();
        }
        const _bind$2 = _M0FP214layooo_2dlyers3ris11parse__uint(parts.buf[1]);
        if (_bind$2 === undefined) {
          break _L$3;
        } else {
          const _Some = _bind$2;
          const _m = _Some;
          if (_m >= 1 && _m <= 12) {
            month = _m;
          } else {
            break _L$3;
          }
        }
        break _L$2;
      }
      month = undefined;
    }
  } else {
    month = undefined;
  }
  let day;
  let _tmp$3;
  if (parts.len >= 3) {
    if (2 >= parts.len) {
      $panic();
    }
    _tmp$3 = parts.buf[2].length > 0;
  } else {
    _tmp$3 = false;
  }
  if (_tmp$3) {
    _L$2: {
      _L$3: {
        if (2 >= parts.len) {
          $panic();
        }
        const _bind$2 = _M0FP214layooo_2dlyers3ris11parse__uint(parts.buf[2]);
        if (_bind$2 === undefined) {
          break _L$3;
        } else {
          const _Some = _bind$2;
          const _d = _Some;
          if (_d >= 1 && _d <= 31) {
            day = _d;
          } else {
            break _L$3;
          }
        }
        break _L$2;
      }
      day = undefined;
    }
  } else {
    day = undefined;
  }
  return new _M0TP214layooo_2dlyers3ris7RisDate(year, month, day, s);
}
function _M0FP214layooo_2dlyers3ris20is__upper__or__digit(ch) {
  return ch >= 65 && ch <= 90 || ch >= 48 && ch <= 57;
}
function _M0FP214layooo_2dlyers3ris16parse__tag__line(line) {
  const chars = _M0MPC16string6String9to__array(line);
  const len = chars.len;
  if (len < 4) {
    return undefined;
  }
  let _tmp;
  if (0 >= chars.len) {
    $panic();
  }
  if (!_M0FP214layooo_2dlyers3ris20is__upper__or__digit(chars.buf[0])) {
    _tmp = true;
  } else {
    if (1 >= chars.len) {
      $panic();
    }
    _tmp = !_M0FP214layooo_2dlyers3ris20is__upper__or__digit(chars.buf[1]);
  }
  if (_tmp) {
    return undefined;
  }
  let idx = 2;
  let spaces = 0;
  while (true) {
    let _tmp$2;
    if (idx < len) {
      const _bind = idx;
      if (_bind < 0 || _bind >= chars.len) {
        $panic();
      }
      _tmp$2 = chars.buf[_bind] === 32;
    } else {
      _tmp$2 = false;
    }
    if (_tmp$2) {
      spaces = spaces + 1 | 0;
      idx = idx + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  let _tmp$2;
  if (spaces < 1) {
    _tmp$2 = true;
  } else {
    let _tmp$3;
    if (spaces > 2) {
      _tmp$3 = true;
    } else {
      let _tmp$4;
      if (idx >= len) {
        _tmp$4 = true;
      } else {
        const _bind = idx;
        if (_bind < 0 || _bind >= chars.len) {
          $panic();
        }
        _tmp$4 = chars.buf[_bind] !== 45;
      }
      _tmp$3 = _tmp$4;
    }
    _tmp$2 = _tmp$3;
  }
  if (_tmp$2) {
    return undefined;
  }
  idx = idx + 1 | 0;
  let _tmp$3;
  if (idx < len) {
    const _bind = idx;
    if (_bind < 0 || _bind >= chars.len) {
      $panic();
    }
    _tmp$3 = chars.buf[_bind] === 32;
  } else {
    _tmp$3 = false;
  }
  if (_tmp$3) {
    idx = idx + 1 | 0;
  }
  const _bind = line.length;
  const _bind$2 = _M0MPC16string6String28unsafe__clamp__start__offset(line, 0, _bind, 0);
  const _bind$3 = _M0MPC16string6String26unsafe__clamp__end__offset(line, 0, _bind$2, _bind, 2);
  const tag = _M0MPC16string10StringView9to__owned(new _M0TPC16string10StringView(line, _bind$2, _bind$3));
  let val;
  if (idx <= len) {
    const _bind$4 = idx;
    const _bind$5 = line.length;
    const _bind$6 = _M0MPC16string6String28unsafe__clamp__start__offset(line, 0, _bind$5, _bind$4);
    val = _M0MPC16string10StringView9to__owned(_M0MPC16string10StringView9trim__end(new _M0TPC16string10StringView(line, _bind$6, _bind$5), undefined));
  } else {
    val = "";
  }
  return { _0: tag, _1: val };
}
function _M0FP214layooo_2dlyers3ris12split__lines(input) {
  let cleaned;
  if (_M0MPC16string6String11has__prefix(input, _M0FP214layooo_2dlyers3ris12split__linesN6recordS1636)) {
    const _bind = input.length;
    const _bind$2 = _M0MPC16string6String28unsafe__clamp__start__offset(input, 0, _bind, 1);
    cleaned = _M0MPC16string10StringView9to__owned(new _M0TPC16string10StringView(input, _bind$2, _bind));
  } else {
    cleaned = input;
  }
  const lines = new _M0TPB5ArrayGsE([], 0);
  const buf = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const chars = _M0MPC16string6String9to__array(cleaned);
  const len = chars.len;
  let i = 0;
  while (true) {
    if (i < len) {
      const _bind = i;
      if (_bind < 0 || _bind >= chars.len) {
        $panic();
      }
      const ch = chars.buf[_bind];
      if (ch === 13) {
        _M0MPC15array5Array4pushGRP214layooo_2dlyers3ris10DiagnosticE(lines, buf.val);
        buf.val = "";
        let _tmp;
        if ((i + 1 | 0) < len) {
          const _bind$2 = i + 1 | 0;
          if (_bind$2 < 0 || _bind$2 >= chars.len) {
            $panic();
          }
          _tmp = chars.buf[_bind$2] === 10;
        } else {
          _tmp = false;
        }
        if (_tmp) {
          i = i + 2 | 0;
        } else {
          i = i + 1 | 0;
        }
      } else {
        if (ch === 10) {
          _M0MPC15array5Array4pushGRP214layooo_2dlyers3ris10DiagnosticE(lines, buf.val);
          buf.val = "";
          i = i + 1 | 0;
        } else {
          _M0IPB13StringBuilderPB6Logger11write__char(buf, ch);
          i = i + 1 | 0;
        }
      }
      continue;
    } else {
      break;
    }
  }
  _M0MPC15array5Array4pushGRP214layooo_2dlyers3ris10DiagnosticE(lines, buf.val);
  return lines;
}
function _M0MP214layooo_2dlyers3ris10RecBuilder5build(self) {
  return new _M0TP214layooo_2dlyers3ris9RisRecord(self.ref_type, self.title, self.secondary_title, self.authors, self.editors, self.date, self.journal, self.volume, self.issue, self.start_page, self.end_page, self.doi, self.issn_isbn, self.keywords, self.abstract_text, self.urls, self.publisher, self.place, self.language, self.notes, self.extra_tags, self.start_line);
}
function _M0MP214layooo_2dlyers3ris10RecBuilder3new(ref_type, start_line) {
  return new _M0TP214layooo_2dlyers3ris10RecBuilder(ref_type, "", "", new _M0TPB5ArrayGsE([], 0), new _M0TPB5ArrayGsE([], 0), undefined, "", "", "", "", "", "", new _M0TPB5ArrayGsE([], 0), new _M0TPB5ArrayGsE([], 0), "", new _M0TPB5ArrayGsE([], 0), "", "", "", new _M0TPB5ArrayGsE([], 0), new _M0TPB5ArrayGRP214layooo_2dlyers3ris8ExtraTagE([], 0), start_line, "TY");
}
function _M0FP214layooo_2dlyers3ris5parse(input) {
  const lines = _M0FP214layooo_2dlyers3ris12split__lines(input);
  const records = new _M0TPB5ArrayGRP214layooo_2dlyers3ris9RisRecordE([], 0);
  const diagnostics = new _M0TPB5ArrayGRP214layooo_2dlyers3ris10DiagnosticE([], 0);
  let cur = undefined;
  const _bind = lines.len;
  const _bind$2 = lines.buf;
  let _tmp = 0;
  while (true) {
    const idx = _tmp;
    if (idx < _bind) {
      const raw_line = _bind$2[idx];
      _L: {
        const line_no = idx + 1 | 0;
        const trimmed = _M0MPC16string10StringView9to__owned(_M0MPC16string6String4trim(raw_line, undefined));
        if (trimmed.length === 0) {
          break _L;
        }
        const _bind$3 = _M0FP214layooo_2dlyers3ris16parse__tag__line(raw_line);
        if (_bind$3 === undefined) {
          const _bind$4 = cur;
          if (_bind$4 === undefined) {
            _M0MPC15array5Array4pushGRP214layooo_2dlyers3ris10DiagnosticE(diagnostics, new _M0TP214layooo_2dlyers3ris10Diagnostic(1, "MALFORMED_LINE", line_no, `Unexpected non-RIS line outside record: ${trimmed}`));
          } else {
            const _Some = _bind$4;
            const _rb = _Some;
            _L$2: {
              _L$3: {
                _L$4: {
                  _L$5: {
                    const _bind$5 = _rb.last_tag;
                    switch (_bind$5) {
                      case "AB": {
                        break _L$5;
                      }
                      case "N2": {
                        break _L$5;
                      }
                      case "TI": {
                        break _L$3;
                      }
                      case "T1": {
                        break _L$3;
                      }
                      case "N1": {
                        if (_rb.notes.len > 0) {
                          const last_i = _rb.notes.len - 1 | 0;
                          const _bind$6 = _rb.notes;
                          const _bind$7 = _rb.notes;
                          if (last_i < 0 || last_i >= _bind$7.len) {
                            $panic();
                          }
                          const _bind$8 = `${_bind$7.buf[last_i]} ${trimmed}`;
                          if (last_i < 0 || last_i >= _bind$6.len) {
                            $panic();
                          }
                          _bind$6.buf[last_i] = _bind$8;
                        }
                        break;
                      }
                      default: {
                        _M0MPC15array5Array4pushGRP214layooo_2dlyers3ris10DiagnosticE(diagnostics, new _M0TP214layooo_2dlyers3ris10Diagnostic(1, "MALFORMED_LINE", line_no, `Line does not match RIS 'XX  - value' syntax: ${trimmed}`));
                      }
                    }
                    break _L$4;
                  }
                  _rb.abstract_text = `${_rb.abstract_text} ${trimmed}`;
                }
                break _L$2;
              }
              _rb.title = `${_rb.title} ${trimmed}`;
            }
          }
        } else {
          const _Some = _bind$3;
          const _x = _Some;
          const _tag = _x._0;
          const _val = _x._1;
          if (_tag === "TY") {
            const _bind$4 = cur;
            if (_bind$4 === undefined) {
            } else {
              const _Some$2 = _bind$4;
              const _prev = _Some$2;
              _M0MPC15array5Array4pushGRP214layooo_2dlyers3ris10DiagnosticE(diagnostics, new _M0TP214layooo_2dlyers3ris10Diagnostic(1, "UNTERMINATED_RECORD", _prev.start_line, `RIS record starting at line ${_M0MPC13int3Int18to__string_2einner(_prev.start_line, 10)} was not closed with 'ER  -' before next 'TY'.`));
              _M0MPC15array5Array4pushGRP214layooo_2dlyers3ris10DiagnosticE(records, _M0MP214layooo_2dlyers3ris10RecBuilder5build(_prev));
            }
            cur = _M0MP214layooo_2dlyers3ris10RecBuilder3new(_M0FP214layooo_2dlyers3ris16parse__ref__type(_val), line_no);
          } else {
            if (_tag === "ER") {
              const _bind$4 = cur;
              if (_bind$4 === undefined) {
                _M0MPC15array5Array4pushGRP214layooo_2dlyers3ris10DiagnosticE(diagnostics, new _M0TP214layooo_2dlyers3ris10Diagnostic(1, "STRAY_END_RECORD", line_no, "Encountered 'ER  -' with no active RIS record."));
              } else {
                const _Some$2 = _bind$4;
                const _prev = _Some$2;
                _M0MPC15array5Array4pushGRP214layooo_2dlyers3ris10DiagnosticE(records, _M0MP214layooo_2dlyers3ris10RecBuilder5build(_prev));
                cur = undefined;
              }
            } else {
              const _bind$4 = cur;
              let rb;
              if (_bind$4 === undefined) {
                _M0MPC15array5Array4pushGRP214layooo_2dlyers3ris10DiagnosticE(diagnostics, new _M0TP214layooo_2dlyers3ris10Diagnostic(0, "MISSING_TY_HEADER", line_no, `Tag '${_tag}' appeared before any 'TY  -' header; assuming GEN.`));
                const fresh = _M0MP214layooo_2dlyers3ris10RecBuilder3new(_M0DTP214layooo_2dlyers3ris7RefType3GEN__, line_no);
                cur = fresh;
                rb = fresh;
              } else {
                const _Some$2 = _bind$4;
                rb = _Some$2;
              }
              rb.last_tag = _tag;
              _L$2: {
                _L$3: {
                  _L$4: {
                    _L$5: {
                      _L$6: {
                        _L$7: {
                          _L$8: {
                            _L$9: {
                              _L$10: {
                                _L$11: {
                                  _L$12: {
                                    _L$13: {
                                      _L$14: {
                                        _L$15: {
                                          switch (_tag) {
                                            case "TI": {
                                              break _L$15;
                                            }
                                            case "T1": {
                                              break _L$15;
                                            }
                                            case "T2": {
                                              if (rb.secondary_title.length === 0) {
                                                rb.secondary_title = _val;
                                              }
                                              if (rb.journal.length === 0 && _M0IP214layooo_2dlyers3ris7RefTypePB2Eq5equal(rb.ref_type, _M0DTP214layooo_2dlyers3ris7RefType4JOUR__)) {
                                                rb.journal = _val;
                                              }
                                              break;
                                            }
                                            case "JO": {
                                              break _L$13;
                                            }
                                            case "JF": {
                                              break _L$13;
                                            }
                                            case "JA": {
                                              break _L$13;
                                            }
                                            case "AU": {
                                              break _L$11;
                                            }
                                            case "A1": {
                                              break _L$11;
                                            }
                                            case "ED": {
                                              break _L$9;
                                            }
                                            case "A2": {
                                              break _L$9;
                                            }
                                            case "PY": {
                                              break _L$7;
                                            }
                                            case "Y1": {
                                              break _L$7;
                                            }
                                            case "DA": {
                                              break _L$7;
                                            }
                                            case "VL": {
                                              rb.volume = _val;
                                              break;
                                            }
                                            case "IS": {
                                              rb.issue = _val;
                                              break;
                                            }
                                            case "SP": {
                                              rb.start_page = _val;
                                              break;
                                            }
                                            case "EP": {
                                              rb.end_page = _val;
                                              break;
                                            }
                                            case "DO": {
                                              rb.doi = _val;
                                              break;
                                            }
                                            case "SN": {
                                              if (_val.length > 0) {
                                                _M0MPC15array5Array4pushGRP214layooo_2dlyers3ris10DiagnosticE(rb.issn_isbn, _val);
                                              }
                                              break;
                                            }
                                            case "KW": {
                                              if (_val.length > 0) {
                                                _M0MPC15array5Array4pushGRP214layooo_2dlyers3ris10DiagnosticE(rb.keywords, _val);
                                              }
                                              break;
                                            }
                                            case "AB": {
                                              break _L$5;
                                            }
                                            case "N2": {
                                              break _L$5;
                                            }
                                            case "UR": {
                                              break _L$3;
                                            }
                                            case "L1": {
                                              break _L$3;
                                            }
                                            case "PB": {
                                              rb.publisher = _val;
                                              break;
                                            }
                                            case "CY": {
                                              rb.place = _val;
                                              break;
                                            }
                                            case "LA": {
                                              rb.language = _val;
                                              break;
                                            }
                                            case "N1": {
                                              if (_val.length > 0) {
                                                _M0MPC15array5Array4pushGRP214layooo_2dlyers3ris10DiagnosticE(rb.notes, _val);
                                              }
                                              break;
                                            }
                                            default: {
                                              _M0MPC15array5Array4pushGRP214layooo_2dlyers3ris10DiagnosticE(rb.extra_tags, new _M0TP214layooo_2dlyers3ris8ExtraTag(_tag, _val, line_no));
                                            }
                                          }
                                          break _L$14;
                                        }
                                        if (rb.title.length === 0) {
                                          rb.title = _val;
                                        } else {
                                          rb.title = `${rb.title} ${_val}`;
                                        }
                                      }
                                      break _L$12;
                                    }
                                    if (rb.journal.length === 0) {
                                      rb.journal = _val;
                                    }
                                  }
                                  break _L$10;
                                }
                                if (_val.length > 0) {
                                  _M0MPC15array5Array4pushGRP214layooo_2dlyers3ris10DiagnosticE(rb.authors, _val);
                                }
                              }
                              break _L$8;
                            }
                            if (_val.length > 0) {
                              _M0MPC15array5Array4pushGRP214layooo_2dlyers3ris10DiagnosticE(rb.editors, _val);
                            }
                          }
                          break _L$6;
                        }
                        const _bind$5 = rb.date;
                        if (_bind$5 === undefined) {
                          const _bind$6 = _M0FP214layooo_2dlyers3ris16parse__ris__date(_val);
                          if (_bind$6 === undefined) {
                            _M0MPC15array5Array4pushGRP214layooo_2dlyers3ris10DiagnosticE(diagnostics, new _M0TP214layooo_2dlyers3ris10Diagnostic(0, "INVALID_DATE", line_no, `Invalid RIS date in ${_tag}: ${_val}`));
                          } else {
                            const _Some$2 = _bind$6;
                            const _d = _Some$2;
                            rb.date = _d;
                          }
                        }
                      }
                      break _L$4;
                    }
                    if (rb.abstract_text.length === 0) {
                      rb.abstract_text = _val;
                    } else {
                      rb.abstract_text = `${rb.abstract_text}\n${_val}`;
                    }
                  }
                  break _L$2;
                }
                if (_val.length > 0) {
                  _M0MPC15array5Array4pushGRP214layooo_2dlyers3ris10DiagnosticE(rb.urls, _val);
                }
              }
            }
          }
        }
        break _L;
      }
      _tmp = idx + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _bind$3 = cur;
  if (_bind$3 === undefined) {
  } else {
    const _Some = _bind$3;
    const _prev = _Some;
    _M0MPC15array5Array4pushGRP214layooo_2dlyers3ris10DiagnosticE(diagnostics, new _M0TP214layooo_2dlyers3ris10Diagnostic(1, "UNTERMINATED_RECORD", _prev.start_line, "RIS record at end of file was not terminated with 'ER  -'."));
    _M0MPC15array5Array4pushGRP214layooo_2dlyers3ris10DiagnosticE(records, _M0MP214layooo_2dlyers3ris10RecBuilder5build(_prev));
  }
  return new _M0TP214layooo_2dlyers3ris11ParseResult(new _M0TP214layooo_2dlyers3ris11RisDocument(records), diagnostics);
}
function _M0FP214layooo_2dlyers3ris20parse__and__validate(input) {
  const res = _M0FP214layooo_2dlyers3ris5parse(input);
  const val_diags = _M0FP214layooo_2dlyers3ris8validate(res.document);
  const all_diags = new _M0TPB5ArrayGRP214layooo_2dlyers3ris10DiagnosticE([], 0);
  const _bind = res.diagnostics;
  const _bind$2 = _bind.len;
  const _bind$3 = _bind.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$2) {
      const d = _bind$3[_];
      _M0MPC15array5Array4pushGRP214layooo_2dlyers3ris10DiagnosticE(all_diags, d);
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _bind$4 = val_diags.len;
  const _bind$5 = val_diags.buf;
  let _tmp$2 = 0;
  while (true) {
    const _ = _tmp$2;
    if (_ < _bind$4) {
      const d = _bind$5[_];
      _M0MPC15array5Array4pushGRP214layooo_2dlyers3ris10DiagnosticE(all_diags, d);
      _tmp$2 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return new _M0TP214layooo_2dlyers3ris11ParseResult(res.document, all_diags);
}
function _M0MP214layooo_2dlyers3ris11RisDocument5stats(self) {
  const _bind = [];
  const authors = _M0MPB3Map3MapGsbE(new _M0TPB9ArrayViewGUsbEE(_bind, 0, 0), undefined);
  let with_doi = 0;
  let with_abs = 0;
  let min_yr = undefined;
  let max_yr = undefined;
  const _bind$2 = self.records;
  const _bind$3 = _bind$2.len;
  const _bind$4 = _bind$2.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$3) {
      const rec = _bind$4[_];
      const _bind$5 = _M0MPC16string6String4trim(rec.doi, undefined);
      if ((_bind$5.end - _bind$5.start | 0) > 0) {
        with_doi = with_doi + 1 | 0;
      }
      const _bind$6 = _M0MPC16string6String4trim(rec.abstract_text, undefined);
      if ((_bind$6.end - _bind$6.start | 0) > 0) {
        with_abs = with_abs + 1 | 0;
      }
      const _bind$7 = rec.authors;
      const _bind$8 = _bind$7.len;
      const _bind$9 = _bind$7.buf;
      let _tmp$2 = 0;
      while (true) {
        const _$2 = _tmp$2;
        if (_$2 < _bind$8) {
          const a = _bind$9[_$2];
          const key = _M0MPC16string10StringView9to__owned(_M0MPC16string10StringView9to__lower(_M0MPC16string6String4trim(a, undefined)));
          if (key.length > 0) {
            _M0MPB3Map3setGsbE(authors, key, true);
          }
          _tmp$2 = _$2 + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      const _bind$10 = rec.date;
      if (_bind$10 === undefined) {
      } else {
        const _Some = _bind$10;
        const _d = _Some;
        const _bind$11 = min_yr;
        let _tmp$3;
        if (_bind$11 === undefined) {
          _tmp$3 = _d.year;
        } else {
          const _Some$2 = _bind$11;
          const _cur = _Some$2;
          _tmp$3 = _d.year < _cur ? _d.year : _cur;
        }
        min_yr = _tmp$3;
        const _bind$12 = max_yr;
        let _tmp$4;
        if (_bind$12 === undefined) {
          _tmp$4 = _d.year;
        } else {
          const _Some$2 = _bind$12;
          const _cur = _Some$2;
          _tmp$4 = _d.year > _cur ? _d.year : _cur;
        }
        max_yr = _tmp$4;
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return new _M0TP214layooo_2dlyers3ris17BibliographyStats(self.records.len, with_doi, with_abs, authors.size, min_yr, max_yr);
}
function _M0FP214layooo_2dlyers3ris11format__ris(doc) {
  const out = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _bind = doc.records;
  const _bind$2 = _bind.len;
  const _bind$3 = _bind.buf;
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < _bind$2) {
      const rec = _bind$3[i];
      if (i > 0) {
        _M0IPB13StringBuilderPB6Logger11write__char(out, 10);
      }
      const _p = `TY  - ${_M0MP214layooo_2dlyers3ris7RefType8to__code(rec.ref_type)}\n`;
      out.val = `${out.val}${_p}`;
      if (rec.title.length > 0) {
        const _p$2 = `TI  - ${rec.title}\n`;
        out.val = `${out.val}${_p$2}`;
      }
      if (rec.secondary_title.length > 0) {
        const _p$2 = `T2  - ${rec.secondary_title}\n`;
        out.val = `${out.val}${_p$2}`;
      }
      const _bind$4 = rec.authors;
      const _bind$5 = _bind$4.len;
      const _bind$6 = _bind$4.buf;
      let _tmp$2 = 0;
      while (true) {
        const _ = _tmp$2;
        if (_ < _bind$5) {
          const a = _bind$6[_];
          const _p$2 = `AU  - ${a}\n`;
          out.val = `${out.val}${_p$2}`;
          _tmp$2 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      const _bind$7 = rec.editors;
      const _bind$8 = _bind$7.len;
      const _bind$9 = _bind$7.buf;
      let _tmp$3 = 0;
      while (true) {
        const _ = _tmp$3;
        if (_ < _bind$8) {
          const e = _bind$9[_];
          const _p$2 = `ED  - ${e}\n`;
          out.val = `${out.val}${_p$2}`;
          _tmp$3 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      const _bind$10 = rec.date;
      if (_bind$10 === undefined) {
      } else {
        const _Some = _bind$10;
        const _d = _Some;
        const _p$2 = `PY  - ${_d.raw}\n`;
        out.val = `${out.val}${_p$2}`;
      }
      if (rec.journal.length > 0) {
        const _p$2 = `JO  - ${rec.journal}\n`;
        out.val = `${out.val}${_p$2}`;
      }
      if (rec.volume.length > 0) {
        const _p$2 = `VL  - ${rec.volume}\n`;
        out.val = `${out.val}${_p$2}`;
      }
      if (rec.issue.length > 0) {
        const _p$2 = `IS  - ${rec.issue}\n`;
        out.val = `${out.val}${_p$2}`;
      }
      if (rec.start_page.length > 0) {
        const _p$2 = `SP  - ${rec.start_page}\n`;
        out.val = `${out.val}${_p$2}`;
      }
      if (rec.end_page.length > 0) {
        const _p$2 = `EP  - ${rec.end_page}\n`;
        out.val = `${out.val}${_p$2}`;
      }
      if (rec.doi.length > 0) {
        const _p$2 = `DO  - ${rec.doi}\n`;
        out.val = `${out.val}${_p$2}`;
      }
      const _bind$11 = rec.issn_isbn;
      const _bind$12 = _bind$11.len;
      const _bind$13 = _bind$11.buf;
      let _tmp$4 = 0;
      while (true) {
        const _ = _tmp$4;
        if (_ < _bind$12) {
          const sn = _bind$13[_];
          const _p$2 = `SN  - ${sn}\n`;
          out.val = `${out.val}${_p$2}`;
          _tmp$4 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      const _bind$14 = rec.keywords;
      const _bind$15 = _bind$14.len;
      const _bind$16 = _bind$14.buf;
      let _tmp$5 = 0;
      while (true) {
        const _ = _tmp$5;
        if (_ < _bind$15) {
          const kw = _bind$16[_];
          const _p$2 = `KW  - ${kw}\n`;
          out.val = `${out.val}${_p$2}`;
          _tmp$5 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      if (rec.abstract_text.length > 0) {
        const _p$2 = `AB  - ${rec.abstract_text}\n`;
        out.val = `${out.val}${_p$2}`;
      }
      const _bind$17 = rec.urls;
      const _bind$18 = _bind$17.len;
      const _bind$19 = _bind$17.buf;
      let _tmp$6 = 0;
      while (true) {
        const _ = _tmp$6;
        if (_ < _bind$18) {
          const u = _bind$19[_];
          const _p$2 = `UR  - ${u}\n`;
          out.val = `${out.val}${_p$2}`;
          _tmp$6 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      if (rec.publisher.length > 0) {
        const _p$2 = `PB  - ${rec.publisher}\n`;
        out.val = `${out.val}${_p$2}`;
      }
      if (rec.place.length > 0) {
        const _p$2 = `CY  - ${rec.place}\n`;
        out.val = `${out.val}${_p$2}`;
      }
      if (rec.language.length > 0) {
        const _p$2 = `LA  - ${rec.language}\n`;
        out.val = `${out.val}${_p$2}`;
      }
      const _bind$20 = rec.notes;
      const _bind$21 = _bind$20.len;
      const _bind$22 = _bind$20.buf;
      let _tmp$7 = 0;
      while (true) {
        const _ = _tmp$7;
        if (_ < _bind$21) {
          const n = _bind$22[_];
          const _p$2 = `N1  - ${n}\n`;
          out.val = `${out.val}${_p$2}`;
          _tmp$7 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      const _bind$23 = rec.extra_tags;
      const _bind$24 = _bind$23.len;
      const _bind$25 = _bind$23.buf;
      let _tmp$8 = 0;
      while (true) {
        const _ = _tmp$8;
        if (_ < _bind$24) {
          const ex = _bind$25[_];
          const _p$2 = `${ex.tag}  - ${ex.value}\n`;
          out.val = `${out.val}${_p$2}`;
          _tmp$8 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      const _p$2 = "ER  - \n";
      out.val = `${out.val}${_p$2}`;
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return out.val;
}
function _M0FP214layooo_2dlyers3ris18first__word__ascii(s) {
  const buf = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _bind = _M0MPC16string6String9to__lower(s);
  const _bind$2 = _bind.length;
  let _tmp = 0;
  while (true) {
    const _string_index = _tmp;
    if (_string_index < _bind$2) {
      let _decoded_next_string_index;
      let _decoded_char;
      _L: {
        const _bind$3 = _bind.charCodeAt(_string_index);
        if (_bind$3 >= 55296 && _bind$3 <= 56319 && (_string_index + 1 | 0) < _bind$2) {
          const _bind$4 = _bind.charCodeAt(_string_index + 1 | 0);
          if (_bind$4 >= 56320 && _bind$4 <= 57343) {
            const _tmp$2 = _string_index + 2 | 0;
            const _p = (((Math.imul(_bind$3 - 55296 | 0, 1024) | 0) + _bind$4 | 0) - 56320 | 0) + 65536 | 0;
            _decoded_next_string_index = _tmp$2;
            _decoded_char = _p;
            break _L;
          } else {
            const _tmp$2 = _string_index + 1 | 0;
            const _p = _bind$3;
            _decoded_next_string_index = _tmp$2;
            _decoded_char = _p;
            break _L;
          }
        } else {
          const _tmp$2 = _string_index + 1 | 0;
          const _p = _bind$3;
          _decoded_next_string_index = _tmp$2;
          _decoded_char = _p;
          break _L;
        }
      }
      if (_decoded_char >= 97 && _decoded_char <= 122 || _decoded_char >= 48 && _decoded_char <= 57) {
        _M0IPB13StringBuilderPB6Logger11write__char(buf, _decoded_char);
      } else {
        if (buf.val.length > 0) {
          break;
        }
      }
      _tmp = _decoded_next_string_index;
      continue;
    } else {
      break;
    }
  }
  const res = buf.val;
  return res.length === 0 ? "ref" : res;
}
function _M0FP214layooo_2dlyers3ris19generate__cite__key(rec, idx) {
  let author_part;
  if (rec.authors.len > 0) {
    const _bind = rec.authors;
    if (0 >= _bind.len) {
      $panic();
    }
    author_part = _M0FP214layooo_2dlyers3ris18first__word__ascii(_bind.buf[0]);
  } else {
    author_part = "anon";
  }
  const _bind = rec.date;
  let year_part;
  if (_bind === undefined) {
    year_part = "nd";
  } else {
    const _Some = _bind;
    const _d = _Some;
    year_part = _M0MPC13int3Int18to__string_2einner(_d.year, 10);
  }
  const title_part = _M0FP214layooo_2dlyers3ris18first__word__ascii(rec.title);
  return `${author_part}${year_part}${title_part}${_M0MPC13int3Int18to__string_2einner(idx + 1 | 0, 10)}`;
}
function _M0FP214layooo_2dlyers3ris13join__strings(items, sep) {
  const buf = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _bind = items.len;
  const _bind$2 = items.buf;
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < _bind) {
      const s = _bind$2[i];
      if (i > 0) {
        buf.val = `${buf.val}${sep}`;
      }
      buf.val = `${buf.val}${s}`;
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return buf.val;
}
function _M0FP214layooo_2dlyers3ris10to__bibtex(doc) {
  const out = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _bind = doc.records;
  const _bind$2 = _bind.len;
  const _bind$3 = _bind.buf;
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < _bind$2) {
      const rec = _bind$3[i];
      if (i > 0) {
        _M0IPB13StringBuilderPB6Logger11write__char(out, 10);
      }
      const key = _M0FP214layooo_2dlyers3ris19generate__cite__key(rec, i);
      const _p = `@${_M0MP214layooo_2dlyers3ris7RefType16to__bibtex__type(rec.ref_type)}{${key},\n`;
      out.val = `${out.val}${_p}`;
      if (rec.title.length > 0) {
        const _p$2 = `  title = {${rec.title}},\n`;
        out.val = `${out.val}${_p$2}`;
      }
      if (rec.authors.len > 0) {
        const _p$2 = `  author = {${_M0FP214layooo_2dlyers3ris13join__strings(rec.authors, " and ")}},\n`;
        out.val = `${out.val}${_p$2}`;
      }
      if (rec.editors.len > 0) {
        const _p$2 = `  editor = {${_M0FP214layooo_2dlyers3ris13join__strings(rec.editors, " and ")}},\n`;
        out.val = `${out.val}${_p$2}`;
      }
      const _bind$4 = rec.date;
      if (_bind$4 === undefined) {
      } else {
        const _Some = _bind$4;
        const _d = _Some;
        const _p$2 = `  year = {${_M0MPC13int3Int18to__string_2einner(_d.year, 10)}},\n`;
        out.val = `${out.val}${_p$2}`;
      }
      if (rec.journal.length > 0) {
        const _bind$5 = rec.ref_type;
        let field;
        switch (_bind$5.$tag) {
          case 1: {
            field = "booktitle";
            break;
          }
          case 2: {
            field = "booktitle";
            break;
          }
          default: {
            field = "journal";
          }
        }
        const _p$2 = `  ${field} = {${rec.journal}},\n`;
        out.val = `${out.val}${_p$2}`;
      } else {
        if (rec.secondary_title.length > 0) {
          const _p$2 = `  booktitle = {${rec.secondary_title}},\n`;
          out.val = `${out.val}${_p$2}`;
        }
      }
      if (rec.volume.length > 0) {
        const _p$2 = `  volume = {${rec.volume}},\n`;
        out.val = `${out.val}${_p$2}`;
      }
      if (rec.issue.length > 0) {
        const _p$2 = `  number = {${rec.issue}},\n`;
        out.val = `${out.val}${_p$2}`;
      }
      if (rec.start_page.length > 0 && rec.end_page.length > 0) {
        const _p$2 = `  pages = {${rec.start_page}--${rec.end_page}},\n`;
        out.val = `${out.val}${_p$2}`;
      } else {
        if (rec.start_page.length > 0) {
          const _p$2 = `  pages = {${rec.start_page}},\n`;
          out.val = `${out.val}${_p$2}`;
        }
      }
      if (rec.doi.length > 0) {
        const _p$2 = `  doi = {${_M0FP214layooo_2dlyers3ris14normalize__doi(rec.doi)}},\n`;
        out.val = `${out.val}${_p$2}`;
      }
      if (rec.publisher.length > 0) {
        const _p$2 = `  publisher = {${rec.publisher}},\n`;
        out.val = `${out.val}${_p$2}`;
      }
      if (rec.urls.len > 0) {
        const _bind$5 = rec.urls;
        if (0 >= _bind$5.len) {
          $panic();
        }
        const _p$2 = `  url = {${_bind$5.buf[0]}},\n`;
        out.val = `${out.val}${_p$2}`;
      }
      if (rec.keywords.len > 0) {
        const _p$2 = `  keywords = {${_M0FP214layooo_2dlyers3ris13join__strings(rec.keywords, ", ")}},\n`;
        out.val = `${out.val}${_p$2}`;
      }
      const _p$2 = "}\n";
      out.val = `${out.val}${_p$2}`;
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return out.val;
}
function _M0FP214layooo_2dlyers3ris12json__escape(s) {
  const buf = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  _M0IPB13StringBuilderPB6Logger11write__char(buf, 34);
  const _bind = s.length;
  let _tmp = 0;
  while (true) {
    const _string_index = _tmp;
    if (_string_index < _bind) {
      let _decoded_next_string_index;
      let _decoded_char;
      _L: {
        const _bind$2 = s.charCodeAt(_string_index);
        if (_bind$2 >= 55296 && _bind$2 <= 56319 && (_string_index + 1 | 0) < _bind) {
          const _bind$3 = s.charCodeAt(_string_index + 1 | 0);
          if (_bind$3 >= 56320 && _bind$3 <= 57343) {
            const _tmp$2 = _string_index + 2 | 0;
            const _p = (((Math.imul(_bind$2 - 55296 | 0, 1024) | 0) + _bind$3 | 0) - 56320 | 0) + 65536 | 0;
            _decoded_next_string_index = _tmp$2;
            _decoded_char = _p;
            break _L;
          } else {
            const _tmp$2 = _string_index + 1 | 0;
            const _p = _bind$2;
            _decoded_next_string_index = _tmp$2;
            _decoded_char = _p;
            break _L;
          }
        } else {
          const _tmp$2 = _string_index + 1 | 0;
          const _p = _bind$2;
          _decoded_next_string_index = _tmp$2;
          _decoded_char = _p;
          break _L;
        }
      }
      switch (_decoded_char) {
        case 34: {
          const _p = "\\\"";
          buf.val = `${buf.val}${_p}`;
          break;
        }
        case 92: {
          const _p$2 = "\\\\";
          buf.val = `${buf.val}${_p$2}`;
          break;
        }
        case 10: {
          const _p$3 = "\\n";
          buf.val = `${buf.val}${_p$3}`;
          break;
        }
        case 13: {
          const _p$4 = "\\r";
          buf.val = `${buf.val}${_p$4}`;
          break;
        }
        case 9: {
          const _p$5 = "\\t";
          buf.val = `${buf.val}${_p$5}`;
          break;
        }
        default: {
          _M0IPB13StringBuilderPB6Logger11write__char(buf, _decoded_char);
        }
      }
      _tmp = _decoded_next_string_index;
      continue;
    } else {
      break;
    }
  }
  _M0IPB13StringBuilderPB6Logger11write__char(buf, 34);
  return buf.val;
}
function _M0FP214layooo_2dlyers3ris19format__csl__author(raw) {
  const parts = new _M0TPB5ArrayGsE([], 0);
  const buf = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  let split_done = false;
  const _bind = raw.length;
  let _tmp = 0;
  while (true) {
    const _string_index = _tmp;
    if (_string_index < _bind) {
      let _decoded_next_string_index;
      let _decoded_char;
      _L: {
        const _bind$2 = raw.charCodeAt(_string_index);
        if (_bind$2 >= 55296 && _bind$2 <= 56319 && (_string_index + 1 | 0) < _bind) {
          const _bind$3 = raw.charCodeAt(_string_index + 1 | 0);
          if (_bind$3 >= 56320 && _bind$3 <= 57343) {
            const _tmp$2 = _string_index + 2 | 0;
            const _p = (((Math.imul(_bind$2 - 55296 | 0, 1024) | 0) + _bind$3 | 0) - 56320 | 0) + 65536 | 0;
            _decoded_next_string_index = _tmp$2;
            _decoded_char = _p;
            break _L;
          } else {
            const _tmp$2 = _string_index + 1 | 0;
            const _p = _bind$2;
            _decoded_next_string_index = _tmp$2;
            _decoded_char = _p;
            break _L;
          }
        } else {
          const _tmp$2 = _string_index + 1 | 0;
          const _p = _bind$2;
          _decoded_next_string_index = _tmp$2;
          _decoded_char = _p;
          break _L;
        }
      }
      if (_decoded_char === 44 && !split_done) {
        _M0MPC15array5Array4pushGRP214layooo_2dlyers3ris10DiagnosticE(parts, _M0MPC16string10StringView9to__owned(_M0MPC16string6String4trim(buf.val, undefined)));
        buf.val = "";
        split_done = true;
      } else {
        _M0IPB13StringBuilderPB6Logger11write__char(buf, _decoded_char);
      }
      _tmp = _decoded_next_string_index;
      continue;
    } else {
      break;
    }
  }
  _M0MPC15array5Array4pushGRP214layooo_2dlyers3ris10DiagnosticE(parts, _M0MPC16string10StringView9to__owned(_M0MPC16string6String4trim(buf.val, undefined)));
  let _tmp$2;
  if (parts.len === 2) {
    if (1 >= parts.len) {
      $panic();
    }
    _tmp$2 = parts.buf[1].length > 0;
  } else {
    _tmp$2 = false;
  }
  if (_tmp$2) {
    if (0 >= parts.len) {
      $panic();
    }
    const _tmp$3 = _M0FP214layooo_2dlyers3ris12json__escape(parts.buf[0]);
    if (1 >= parts.len) {
      $panic();
    }
    return `{\"family\":${_tmp$3},\"given\":${_M0FP214layooo_2dlyers3ris12json__escape(parts.buf[1])}}`;
  } else {
    return `{\"literal\":${_M0FP214layooo_2dlyers3ris12json__escape(_M0MPC16string10StringView9to__owned(_M0MPC16string6String4trim(raw, undefined)))}}`;
  }
}
function _M0FP214layooo_2dlyers3ris13to__csl__json(doc) {
  const out = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  _M0IPB13StringBuilderPB6Logger11write__char(out, 91);
  const _bind = doc.records;
  const _bind$2 = _bind.len;
  const _bind$3 = _bind.buf;
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < _bind$2) {
      const rec = _bind$3[i];
      if (i > 0) {
        _M0IPB13StringBuilderPB6Logger11write__char(out, 44);
      }
      const id = _M0FP214layooo_2dlyers3ris19generate__cite__key(rec, i);
      const _p = "{\"id\":";
      out.val = `${out.val}${_p}`;
      const _p$2 = _M0FP214layooo_2dlyers3ris12json__escape(id);
      out.val = `${out.val}${_p$2}`;
      const _p$3 = ",\"type\":";
      out.val = `${out.val}${_p$3}`;
      const _p$4 = _M0FP214layooo_2dlyers3ris12json__escape(_M0MP214layooo_2dlyers3ris7RefType13to__csl__type(rec.ref_type));
      out.val = `${out.val}${_p$4}`;
      if (rec.title.length > 0) {
        const _p$5 = ",\"title\":";
        out.val = `${out.val}${_p$5}`;
        const _p$6 = _M0FP214layooo_2dlyers3ris12json__escape(rec.title);
        out.val = `${out.val}${_p$6}`;
      }
      if (rec.authors.len > 0) {
        const _p$5 = ",\"author\":[";
        out.val = `${out.val}${_p$5}`;
        const _bind$4 = rec.authors;
        const _bind$5 = _bind$4.len;
        const _bind$6 = _bind$4.buf;
        let _tmp$2 = 0;
        while (true) {
          const j = _tmp$2;
          if (j < _bind$5) {
            const a = _bind$6[j];
            if (j > 0) {
              _M0IPB13StringBuilderPB6Logger11write__char(out, 44);
            }
            const _p$6 = _M0FP214layooo_2dlyers3ris19format__csl__author(a);
            out.val = `${out.val}${_p$6}`;
            _tmp$2 = j + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        _M0IPB13StringBuilderPB6Logger11write__char(out, 93);
      }
      const _bind$4 = rec.date;
      if (_bind$4 === undefined) {
      } else {
        const _Some = _bind$4;
        const _d = _Some;
        const _p$5 = ",\"issued\":{\"date-parts\":[[";
        out.val = `${out.val}${_p$5}`;
        const _p$6 = _M0MPC13int3Int18to__string_2einner(_d.year, 10);
        out.val = `${out.val}${_p$6}`;
        const _bind$5 = _d.month;
        if (_bind$5 === undefined) {
        } else {
          const _Some$2 = _bind$5;
          const _m = _Some$2;
          _M0IPB13StringBuilderPB6Logger11write__char(out, 44);
          const _p$7 = _M0MPC13int3Int18to__string_2einner(_m, 10);
          out.val = `${out.val}${_p$7}`;
          const _bind$6 = _d.day;
          if (_bind$6 === undefined) {
          } else {
            const _Some$3 = _bind$6;
            const _day = _Some$3;
            _M0IPB13StringBuilderPB6Logger11write__char(out, 44);
            const _p$8 = _M0MPC13int3Int18to__string_2einner(_day, 10);
            out.val = `${out.val}${_p$8}`;
          }
        }
        const _p$7 = "]]}";
        out.val = `${out.val}${_p$7}`;
      }
      const container = rec.journal.length > 0 ? rec.journal : rec.secondary_title;
      if (container.length > 0) {
        const _p$5 = ",\"container-title\":";
        out.val = `${out.val}${_p$5}`;
        const _p$6 = _M0FP214layooo_2dlyers3ris12json__escape(container);
        out.val = `${out.val}${_p$6}`;
      }
      if (rec.volume.length > 0) {
        const _p$5 = ",\"volume\":";
        out.val = `${out.val}${_p$5}`;
        const _p$6 = _M0FP214layooo_2dlyers3ris12json__escape(rec.volume);
        out.val = `${out.val}${_p$6}`;
      }
      if (rec.issue.length > 0) {
        const _p$5 = ",\"issue\":";
        out.val = `${out.val}${_p$5}`;
        const _p$6 = _M0FP214layooo_2dlyers3ris12json__escape(rec.issue);
        out.val = `${out.val}${_p$6}`;
      }
      if (rec.start_page.length > 0 && rec.end_page.length > 0) {
        const _p$5 = ",\"page\":";
        out.val = `${out.val}${_p$5}`;
        const _p$6 = _M0FP214layooo_2dlyers3ris12json__escape(`${rec.start_page}-${rec.end_page}`);
        out.val = `${out.val}${_p$6}`;
      } else {
        if (rec.start_page.length > 0) {
          const _p$5 = ",\"page\":";
          out.val = `${out.val}${_p$5}`;
          const _p$6 = _M0FP214layooo_2dlyers3ris12json__escape(rec.start_page);
          out.val = `${out.val}${_p$6}`;
        }
      }
      if (rec.doi.length > 0) {
        const _p$5 = ",\"DOI\":";
        out.val = `${out.val}${_p$5}`;
        const _p$6 = _M0FP214layooo_2dlyers3ris12json__escape(_M0FP214layooo_2dlyers3ris14normalize__doi(rec.doi));
        out.val = `${out.val}${_p$6}`;
      }
      if (rec.publisher.length > 0) {
        const _p$5 = ",\"publisher\":";
        out.val = `${out.val}${_p$5}`;
        const _p$6 = _M0FP214layooo_2dlyers3ris12json__escape(rec.publisher);
        out.val = `${out.val}${_p$6}`;
      }
      _M0IPB13StringBuilderPB6Logger11write__char(out, 125);
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  _M0IPB13StringBuilderPB6Logger11write__char(out, 93);
  return out.val;
}
function _M0FP214layooo_2dlyers3ris11csv__escape(field) {
  let needs_quote = false;
  const _bind = field.length;
  let _tmp = 0;
  while (true) {
    const _string_index = _tmp;
    if (_string_index < _bind) {
      let _decoded_next_string_index;
      let _decoded_char;
      _L: {
        const _bind$2 = field.charCodeAt(_string_index);
        if (_bind$2 >= 55296 && _bind$2 <= 56319 && (_string_index + 1 | 0) < _bind) {
          const _bind$3 = field.charCodeAt(_string_index + 1 | 0);
          if (_bind$3 >= 56320 && _bind$3 <= 57343) {
            const _tmp$2 = _string_index + 2 | 0;
            const _p = (((Math.imul(_bind$2 - 55296 | 0, 1024) | 0) + _bind$3 | 0) - 56320 | 0) + 65536 | 0;
            _decoded_next_string_index = _tmp$2;
            _decoded_char = _p;
            break _L;
          } else {
            const _tmp$2 = _string_index + 1 | 0;
            const _p = _bind$2;
            _decoded_next_string_index = _tmp$2;
            _decoded_char = _p;
            break _L;
          }
        } else {
          const _tmp$2 = _string_index + 1 | 0;
          const _p = _bind$2;
          _decoded_next_string_index = _tmp$2;
          _decoded_char = _p;
          break _L;
        }
      }
      if (_decoded_char === 44 || (_decoded_char === 34 || (_decoded_char === 10 || _decoded_char === 13))) {
        needs_quote = true;
        break;
      }
      _tmp = _decoded_next_string_index;
      continue;
    } else {
      break;
    }
  }
  if (!needs_quote) {
    return field;
  }
  const buf = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  _M0IPB13StringBuilderPB6Logger11write__char(buf, 34);
  const _bind$2 = field.length;
  let _tmp$2 = 0;
  while (true) {
    const _string_index = _tmp$2;
    if (_string_index < _bind$2) {
      let _decoded_next_string_index;
      let _decoded_char;
      _L: {
        const _bind$3 = field.charCodeAt(_string_index);
        if (_bind$3 >= 55296 && _bind$3 <= 56319 && (_string_index + 1 | 0) < _bind$2) {
          const _bind$4 = field.charCodeAt(_string_index + 1 | 0);
          if (_bind$4 >= 56320 && _bind$4 <= 57343) {
            const _tmp$3 = _string_index + 2 | 0;
            const _p = (((Math.imul(_bind$3 - 55296 | 0, 1024) | 0) + _bind$4 | 0) - 56320 | 0) + 65536 | 0;
            _decoded_next_string_index = _tmp$3;
            _decoded_char = _p;
            break _L;
          } else {
            const _tmp$3 = _string_index + 1 | 0;
            const _p = _bind$3;
            _decoded_next_string_index = _tmp$3;
            _decoded_char = _p;
            break _L;
          }
        } else {
          const _tmp$3 = _string_index + 1 | 0;
          const _p = _bind$3;
          _decoded_next_string_index = _tmp$3;
          _decoded_char = _p;
          break _L;
        }
      }
      if (_decoded_char === 34) {
        const _p = "\"\"";
        buf.val = `${buf.val}${_p}`;
      } else {
        _M0IPB13StringBuilderPB6Logger11write__char(buf, _decoded_char);
      }
      _tmp$2 = _decoded_next_string_index;
      continue;
    } else {
      break;
    }
  }
  _M0IPB13StringBuilderPB6Logger11write__char(buf, 34);
  return buf.val;
}
function _M0FP214layooo_2dlyers3ris7to__csv(doc) {
  const out = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p = "type,title,authors,year,journal,volume,issue,pages,doi,keywords\n";
  out.val = `${out.val}${_p}`;
  const _bind = doc.records;
  const _bind$2 = _bind.len;
  const _bind$3 = _bind.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$2) {
      const rec = _bind$3[_];
      const _bind$4 = rec.date;
      let yr;
      if (_bind$4 === undefined) {
        yr = "";
      } else {
        const _Some = _bind$4;
        const _d = _Some;
        yr = _M0MPC13int3Int18to__string_2einner(_d.year, 10);
      }
      const pages = rec.start_page.length > 0 && rec.end_page.length > 0 ? `${rec.start_page}-${rec.end_page}` : rec.start_page;
      let row_buf = [_M0MP214layooo_2dlyers3ris7RefType8to__code(rec.ref_type), rec.title, _M0FP214layooo_2dlyers3ris13join__strings(rec.authors, "; "), yr, rec.journal.length > 0 ? rec.journal : rec.secondary_title, rec.volume, rec.issue, pages, _M0FP214layooo_2dlyers3ris14normalize__doi(rec.doi), _M0FP214layooo_2dlyers3ris13join__strings(rec.keywords, "; ")];
      let row_len = 10;
      const _bind$5 = row_len;
      const _bind$6 = row_buf;
      let _tmp$2 = 0;
      while (true) {
        const i = _tmp$2;
        if (i < _bind$5) {
          const cell = _bind$6[i];
          if (i > 0) {
            _M0IPB13StringBuilderPB6Logger11write__char(out, 44);
          }
          const _p$2 = _M0FP214layooo_2dlyers3ris11csv__escape(cell);
          out.val = `${out.val}${_p$2}`;
          _tmp$2 = i + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      _M0IPB13StringBuilderPB6Logger11write__char(out, 10);
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return out.val;
}
function _M0FP214layooo_2dlyers3ris27bibtex__type__to__ref__type(raw) {
  _L: {
    _L$2: {
      _L$3: {
        _L$4: {
          const _bind = _M0MPC16string10StringView9to__owned(_M0MPC16string10StringView9to__lower(_M0MPC16string6String4trim(raw, undefined)));
          switch (_bind) {
            case "article": {
              return _M0DTP214layooo_2dlyers3ris7RefType4JOUR__;
            }
            case "inproceedings": {
              break _L$4;
            }
            case "conference": {
              break _L$4;
            }
            case "book": {
              return _M0DTP214layooo_2dlyers3ris7RefType4BOOK__;
            }
            case "incollection": {
              break _L$3;
            }
            case "inbook": {
              break _L$3;
            }
            case "phdthesis": {
              break _L$2;
            }
            case "mastersthesis": {
              break _L$2;
            }
            case "techreport": {
              return _M0DTP214layooo_2dlyers3ris7RefType4RPRT__;
            }
            case "online": {
              break _L;
            }
            case "electronic": {
              break _L;
            }
            default: {
              return _M0DTP214layooo_2dlyers3ris7RefType3GEN__;
            }
          }
        }
        return _M0DTP214layooo_2dlyers3ris7RefType4CONF__;
      }
      return _M0DTP214layooo_2dlyers3ris7RefType4CHAP__;
    }
    return _M0DTP214layooo_2dlyers3ris7RefType4THES__;
  }
  return _M0DTP214layooo_2dlyers3ris7RefType4ELEC__;
}
function _M0FP214layooo_2dlyers3ris22split__bibtex__authors(raw) {
  const out = new _M0TPB5ArrayGsE([], 0);
  const buf = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const chars = _M0MPC16string6String9to__array(raw);
  const len = chars.len;
  let i = 0;
  while (true) {
    if (i < len) {
      let _tmp;
      if ((i + 5 | 0) <= len) {
        let _tmp$2;
        const _bind = i;
        if (_bind < 0 || _bind >= chars.len) {
          $panic();
        }
        if (chars.buf[_bind] === 32) {
          let _tmp$3;
          let _tmp$4;
          const _bind$2 = i + 1 | 0;
          if (_bind$2 < 0 || _bind$2 >= chars.len) {
            $panic();
          }
          if (chars.buf[_bind$2] === 97) {
            _tmp$4 = true;
          } else {
            const _bind$3 = i + 1 | 0;
            if (_bind$3 < 0 || _bind$3 >= chars.len) {
              $panic();
            }
            _tmp$4 = chars.buf[_bind$3] === 65;
          }
          if (_tmp$4) {
            let _tmp$5;
            let _tmp$6;
            const _bind$3 = i + 2 | 0;
            if (_bind$3 < 0 || _bind$3 >= chars.len) {
              $panic();
            }
            if (chars.buf[_bind$3] === 110) {
              _tmp$6 = true;
            } else {
              const _bind$4 = i + 2 | 0;
              if (_bind$4 < 0 || _bind$4 >= chars.len) {
                $panic();
              }
              _tmp$6 = chars.buf[_bind$4] === 78;
            }
            if (_tmp$6) {
              let _tmp$7;
              let _tmp$8;
              const _bind$4 = i + 3 | 0;
              if (_bind$4 < 0 || _bind$4 >= chars.len) {
                $panic();
              }
              if (chars.buf[_bind$4] === 100) {
                _tmp$8 = true;
              } else {
                const _bind$5 = i + 3 | 0;
                if (_bind$5 < 0 || _bind$5 >= chars.len) {
                  $panic();
                }
                _tmp$8 = chars.buf[_bind$5] === 68;
              }
              if (_tmp$8) {
                const _bind$5 = i + 4 | 0;
                if (_bind$5 < 0 || _bind$5 >= chars.len) {
                  $panic();
                }
                _tmp$7 = chars.buf[_bind$5] === 32;
              } else {
                _tmp$7 = false;
              }
              _tmp$5 = _tmp$7;
            } else {
              _tmp$5 = false;
            }
            _tmp$3 = _tmp$5;
          } else {
            _tmp$3 = false;
          }
          _tmp$2 = _tmp$3;
        } else {
          _tmp$2 = false;
        }
        _tmp = _tmp$2;
      } else {
        _tmp = false;
      }
      if (_tmp) {
        const item = _M0MPC16string10StringView9to__owned(_M0MPC16string6String4trim(buf.val, undefined));
        if (item.length > 0) {
          _M0MPC15array5Array4pushGRP214layooo_2dlyers3ris10DiagnosticE(out, item);
        }
        buf.val = "";
        i = i + 5 | 0;
      } else {
        const _bind = i;
        if (_bind < 0 || _bind >= chars.len) {
          $panic();
        }
        _M0IPB13StringBuilderPB6Logger11write__char(buf, chars.buf[_bind]);
        i = i + 1 | 0;
      }
      continue;
    } else {
      break;
    }
  }
  const last = _M0MPC16string10StringView9to__owned(_M0MPC16string6String4trim(buf.val, undefined));
  if (last.length > 0) {
    _M0MPC15array5Array4pushGRP214layooo_2dlyers3ris10DiagnosticE(out, last);
  }
  return out;
}
function _M0FP214layooo_2dlyers3ris12split__pages(raw) {
  const t = _M0MPC16string10StringView9to__owned(_M0MPC16string6String4trim(raw, undefined));
  const chars = _M0MPC16string6String9to__array(t);
  const len = chars.len;
  let i = 0;
  while (true) {
    if (i < len) {
      const _bind = i;
      if (_bind < 0 || _bind >= chars.len) {
        $panic();
      }
      if (chars.buf[_bind] === 45) {
        const _bind$2 = i;
        const _bind$3 = t.length;
        const _bind$4 = _M0MPC16string6String28unsafe__clamp__start__offset(t, 0, _bind$3, 0);
        const _bind$5 = _M0MPC16string6String26unsafe__clamp__end__offset(t, 0, _bind$4, _bind$3, _bind$2);
        const sp = _M0MPC16string10StringView9to__owned(_M0MPC16string10StringView4trim(new _M0TPC16string10StringView(t, _bind$4, _bind$5), undefined));
        let j = i;
        while (true) {
          let _tmp;
          if (j < len) {
            const _bind$6 = j;
            if (_bind$6 < 0 || _bind$6 >= chars.len) {
              $panic();
            }
            _tmp = chars.buf[_bind$6] === 45;
          } else {
            _tmp = false;
          }
          if (_tmp) {
            j = j + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        const _bind$6 = j;
        const _bind$7 = t.length;
        const _bind$8 = _M0MPC16string6String28unsafe__clamp__start__offset(t, 0, _bind$7, _bind$6);
        const ep = _M0MPC16string10StringView9to__owned(_M0MPC16string10StringView4trim(new _M0TPC16string10StringView(t, _bind$8, _bind$7), undefined));
        return { _0: sp, _1: ep };
      }
      i = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return { _0: t, _1: "" };
}
function _M0FP214layooo_2dlyers3ris12from__bibtex(input) {
  const records = new _M0TPB5ArrayGRP214layooo_2dlyers3ris9RisRecordE([], 0);
  const chars = _M0MPC16string6String9to__array(input);
  const len = chars.len;
  let i = 0;
  let line_no = 1;
  while (true) {
    if (i < len) {
      const _bind = i;
      if (_bind < 0 || _bind >= chars.len) {
        $panic();
      }
      if (chars.buf[_bind] === 10) {
        line_no = line_no + 1 | 0;
        i = i + 1 | 0;
        continue;
      }
      const _bind$2 = i;
      if (_bind$2 < 0 || _bind$2 >= chars.len) {
        $panic();
      }
      if (chars.buf[_bind$2] !== 64) {
        i = i + 1 | 0;
        continue;
      }
      const start_line = line_no;
      i = i + 1 | 0;
      const type_buf = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      while (true) {
        let _tmp;
        if (i < len) {
          let _tmp$2;
          const _bind$3 = i;
          if (_bind$3 < 0 || _bind$3 >= chars.len) {
            $panic();
          }
          if (chars.buf[_bind$3] !== 123) {
            let _tmp$3;
            const _bind$4 = i;
            if (_bind$4 < 0 || _bind$4 >= chars.len) {
              $panic();
            }
            if (chars.buf[_bind$4] !== 40) {
              const _bind$5 = i;
              if (_bind$5 < 0 || _bind$5 >= chars.len) {
                $panic();
              }
              _tmp$3 = chars.buf[_bind$5] !== 10;
            } else {
              _tmp$3 = false;
            }
            _tmp$2 = _tmp$3;
          } else {
            _tmp$2 = false;
          }
          _tmp = _tmp$2;
        } else {
          _tmp = false;
        }
        if (_tmp) {
          const _bind$3 = i;
          if (_bind$3 < 0 || _bind$3 >= chars.len) {
            $panic();
          }
          _M0IPB13StringBuilderPB6Logger11write__char(type_buf, chars.buf[_bind$3]);
          i = i + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      let _tmp;
      if (i >= len) {
        _tmp = true;
      } else {
        let _tmp$2;
        const _bind$3 = i;
        if (_bind$3 < 0 || _bind$3 >= chars.len) {
          $panic();
        }
        if (chars.buf[_bind$3] !== 123) {
          const _bind$4 = i;
          if (_bind$4 < 0 || _bind$4 >= chars.len) {
            $panic();
          }
          _tmp$2 = chars.buf[_bind$4] !== 40;
        } else {
          _tmp$2 = false;
        }
        _tmp = _tmp$2;
      }
      if (_tmp) {
        continue;
      }
      const ref_type = _M0FP214layooo_2dlyers3ris27bibtex__type__to__ref__type(type_buf.val);
      let close_delim;
      const _bind$3 = i;
      if (_bind$3 < 0 || _bind$3 >= chars.len) {
        $panic();
      }
      if (chars.buf[_bind$3] === 123) {
        close_delim = 125;
      } else {
        close_delim = 41;
      }
      i = i + 1 | 0;
      while (true) {
        let _tmp$2;
        if (i < len) {
          let _tmp$3;
          const _bind$4 = i;
          if (_bind$4 < 0 || _bind$4 >= chars.len) {
            $panic();
          }
          if (chars.buf[_bind$4] !== 44) {
            const _bind$5 = i;
            if (_bind$5 < 0 || _bind$5 >= chars.len) {
              $panic();
            }
            _tmp$3 = chars.buf[_bind$5] !== close_delim;
          } else {
            _tmp$3 = false;
          }
          _tmp$2 = _tmp$3;
        } else {
          _tmp$2 = false;
        }
        if (_tmp$2) {
          const _bind$4 = i;
          if (_bind$4 < 0 || _bind$4 >= chars.len) {
            $panic();
          }
          if (chars.buf[_bind$4] === 10) {
            line_no = line_no + 1 | 0;
          }
          i = i + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      let _tmp$2;
      if (i < len) {
        const _bind$4 = i;
        if (_bind$4 < 0 || _bind$4 >= chars.len) {
          $panic();
        }
        _tmp$2 = chars.buf[_bind$4] === 44;
      } else {
        _tmp$2 = false;
      }
      if (_tmp$2) {
        i = i + 1 | 0;
      }
      let title = "";
      let secondary_title = "";
      const authors = new _M0TPB5ArrayGsE([], 0);
      const editors = new _M0TPB5ArrayGsE([], 0);
      let date = undefined;
      let journal = "";
      let volume = "";
      let issue = "";
      let start_page = "";
      let end_page = "";
      let doi = "";
      const issn_isbn = new _M0TPB5ArrayGsE([], 0);
      const keywords = new _M0TPB5ArrayGsE([], 0);
      let abstract_text = "";
      const urls = new _M0TPB5ArrayGsE([], 0);
      let publisher = "";
      let place = "";
      while (true) {
        if (i < len) {
          while (true) {
            let _tmp$3;
            if (i < len) {
              let _tmp$4;
              const _bind$4 = i;
              if (_bind$4 < 0 || _bind$4 >= chars.len) {
                $panic();
              }
              if (chars.buf[_bind$4] === 32) {
                _tmp$4 = true;
              } else {
                let _tmp$5;
                const _bind$5 = i;
                if (_bind$5 < 0 || _bind$5 >= chars.len) {
                  $panic();
                }
                if (chars.buf[_bind$5] === 9) {
                  _tmp$5 = true;
                } else {
                  let _tmp$6;
                  const _bind$6 = i;
                  if (_bind$6 < 0 || _bind$6 >= chars.len) {
                    $panic();
                  }
                  if (chars.buf[_bind$6] === 13) {
                    _tmp$6 = true;
                  } else {
                    let _tmp$7;
                    const _bind$7 = i;
                    if (_bind$7 < 0 || _bind$7 >= chars.len) {
                      $panic();
                    }
                    if (chars.buf[_bind$7] === 10) {
                      _tmp$7 = true;
                    } else {
                      const _bind$8 = i;
                      if (_bind$8 < 0 || _bind$8 >= chars.len) {
                        $panic();
                      }
                      _tmp$7 = chars.buf[_bind$8] === 44;
                    }
                    _tmp$6 = _tmp$7;
                  }
                  _tmp$5 = _tmp$6;
                }
                _tmp$4 = _tmp$5;
              }
              _tmp$3 = _tmp$4;
            } else {
              _tmp$3 = false;
            }
            if (_tmp$3) {
              const _bind$4 = i;
              if (_bind$4 < 0 || _bind$4 >= chars.len) {
                $panic();
              }
              if (chars.buf[_bind$4] === 10) {
                line_no = line_no + 1 | 0;
              }
              i = i + 1 | 0;
              continue;
            } else {
              break;
            }
          }
          let _tmp$3;
          if (i >= len) {
            _tmp$3 = true;
          } else {
            const _bind$4 = i;
            if (_bind$4 < 0 || _bind$4 >= chars.len) {
              $panic();
            }
            _tmp$3 = chars.buf[_bind$4] === close_delim;
          }
          if (_tmp$3) {
            if (i < len) {
              i = i + 1 | 0;
            }
            break;
          }
          const name_buf = _M0MPB13StringBuilder21StringBuilder_2einner(8);
          while (true) {
            let _tmp$4;
            if (i < len) {
              let _tmp$5;
              const _bind$4 = i;
              if (_bind$4 < 0 || _bind$4 >= chars.len) {
                $panic();
              }
              if (chars.buf[_bind$4] !== 61) {
                let _tmp$6;
                const _bind$5 = i;
                if (_bind$5 < 0 || _bind$5 >= chars.len) {
                  $panic();
                }
                if (chars.buf[_bind$5] !== close_delim) {
                  const _bind$6 = i;
                  if (_bind$6 < 0 || _bind$6 >= chars.len) {
                    $panic();
                  }
                  _tmp$6 = chars.buf[_bind$6] !== 10;
                } else {
                  _tmp$6 = false;
                }
                _tmp$5 = _tmp$6;
              } else {
                _tmp$5 = false;
              }
              _tmp$4 = _tmp$5;
            } else {
              _tmp$4 = false;
            }
            if (_tmp$4) {
              const _bind$4 = i;
              if (_bind$4 < 0 || _bind$4 >= chars.len) {
                $panic();
              }
              _M0IPB13StringBuilderPB6Logger11write__char(name_buf, chars.buf[_bind$4]);
              i = i + 1 | 0;
              continue;
            } else {
              break;
            }
          }
          let _tmp$4;
          if (i >= len) {
            _tmp$4 = true;
          } else {
            const _bind$4 = i;
            if (_bind$4 < 0 || _bind$4 >= chars.len) {
              $panic();
            }
            _tmp$4 = chars.buf[_bind$4] !== 61;
          }
          if (_tmp$4) {
            continue;
          }
          i = i + 1 | 0;
          while (true) {
            let _tmp$5;
            if (i < len) {
              let _tmp$6;
              const _bind$4 = i;
              if (_bind$4 < 0 || _bind$4 >= chars.len) {
                $panic();
              }
              if (chars.buf[_bind$4] === 32) {
                _tmp$6 = true;
              } else {
                const _bind$5 = i;
                if (_bind$5 < 0 || _bind$5 >= chars.len) {
                  $panic();
                }
                _tmp$6 = chars.buf[_bind$5] === 9;
              }
              _tmp$5 = _tmp$6;
            } else {
              _tmp$5 = false;
            }
            if (_tmp$5) {
              i = i + 1 | 0;
              continue;
            } else {
              break;
            }
          }
          const val_buf = _M0MPB13StringBuilder21StringBuilder_2einner(8);
          let _tmp$5;
          if (i < len) {
            const _bind$4 = i;
            if (_bind$4 < 0 || _bind$4 >= chars.len) {
              $panic();
            }
            _tmp$5 = chars.buf[_bind$4] === 123;
          } else {
            _tmp$5 = false;
          }
          if (_tmp$5) {
            i = i + 1 | 0;
            let depth = 1;
            while (true) {
              if (i < len && depth > 0) {
                const _bind$4 = i;
                if (_bind$4 < 0 || _bind$4 >= chars.len) {
                  $panic();
                }
                if (chars.buf[_bind$4] === 10) {
                  line_no = line_no + 1 | 0;
                }
                const _bind$5 = i;
                if (_bind$5 < 0 || _bind$5 >= chars.len) {
                  $panic();
                }
                if (chars.buf[_bind$5] === 123) {
                  depth = depth + 1 | 0;
                  _M0IPB13StringBuilderPB6Logger11write__char(val_buf, 123);
                } else {
                  const _bind$6 = i;
                  if (_bind$6 < 0 || _bind$6 >= chars.len) {
                    $panic();
                  }
                  if (chars.buf[_bind$6] === 125) {
                    depth = depth - 1 | 0;
                    if (depth > 0) {
                      _M0IPB13StringBuilderPB6Logger11write__char(val_buf, 125);
                    }
                  } else {
                    const _bind$7 = i;
                    if (_bind$7 < 0 || _bind$7 >= chars.len) {
                      $panic();
                    }
                    _M0IPB13StringBuilderPB6Logger11write__char(val_buf, chars.buf[_bind$7]);
                  }
                }
                i = i + 1 | 0;
                continue;
              } else {
                break;
              }
            }
          } else {
            let _tmp$6;
            if (i < len) {
              const _bind$4 = i;
              if (_bind$4 < 0 || _bind$4 >= chars.len) {
                $panic();
              }
              _tmp$6 = chars.buf[_bind$4] === 34;
            } else {
              _tmp$6 = false;
            }
            if (_tmp$6) {
              i = i + 1 | 0;
              while (true) {
                let _tmp$7;
                if (i < len) {
                  const _bind$4 = i;
                  if (_bind$4 < 0 || _bind$4 >= chars.len) {
                    $panic();
                  }
                  _tmp$7 = chars.buf[_bind$4] !== 34;
                } else {
                  _tmp$7 = false;
                }
                if (_tmp$7) {
                  const _bind$4 = i;
                  if (_bind$4 < 0 || _bind$4 >= chars.len) {
                    $panic();
                  }
                  if (chars.buf[_bind$4] === 10) {
                    line_no = line_no + 1 | 0;
                  }
                  const _bind$5 = i;
                  if (_bind$5 < 0 || _bind$5 >= chars.len) {
                    $panic();
                  }
                  _M0IPB13StringBuilderPB6Logger11write__char(val_buf, chars.buf[_bind$5]);
                  i = i + 1 | 0;
                  continue;
                } else {
                  break;
                }
              }
              if (i < len) {
                i = i + 1 | 0;
              }
            } else {
              while (true) {
                let _tmp$7;
                if (i < len) {
                  let _tmp$8;
                  const _bind$4 = i;
                  if (_bind$4 < 0 || _bind$4 >= chars.len) {
                    $panic();
                  }
                  if (chars.buf[_bind$4] !== 44) {
                    let _tmp$9;
                    const _bind$5 = i;
                    if (_bind$5 < 0 || _bind$5 >= chars.len) {
                      $panic();
                    }
                    if (chars.buf[_bind$5] !== close_delim) {
                      const _bind$6 = i;
                      if (_bind$6 < 0 || _bind$6 >= chars.len) {
                        $panic();
                      }
                      _tmp$9 = chars.buf[_bind$6] !== 10;
                    } else {
                      _tmp$9 = false;
                    }
                    _tmp$8 = _tmp$9;
                  } else {
                    _tmp$8 = false;
                  }
                  _tmp$7 = _tmp$8;
                } else {
                  _tmp$7 = false;
                }
                if (_tmp$7) {
                  const _bind$4 = i;
                  if (_bind$4 < 0 || _bind$4 >= chars.len) {
                    $panic();
                  }
                  _M0IPB13StringBuilderPB6Logger11write__char(val_buf, chars.buf[_bind$4]);
                  i = i + 1 | 0;
                  continue;
                } else {
                  break;
                }
              }
            }
          }
          const fname = _M0MPC16string10StringView9to__owned(_M0MPC16string10StringView9to__lower(_M0MPC16string6String4trim(name_buf.val, undefined)));
          const fval = _M0MPC16string10StringView9to__owned(_M0MPC16string6String4trim(val_buf.val, undefined));
          _L: {
            _L$2: {
              switch (fname) {
                case "title": {
                  title = fval;
                  break;
                }
                case "booktitle": {
                  secondary_title = fval;
                  break;
                }
                case "journal": {
                  journal = fval;
                  break;
                }
                case "author": {
                  const _bind$4 = _M0FP214layooo_2dlyers3ris22split__bibtex__authors(fval);
                  const _bind$5 = _bind$4.len;
                  const _bind$6 = _bind$4.buf;
                  let _tmp$6 = 0;
                  while (true) {
                    const _ = _tmp$6;
                    if (_ < _bind$5) {
                      const a = _bind$6[_];
                      _M0MPC15array5Array4pushGRP214layooo_2dlyers3ris10DiagnosticE(authors, a);
                      _tmp$6 = _ + 1 | 0;
                      continue;
                    } else {
                      break;
                    }
                  }
                  break;
                }
                case "editor": {
                  const _bind$7 = _M0FP214layooo_2dlyers3ris22split__bibtex__authors(fval);
                  const _bind$8 = _bind$7.len;
                  const _bind$9 = _bind$7.buf;
                  let _tmp$7 = 0;
                  while (true) {
                    const _ = _tmp$7;
                    if (_ < _bind$8) {
                      const e = _bind$9[_];
                      _M0MPC15array5Array4pushGRP214layooo_2dlyers3ris10DiagnosticE(editors, e);
                      _tmp$7 = _ + 1 | 0;
                      continue;
                    } else {
                      break;
                    }
                  }
                  break;
                }
                case "year": {
                  date = _M0FP214layooo_2dlyers3ris16parse__ris__date(fval);
                  break;
                }
                case "volume": {
                  volume = fval;
                  break;
                }
                case "number": {
                  issue = fval;
                  break;
                }
                case "pages": {
                  const _bind$10 = _M0FP214layooo_2dlyers3ris12split__pages(fval);
                  const _sp = _bind$10._0;
                  const _ep = _bind$10._1;
                  start_page = _sp;
                  end_page = _ep;
                  break;
                }
                case "doi": {
                  doi = fval;
                  break;
                }
                case "issn": {
                  break _L$2;
                }
                case "isbn": {
                  break _L$2;
                }
                case "url": {
                  if (fval.length > 0) {
                    _M0MPC15array5Array4pushGRP214layooo_2dlyers3ris10DiagnosticE(urls, fval);
                  }
                  break;
                }
                case "publisher": {
                  publisher = fval;
                  break;
                }
                case "address": {
                  place = fval;
                  break;
                }
                case "abstract": {
                  abstract_text = fval;
                  break;
                }
                case "keywords": {
                  const kbuf = _M0MPB13StringBuilder21StringBuilder_2einner(8);
                  const _bind$11 = fval.length;
                  let _tmp$8 = 0;
                  while (true) {
                    const _string_index = _tmp$8;
                    if (_string_index < _bind$11) {
                      let _decoded_next_string_index;
                      let _decoded_char;
                      _L$3: {
                        const _bind$12 = fval.charCodeAt(_string_index);
                        if (_bind$12 >= 55296 && _bind$12 <= 56319 && (_string_index + 1 | 0) < _bind$11) {
                          const _bind$13 = fval.charCodeAt(_string_index + 1 | 0);
                          if (_bind$13 >= 56320 && _bind$13 <= 57343) {
                            const _tmp$9 = _string_index + 2 | 0;
                            const _p = (((Math.imul(_bind$12 - 55296 | 0, 1024) | 0) + _bind$13 | 0) - 56320 | 0) + 65536 | 0;
                            _decoded_next_string_index = _tmp$9;
                            _decoded_char = _p;
                            break _L$3;
                          } else {
                            const _tmp$9 = _string_index + 1 | 0;
                            const _p = _bind$12;
                            _decoded_next_string_index = _tmp$9;
                            _decoded_char = _p;
                            break _L$3;
                          }
                        } else {
                          const _tmp$9 = _string_index + 1 | 0;
                          const _p = _bind$12;
                          _decoded_next_string_index = _tmp$9;
                          _decoded_char = _p;
                          break _L$3;
                        }
                      }
                      if (_decoded_char === 44 || _decoded_char === 59) {
                        const kw = _M0MPC16string10StringView9to__owned(_M0MPC16string6String4trim(kbuf.val, undefined));
                        if (kw.length > 0) {
                          _M0MPC15array5Array4pushGRP214layooo_2dlyers3ris10DiagnosticE(keywords, kw);
                        }
                        kbuf.val = "";
                      } else {
                        _M0IPB13StringBuilderPB6Logger11write__char(kbuf, _decoded_char);
                      }
                      _tmp$8 = _decoded_next_string_index;
                      continue;
                    } else {
                      break;
                    }
                  }
                  const last_kw = _M0MPC16string10StringView9to__owned(_M0MPC16string6String4trim(kbuf.val, undefined));
                  if (last_kw.length > 0) {
                    _M0MPC15array5Array4pushGRP214layooo_2dlyers3ris10DiagnosticE(keywords, last_kw);
                  }
                  break;
                }
              }
              break _L;
            }
            if (fval.length > 0) {
              _M0MPC15array5Array4pushGRP214layooo_2dlyers3ris10DiagnosticE(issn_isbn, fval);
            }
          }
          continue;
        } else {
          break;
        }
      }
      _M0MPC15array5Array4pushGRP214layooo_2dlyers3ris10DiagnosticE(records, new _M0TP214layooo_2dlyers3ris9RisRecord(ref_type, title, secondary_title, authors, editors, date, journal, volume, issue, start_page, end_page, doi, issn_isbn, keywords, abstract_text, urls, publisher, place, "", new _M0TPB5ArrayGsE([], 0), new _M0TPB5ArrayGRP214layooo_2dlyers3ris8ExtraTagE([], 0), start_line));
      continue;
    } else {
      break;
    }
  }
  return new _M0TP214layooo_2dlyers3ris11RisDocument(records);
}
function _M0FP214layooo_2dlyers3ris11xml__escape(s) {
  const buf = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _bind = s.length;
  let _tmp = 0;
  while (true) {
    const _string_index = _tmp;
    if (_string_index < _bind) {
      let _decoded_next_string_index;
      let _decoded_char;
      _L: {
        const _bind$2 = s.charCodeAt(_string_index);
        if (_bind$2 >= 55296 && _bind$2 <= 56319 && (_string_index + 1 | 0) < _bind) {
          const _bind$3 = s.charCodeAt(_string_index + 1 | 0);
          if (_bind$3 >= 56320 && _bind$3 <= 57343) {
            const _tmp$2 = _string_index + 2 | 0;
            const _p = (((Math.imul(_bind$2 - 55296 | 0, 1024) | 0) + _bind$3 | 0) - 56320 | 0) + 65536 | 0;
            _decoded_next_string_index = _tmp$2;
            _decoded_char = _p;
            break _L;
          } else {
            const _tmp$2 = _string_index + 1 | 0;
            const _p = _bind$2;
            _decoded_next_string_index = _tmp$2;
            _decoded_char = _p;
            break _L;
          }
        } else {
          const _tmp$2 = _string_index + 1 | 0;
          const _p = _bind$2;
          _decoded_next_string_index = _tmp$2;
          _decoded_char = _p;
          break _L;
        }
      }
      switch (_decoded_char) {
        case 38: {
          const _p = "&amp;";
          buf.val = `${buf.val}${_p}`;
          break;
        }
        case 60: {
          const _p$2 = "&lt;";
          buf.val = `${buf.val}${_p$2}`;
          break;
        }
        case 62: {
          const _p$3 = "&gt;";
          buf.val = `${buf.val}${_p$3}`;
          break;
        }
        case 34: {
          const _p$4 = "&quot;";
          buf.val = `${buf.val}${_p$4}`;
          break;
        }
        case 39: {
          const _p$5 = "&apos;";
          buf.val = `${buf.val}${_p$5}`;
          break;
        }
        default: {
          _M0IPB13StringBuilderPB6Logger11write__char(buf, _decoded_char);
        }
      }
      _tmp = _decoded_next_string_index;
      continue;
    } else {
      break;
    }
  }
  return buf.val;
}
function _M0FP214layooo_2dlyers3ris28ref__type__to__endnote__name(rt) {
  switch (rt.$tag) {
    case 0: {
      return "Journal Article";
    }
    case 1: {
      return "Conference Paper";
    }
    case 2: {
      return "Conference Paper";
    }
    case 3: {
      return "Book";
    }
    case 4: {
      return "Book Section";
    }
    case 5: {
      return "Thesis";
    }
    case 6: {
      return "Report";
    }
    case 7: {
      return "Web Page";
    }
    case 9: {
      return "Patent";
    }
    case 10: {
      return "Standard";
    }
    default: {
      return "Generic";
    }
  }
}
function _M0FP214layooo_2dlyers3ris16to__endnote__xml(doc) {
  const out = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p = "<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<xml>\n<records>\n";
  out.val = `${out.val}${_p}`;
  const _bind = doc.records;
  const _bind$2 = _bind.len;
  const _bind$3 = _bind.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$2) {
      const rec = _bind$3[_];
      const _p$2 = "  <record>\n";
      out.val = `${out.val}${_p$2}`;
      const _p$3 = `    <ref-type name=\"${_M0FP214layooo_2dlyers3ris11xml__escape(_M0FP214layooo_2dlyers3ris28ref__type__to__endnote__name(rec.ref_type))}\">${_M0FP214layooo_2dlyers3ris11xml__escape(_M0MP214layooo_2dlyers3ris7RefType8to__code(rec.ref_type))}</ref-type>\n`;
      out.val = `${out.val}${_p$3}`;
      if (rec.authors.len > 0) {
        const _p$4 = "    <contributors><authors>\n";
        out.val = `${out.val}${_p$4}`;
        const _bind$4 = rec.authors;
        const _bind$5 = _bind$4.len;
        const _bind$6 = _bind$4.buf;
        let _tmp$2 = 0;
        while (true) {
          const _$2 = _tmp$2;
          if (_$2 < _bind$5) {
            const a = _bind$6[_$2];
            const _p$5 = `      <author>${_M0FP214layooo_2dlyers3ris11xml__escape(a)}</author>\n`;
            out.val = `${out.val}${_p$5}`;
            _tmp$2 = _$2 + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        const _p$5 = "    </authors></contributors>\n";
        out.val = `${out.val}${_p$5}`;
      }
      const _p$4 = "    <titles>\n";
      out.val = `${out.val}${_p$4}`;
      if (rec.title.length > 0) {
        const _p$5 = `      <title>${_M0FP214layooo_2dlyers3ris11xml__escape(rec.title)}</title>\n`;
        out.val = `${out.val}${_p$5}`;
      }
      const sec = rec.journal.length > 0 ? rec.journal : rec.secondary_title;
      if (sec.length > 0) {
        const _p$5 = `      <secondary-title>${_M0FP214layooo_2dlyers3ris11xml__escape(sec)}</secondary-title>\n`;
        out.val = `${out.val}${_p$5}`;
      }
      const _p$5 = "    </titles>\n";
      out.val = `${out.val}${_p$5}`;
      const _bind$4 = rec.date;
      if (_bind$4 === undefined) {
      } else {
        const _Some = _bind$4;
        const _d = _Some;
        const _p$6 = `    <dates><year>${_M0MPC13int3Int18to__string_2einner(_d.year, 10)}</year></dates>\n`;
        out.val = `${out.val}${_p$6}`;
      }
      if (rec.volume.length > 0) {
        const _p$6 = `    <volume>${_M0FP214layooo_2dlyers3ris11xml__escape(rec.volume)}</volume>\n`;
        out.val = `${out.val}${_p$6}`;
      }
      if (rec.issue.length > 0) {
        const _p$6 = `    <number>${_M0FP214layooo_2dlyers3ris11xml__escape(rec.issue)}</number>\n`;
        out.val = `${out.val}${_p$6}`;
      }
      if (rec.start_page.length > 0) {
        const pages = rec.end_page.length > 0 ? `${rec.start_page}-${rec.end_page}` : rec.start_page;
        const _p$6 = `    <pages>${_M0FP214layooo_2dlyers3ris11xml__escape(pages)}</pages>\n`;
        out.val = `${out.val}${_p$6}`;
      }
      if (rec.doi.length > 0) {
        const _p$6 = `    <electronic-resource-num>${_M0FP214layooo_2dlyers3ris11xml__escape(_M0FP214layooo_2dlyers3ris14normalize__doi(rec.doi))}</electronic-resource-num>\n`;
        out.val = `${out.val}${_p$6}`;
      }
      if (rec.keywords.len > 0) {
        const _p$6 = "    <keywords>\n";
        out.val = `${out.val}${_p$6}`;
        const _bind$5 = rec.keywords;
        const _bind$6 = _bind$5.len;
        const _bind$7 = _bind$5.buf;
        let _tmp$2 = 0;
        while (true) {
          const _$2 = _tmp$2;
          if (_$2 < _bind$6) {
            const kw = _bind$7[_$2];
            const _p$7 = `      <keyword>${_M0FP214layooo_2dlyers3ris11xml__escape(kw)}</keyword>\n`;
            out.val = `${out.val}${_p$7}`;
            _tmp$2 = _$2 + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        const _p$7 = "    </keywords>\n";
        out.val = `${out.val}${_p$7}`;
      }
      if (rec.abstract_text.length > 0) {
        const _p$6 = `    <abstract>${_M0FP214layooo_2dlyers3ris11xml__escape(rec.abstract_text)}</abstract>\n`;
        out.val = `${out.val}${_p$6}`;
      }
      const _p$6 = "  </record>\n";
      out.val = `${out.val}${_p$6}`;
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _p$2 = "</records>\n</xml>\n";
  out.val = `${out.val}${_p$2}`;
  return out.val;
}
function _M0FP214layooo_2dlyers3ris20ref__type__gbt__code(rt) {
  switch (rt.$tag) {
    case 0: {
      return "[J]";
    }
    case 1: {
      return "[C]";
    }
    case 2: {
      return "[C]";
    }
    case 3: {
      return "[M]";
    }
    case 4: {
      return "[M]";
    }
    case 5: {
      return "[D]";
    }
    case 6: {
      return "[R]";
    }
    case 10: {
      return "[S]";
    }
    case 9: {
      return "[P]";
    }
    case 7: {
      return "[EB/OL]";
    }
    default: {
      return "[Z]";
    }
  }
}
function _M0FP214layooo_2dlyers3ris24format__single__citation(rec, index, style) {
  const authors = rec.authors.len > 0 ? _M0FP214layooo_2dlyers3ris13join__strings(rec.authors, ", ") : "Anonymous";
  const _bind = rec.date;
  let yr;
  if (_bind === undefined) {
    yr = "n.d.";
  } else {
    const _Some = _bind;
    const _d = _Some;
    yr = _M0MPC13int3Int18to__string_2einner(_d.year, 10);
  }
  const venue = rec.journal.length > 0 ? rec.journal : rec.secondary_title.length > 0 ? rec.secondary_title : rec.publisher;
  const pages = rec.start_page.length > 0 && rec.end_page.length > 0 ? `${rec.start_page}-${rec.end_page}` : rec.start_page;
  const doi_suffix = rec.doi.length > 0 ? ` https://doi.org/${_M0FP214layooo_2dlyers3ris14normalize__doi(rec.doi)}` : "";
  switch (style) {
    case 0: {
      const buf = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p = `${authors} (${yr}). ${rec.title}.`;
      buf.val = `${buf.val}${_p}`;
      if (venue.length > 0) {
        const _p$2 = ` *${venue}*`;
        buf.val = `${buf.val}${_p$2}`;
        if (rec.volume.length > 0) {
          const _p$3 = `, ${rec.volume}`;
          buf.val = `${buf.val}${_p$3}`;
          if (rec.issue.length > 0) {
            const _p$4 = `(${rec.issue})`;
            buf.val = `${buf.val}${_p$4}`;
          }
        }
        if (pages.length > 0) {
          const _p$3 = `, ${pages}`;
          buf.val = `${buf.val}${_p$3}`;
        }
        _M0IPB13StringBuilderPB6Logger11write__char(buf, 46);
      }
      buf.val = `${buf.val}${doi_suffix}`;
      return buf.val;
    }
    case 1: {
      const buf$2 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p$2 = `[${_M0MPC13int3Int18to__string_2einner(index + 1 | 0, 10)}] ${authors}, \"${rec.title},\"`;
      buf$2.val = `${buf$2.val}${_p$2}`;
      if (venue.length > 0) {
        const _p$3 = ` *${venue}*`;
        buf$2.val = `${buf$2.val}${_p$3}`;
      }
      if (rec.volume.length > 0) {
        const _p$3 = `, vol. ${rec.volume}`;
        buf$2.val = `${buf$2.val}${_p$3}`;
      }
      if (rec.issue.length > 0) {
        const _p$3 = `, no. ${rec.issue}`;
        buf$2.val = `${buf$2.val}${_p$3}`;
      }
      if (pages.length > 0) {
        const _p$3 = `, pp. ${pages}`;
        buf$2.val = `${buf$2.val}${_p$3}`;
      }
      const _p$3 = `, ${yr}.`;
      buf$2.val = `${buf$2.val}${_p$3}`;
      if (rec.doi.length > 0) {
        const _p$4 = ` doi: ${_M0FP214layooo_2dlyers3ris14normalize__doi(rec.doi)}.`;
        buf$2.val = `${buf$2.val}${_p$4}`;
      }
      return buf$2.val;
    }
    default: {
      const buf$3 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p$4 = `[${_M0MPC13int3Int18to__string_2einner(index + 1 | 0, 10)}] ${authors}. ${rec.title}${_M0FP214layooo_2dlyers3ris20ref__type__gbt__code(rec.ref_type)}.`;
      buf$3.val = `${buf$3.val}${_p$4}`;
      if (venue.length > 0) {
        const _p$5 = ` ${venue}, ${yr}`;
        buf$3.val = `${buf$3.val}${_p$5}`;
        if (rec.volume.length > 0) {
          const _p$6 = `, ${rec.volume}`;
          buf$3.val = `${buf$3.val}${_p$6}`;
          if (rec.issue.length > 0) {
            const _p$7 = `(${rec.issue})`;
            buf$3.val = `${buf$3.val}${_p$7}`;
          }
        }
        if (pages.length > 0) {
          const _p$6 = `: ${pages}`;
          buf$3.val = `${buf$3.val}${_p$6}`;
        }
        _M0IPB13StringBuilderPB6Logger11write__char(buf$3, 46);
      } else {
        const _p$5 = ` ${yr}.`;
        buf$3.val = `${buf$3.val}${_p$5}`;
      }
      return buf$3.val;
    }
  }
}
function _M0FP214layooo_2dlyers3ris31to__markdown__citations_2einner(doc, style) {
  const out = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _bind = doc.records;
  const _bind$2 = _bind.len;
  const _bind$3 = _bind.buf;
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < _bind$2) {
      const rec = _bind$3[i];
      if (i > 0) {
        _M0IPB13StringBuilderPB6Logger11write__char(out, 10);
      }
      const _p = _M0FP214layooo_2dlyers3ris24format__single__citation(rec, i, style);
      out.val = `${out.val}${_p}`;
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return out.val;
}
function _M0FP414layooo_2dlyers3ris3cmd3web12json__escape(s) {
  const sb = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  _M0IPB13StringBuilderPB6Logger11write__char(sb, 34);
  const _bind = s.length;
  let _tmp = 0;
  while (true) {
    const _string_index = _tmp;
    if (_string_index < _bind) {
      let _decoded_next_string_index;
      let _decoded_char;
      _L: {
        const _bind$2 = s.charCodeAt(_string_index);
        if (_bind$2 >= 55296 && _bind$2 <= 56319 && (_string_index + 1 | 0) < _bind) {
          const _bind$3 = s.charCodeAt(_string_index + 1 | 0);
          if (_bind$3 >= 56320 && _bind$3 <= 57343) {
            const _tmp$2 = _string_index + 2 | 0;
            const _p = (((Math.imul(_bind$2 - 55296 | 0, 1024) | 0) + _bind$3 | 0) - 56320 | 0) + 65536 | 0;
            _decoded_next_string_index = _tmp$2;
            _decoded_char = _p;
            break _L;
          } else {
            const _tmp$2 = _string_index + 1 | 0;
            const _p = _bind$2;
            _decoded_next_string_index = _tmp$2;
            _decoded_char = _p;
            break _L;
          }
        } else {
          const _tmp$2 = _string_index + 1 | 0;
          const _p = _bind$2;
          _decoded_next_string_index = _tmp$2;
          _decoded_char = _p;
          break _L;
        }
      }
      switch (_decoded_char) {
        case 34: {
          const _p = "\\\"";
          sb.val = `${sb.val}${_p}`;
          break;
        }
        case 92: {
          const _p$2 = "\\\\";
          sb.val = `${sb.val}${_p$2}`;
          break;
        }
        case 10: {
          const _p$3 = "\\n";
          sb.val = `${sb.val}${_p$3}`;
          break;
        }
        case 13: {
          const _p$4 = "\\r";
          sb.val = `${sb.val}${_p$4}`;
          break;
        }
        case 9: {
          const _p$5 = "\\t";
          sb.val = `${sb.val}${_p$5}`;
          break;
        }
        default: {
          if (_decoded_char < 32) {
            _M0IPB13StringBuilderPB6Logger11write__char(sb, 32);
          } else {
            _M0IPB13StringBuilderPB6Logger11write__char(sb, _decoded_char);
          }
        }
      }
      _tmp = _decoded_next_string_index;
      continue;
    } else {
      break;
    }
  }
  _M0IPB13StringBuilderPB6Logger11write__char(sb, 34);
  return sb.val;
}
function _M0FP414layooo_2dlyers3ris3cmd3web12parse__input(input, from_bibtex) {
  if (from_bibtex) {
    const doc = _M0FP214layooo_2dlyers3ris12from__bibtex(input);
    return { _0: doc, _1: _M0FP214layooo_2dlyers3ris8validate(doc) };
  } else {
    const res = _M0FP214layooo_2dlyers3ris20parse__and__validate(input);
    return { _0: res.document, _1: res.diagnostics };
  }
}
function _M0FP414layooo_2dlyers3ris3cmd3web12ris__convert(input, format, from_bibtex, dedup) {
  const _bind = _M0FP414layooo_2dlyers3ris3cmd3web12parse__input(input, from_bibtex);
  const _parsed_doc = _bind._0;
  const doc = dedup ? _M0FP214layooo_2dlyers3ris11deduplicate(_parsed_doc) : _parsed_doc;
  _L: {
    _L$2: {
      _L$3: {
        _L$4: {
          const _bind$2 = _M0MPC16string6String9to__lower(format);
          switch (_bind$2) {
            case "ris": {
              return _M0FP214layooo_2dlyers3ris11format__ris(doc);
            }
            case "bibtex": {
              break _L$4;
            }
            case "bib": {
              break _L$4;
            }
            case "csl-json": {
              break _L$3;
            }
            case "csl": {
              break _L$3;
            }
            case "json": {
              break _L$3;
            }
            case "endnote-xml": {
              break _L$2;
            }
            case "endnote": {
              break _L$2;
            }
            case "xml": {
              break _L$2;
            }
            case "csv": {
              return _M0FP214layooo_2dlyers3ris7to__csv(doc);
            }
            case "apa": {
              return _M0FP214layooo_2dlyers3ris31to__markdown__citations_2einner(doc, 0);
            }
            case "ieee": {
              return _M0FP214layooo_2dlyers3ris31to__markdown__citations_2einner(doc, 1);
            }
            case "gbt7714": {
              break _L;
            }
            case "gb7714": {
              break _L;
            }
            default: {
              const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
              const _p = "Error: Unsupported format '";
              _string_builder.val = `${_string_builder.val}${_p}`;
              _M0MPB13StringBuilder13write__objectGsE(_string_builder, format);
              const _p$2 = "'";
              _string_builder.val = `${_string_builder.val}${_p$2}`;
              return _string_builder.val;
            }
          }
        }
        return _M0FP214layooo_2dlyers3ris10to__bibtex(doc);
      }
      return _M0FP214layooo_2dlyers3ris13to__csl__json(doc);
    }
    return _M0FP214layooo_2dlyers3ris16to__endnote__xml(doc);
  }
  return _M0FP214layooo_2dlyers3ris31to__markdown__citations_2einner(doc, 2);
}
function _M0FP414layooo_2dlyers3ris3cmd3web19ris__validate__json(input, from_bibtex) {
  const _bind = _M0FP414layooo_2dlyers3ris3cmd3web12parse__input(input, from_bibtex);
  const _doc = _bind._0;
  const _diagnostics = _bind._1;
  const stats = _M0MP214layooo_2dlyers3ris11RisDocument5stats(_doc);
  const dups = _M0FP214layooo_2dlyers3ris16find__duplicates(_doc);
  const by_type = _M0FP214layooo_2dlyers3ris19summarize__by__type(_doc);
  const by_year = _M0FP214layooo_2dlyers3ris19summarize__by__year(_doc);
  const top_kw = _M0FP214layooo_2dlyers3ris19summarize__keywords(_doc);
  let error_count = 0;
  let warning_count = 0;
  const _bind$2 = _diagnostics.len;
  const _bind$3 = _diagnostics.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$2) {
      const d = _bind$3[_];
      const _bind$4 = d.severity;
      if (_bind$4 === 0) {
        error_count = error_count + 1 | 0;
      } else {
        warning_count = warning_count + 1 | 0;
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const sb = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p = "{";
  sb.val = `${sb.val}${_p}`;
  const _p$2 = "\"ok\":";
  sb.val = `${sb.val}${_p$2}`;
  const _p$3 = error_count === 0 ? "true" : "false";
  sb.val = `${sb.val}${_p$3}`;
  const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p$4 = ",\"error_count\":";
  _string_builder.val = `${_string_builder.val}${_p$4}`;
  _M0MPB13StringBuilder13write__objectGiE(_string_builder, error_count);
  const _p$5 = _string_builder.val;
  sb.val = `${sb.val}${_p$5}`;
  const _string_builder$2 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p$6 = ",\"warning_count\":";
  _string_builder$2.val = `${_string_builder$2.val}${_p$6}`;
  _M0MPB13StringBuilder13write__objectGiE(_string_builder$2, warning_count);
  const _p$7 = _string_builder$2.val;
  sb.val = `${sb.val}${_p$7}`;
  const _p$8 = ",\"issues\":[";
  sb.val = `${sb.val}${_p$8}`;
  const _bind$4 = _diagnostics.len;
  const _bind$5 = _diagnostics.buf;
  let _tmp$2 = 0;
  while (true) {
    const i = _tmp$2;
    if (i < _bind$4) {
      const d = _bind$5[i];
      if (i > 0) {
        _M0IPB13StringBuilderPB6Logger11write__char(sb, 44);
      }
      const _bind$6 = d.severity;
      let sev;
      if (_bind$6 === 0) {
        sev = "error";
      } else {
        sev = "warning";
      }
      const _p$9 = "{\"severity\":";
      sb.val = `${sb.val}${_p$9}`;
      const _p$10 = _M0FP414layooo_2dlyers3ris3cmd3web12json__escape(sev);
      sb.val = `${sb.val}${_p$10}`;
      const _p$11 = ",\"code\":";
      sb.val = `${sb.val}${_p$11}`;
      const _p$12 = _M0FP414layooo_2dlyers3ris3cmd3web12json__escape(d.code);
      sb.val = `${sb.val}${_p$12}`;
      const _string_builder$3 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p$13 = ",\"line\":";
      _string_builder$3.val = `${_string_builder$3.val}${_p$13}`;
      _M0MPB13StringBuilder13write__objectGiE(_string_builder$3, d.line);
      const _p$14 = _string_builder$3.val;
      sb.val = `${sb.val}${_p$14}`;
      const _p$15 = ",\"message\":";
      sb.val = `${sb.val}${_p$15}`;
      const _p$16 = _M0FP414layooo_2dlyers3ris3cmd3web12json__escape(d.message);
      sb.val = `${sb.val}${_p$16}`;
      _M0IPB13StringBuilderPB6Logger11write__char(sb, 125);
      _tmp$2 = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  _M0IPB13StringBuilderPB6Logger11write__char(sb, 93);
  const _p$9 = ",\"duplicates\":[";
  sb.val = `${sb.val}${_p$9}`;
  const _bind$6 = dups.len;
  const _bind$7 = dups.buf;
  let _tmp$3 = 0;
  while (true) {
    const i = _tmp$3;
    if (i < _bind$6) {
      const grp = _bind$7[i];
      if (i > 0) {
        _M0IPB13StringBuilderPB6Logger11write__char(sb, 44);
      }
      const _p$10 = "{\"reason\":";
      sb.val = `${sb.val}${_p$10}`;
      const _p$11 = _M0FP414layooo_2dlyers3ris3cmd3web12json__escape(grp.reason);
      sb.val = `${sb.val}${_p$11}`;
      const _p$12 = ",\"key\":";
      sb.val = `${sb.val}${_p$12}`;
      const _p$13 = _M0FP414layooo_2dlyers3ris3cmd3web12json__escape(grp.key);
      sb.val = `${sb.val}${_p$13}`;
      const _string_builder$3 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p$14 = ",\"count\":";
      _string_builder$3.val = `${_string_builder$3.val}${_p$14}`;
      _M0MPB13StringBuilder13write__objectGiE(_string_builder$3, grp.indices.len);
      const _p$15 = _string_builder$3.val;
      sb.val = `${sb.val}${_p$15}`;
      _M0IPB13StringBuilderPB6Logger11write__char(sb, 125);
      _tmp$3 = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  _M0IPB13StringBuilderPB6Logger11write__char(sb, 93);
  const _p$10 = ",\"stats\":{";
  sb.val = `${sb.val}${_p$10}`;
  const _string_builder$3 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p$11 = "\"record_count\":";
  _string_builder$3.val = `${_string_builder$3.val}${_p$11}`;
  _M0MPB13StringBuilder13write__objectGiE(_string_builder$3, stats.record_count);
  const _p$12 = _string_builder$3.val;
  sb.val = `${sb.val}${_p$12}`;
  const _string_builder$4 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p$13 = ",\"with_doi_count\":";
  _string_builder$4.val = `${_string_builder$4.val}${_p$13}`;
  _M0MPB13StringBuilder13write__objectGiE(_string_builder$4, stats.with_doi_count);
  const _p$14 = _string_builder$4.val;
  sb.val = `${sb.val}${_p$14}`;
  const _string_builder$5 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p$15 = ",\"with_abstract_count\":";
  _string_builder$5.val = `${_string_builder$5.val}${_p$15}`;
  _M0MPB13StringBuilder13write__objectGiE(_string_builder$5, stats.with_abstract_count);
  const _p$16 = _string_builder$5.val;
  sb.val = `${sb.val}${_p$16}`;
  const _string_builder$6 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p$17 = ",\"unique_author_count\":";
  _string_builder$6.val = `${_string_builder$6.val}${_p$17}`;
  _M0MPB13StringBuilder13write__objectGiE(_string_builder$6, stats.unique_author_count);
  const _p$18 = _string_builder$6.val;
  sb.val = `${sb.val}${_p$18}`;
  const _string_builder$7 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p$19 = ",\"duplicate_group_count\":";
  _string_builder$7.val = `${_string_builder$7.val}${_p$19}`;
  _M0MPB13StringBuilder13write__objectGiE(_string_builder$7, dups.len);
  const _p$20 = _string_builder$7.val;
  sb.val = `${sb.val}${_p$20}`;
  const _p$21 = ",\"earliest_year\":";
  sb.val = `${sb.val}${_p$21}`;
  const _bind$8 = stats.earliest_year;
  if (_bind$8 === undefined) {
    const _p$22 = "null";
    sb.val = `${sb.val}${_p$22}`;
  } else {
    const _Some = _bind$8;
    const _y = _Some;
    const _string_builder$8 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    _M0MPB13StringBuilder13write__objectGiE(_string_builder$8, _y);
    const _p$22 = _string_builder$8.val;
    sb.val = `${sb.val}${_p$22}`;
  }
  const _p$22 = ",\"latest_year\":";
  sb.val = `${sb.val}${_p$22}`;
  const _bind$9 = stats.latest_year;
  if (_bind$9 === undefined) {
    const _p$23 = "null";
    sb.val = `${sb.val}${_p$23}`;
  } else {
    const _Some = _bind$9;
    const _y = _Some;
    const _string_builder$8 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    _M0MPB13StringBuilder13write__objectGiE(_string_builder$8, _y);
    const _p$23 = _string_builder$8.val;
    sb.val = `${sb.val}${_p$23}`;
  }
  _M0IPB13StringBuilderPB6Logger11write__char(sb, 125);
  const _p$23 = ",\"by_type\":[";
  sb.val = `${sb.val}${_p$23}`;
  const _bind$10 = by_type.len;
  const _bind$11 = by_type.buf;
  let _tmp$4 = 0;
  while (true) {
    const i = _tmp$4;
    if (i < _bind$10) {
      const item = _bind$11[i];
      if (i > 0) {
        _M0IPB13StringBuilderPB6Logger11write__char(sb, 44);
      }
      const _p$24 = "{\"type\":";
      sb.val = `${sb.val}${_p$24}`;
      const _p$25 = _M0FP414layooo_2dlyers3ris3cmd3web12json__escape(_M0MP214layooo_2dlyers3ris7RefType8to__code(item.ref_type));
      sb.val = `${sb.val}${_p$25}`;
      const _string_builder$8 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p$26 = ",\"count\":";
      _string_builder$8.val = `${_string_builder$8.val}${_p$26}`;
      _M0MPB13StringBuilder13write__objectGiE(_string_builder$8, item.count);
      const _p$27 = "}";
      _string_builder$8.val = `${_string_builder$8.val}${_p$27}`;
      const _p$28 = _string_builder$8.val;
      sb.val = `${sb.val}${_p$28}`;
      _tmp$4 = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  _M0IPB13StringBuilderPB6Logger11write__char(sb, 93);
  const _p$24 = ",\"by_year\":[";
  sb.val = `${sb.val}${_p$24}`;
  const _bind$12 = by_year.len;
  const _bind$13 = by_year.buf;
  let _tmp$5 = 0;
  while (true) {
    const i = _tmp$5;
    if (i < _bind$12) {
      const item = _bind$13[i];
      if (i > 0) {
        _M0IPB13StringBuilderPB6Logger11write__char(sb, 44);
      }
      const _string_builder$8 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p$25 = "{\"year\":";
      _string_builder$8.val = `${_string_builder$8.val}${_p$25}`;
      _M0MPB13StringBuilder13write__objectGiE(_string_builder$8, item.year);
      const _p$26 = ",\"count\":";
      _string_builder$8.val = `${_string_builder$8.val}${_p$26}`;
      _M0MPB13StringBuilder13write__objectGiE(_string_builder$8, item.count);
      const _p$27 = "}";
      _string_builder$8.val = `${_string_builder$8.val}${_p$27}`;
      const _p$28 = _string_builder$8.val;
      sb.val = `${sb.val}${_p$28}`;
      _tmp$5 = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  _M0IPB13StringBuilderPB6Logger11write__char(sb, 93);
  const _p$25 = ",\"top_keywords\":[";
  sb.val = `${sb.val}${_p$25}`;
  const kw_limit = top_kw.len < 10 ? top_kw.len : 10;
  let _tmp$6 = 0;
  while (true) {
    const i = _tmp$6;
    if (i < kw_limit) {
      if (i > 0) {
        _M0IPB13StringBuilderPB6Logger11write__char(sb, 44);
      }
      if (i < 0 || i >= top_kw.len) {
        $panic();
      }
      const item = top_kw.buf[i];
      const _p$26 = "{\"keyword\":";
      sb.val = `${sb.val}${_p$26}`;
      const _p$27 = _M0FP414layooo_2dlyers3ris3cmd3web12json__escape(item.keyword);
      sb.val = `${sb.val}${_p$27}`;
      const _string_builder$8 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p$28 = ",\"count\":";
      _string_builder$8.val = `${_string_builder$8.val}${_p$28}`;
      _M0MPB13StringBuilder13write__objectGiE(_string_builder$8, item.count);
      const _p$29 = "}";
      _string_builder$8.val = `${_string_builder$8.val}${_p$29}`;
      const _p$30 = _string_builder$8.val;
      sb.val = `${sb.val}${_p$30}`;
      _tmp$6 = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  _M0IPB13StringBuilderPB6Logger11write__char(sb, 93);
  _M0IPB13StringBuilderPB6Logger11write__char(sb, 125);
  return sb.val;
}
export { _M0FP414layooo_2dlyers3ris3cmd3web12ris__convert as ris_convert, _M0FP414layooo_2dlyers3ris3cmd3web19ris__validate__json as ris_validate_json }
