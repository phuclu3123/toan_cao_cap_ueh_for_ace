// Only resolve the slide sets whose bundled PDFs match the reviewed originals.
// Handwritten notes and other editions remain plain citations.
export function studyReferenceHref(reference) {
  const text = String(reference || '').normalize('NFC');
  const page = /· trang PDF ([1-9]\d*)/.exec(text)?.[1];
  if (!page || !Number.isSafeInteger(Number(page))) return null;
  const pnta = /^Slide PNTA · Chương ([1-7]) ·/.exec(text);
  if (pnta) return `/document/slide-pnta-c${pnta[1]}?page=${page}`;
  const lecture = /^Slide LXT · lecture(0[1-8])\.pdf ·/.exec(text);
  if (lecture) return `/document/lxt-lecture-${lecture[1]}?page=${page}`;
  if (text.startsWith('Slide LXT · slides-lec9_Vie.pdf ·')) return `/document/lxt-lecture-09?page=${page}`;
  if (text.startsWith('Slide LXT · cong_thuc_bien_doi_tich_phan_tung_phan.pdf ·')) return `/document/lxt-cong-thuc-bien-doi?page=${page}`;
  return null;
}
