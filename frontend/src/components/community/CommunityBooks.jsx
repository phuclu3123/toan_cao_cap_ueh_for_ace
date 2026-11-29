// Hand-drawn, code-native artwork: no image request, animation loop or SVG filter.
// Decorative only; all controls and question text remain outside the illustration.
export default function CommunityBooks() {
  return <div className="qa-bookplate" aria-hidden="true">
    <svg className="qa-bookplate-open" viewBox="0 0 360 160" fill="none">
      <g strokeLinecap="round" strokeLinejoin="round">
        <path d="m31 44 127-16 27 15 122-12 21 94-131 19-31-12-117 14Z" fill="var(--book-cover)" stroke="var(--book-ink)" strokeWidth="2" />
        <path d="m35 34 123-13 26 16 122-13 16 94-126 18-31-12-118 14Z" fill="var(--book-paper)" stroke="var(--book-ink)" strokeWidth="2.1" />
        <path d="m42 40 115-13 25 16 120-12m-144-4 13 90 24 13m-13-87 13 87m-144-1 112-12 24 13 128-17" stroke="var(--book-ink)" strokeWidth="1.2" />
        <path d="m219 28 8 44 9-10 10 6-8-42" fill="var(--book-ribbon)" stroke="var(--book-ink)" strokeWidth="1.3" />
        <g stroke="var(--book-pencil)" strokeWidth="1.6">
          <path d="m65 56 57-6m-56 17 70-7m-66 19 49-5m-45 17 61-6m-58 17 38-4" />
          <path d="m211 88 4 22 73-9m-63-4c9-30 21 8 30-18s14-1 24-20m-62 51 66-8" />
          <path d="m269 46 17-2m-15 10 19-2m-85 64 52-7" />
        </g>
        <path d="m49 149 66-6m91 7 83-13" stroke="var(--book-ink)" strokeWidth="1.2" opacity=".35" />
        <path d="m313 55 15-8m-3 21 12-2m-186-57 3-7m-16 12-6-6" stroke="var(--book-ribbon)" strokeWidth="2" />
      </g>
    </svg>
    <svg className="qa-bookplate-stack" viewBox="0 0 235 140" fill="none">
      <g stroke="var(--book-ink)" strokeWidth="1.8" strokeLinejoin="round" strokeLinecap="round">
        <path d="m30 91 136-8 28 18-139 10Z" fill="var(--book-cover)" />
        <path d="m31 91 1 17 25 18 136-11 1-14-139 10Z" fill="var(--book-paper)" />
        <path d="m57 111 1 15m-19-24 14 10m13 5 118-9" strokeWidth="1" />
        <path d="m48 68 130-5 23 18-134 7Z" fill="var(--book-ribbon)" />
        <path d="m49 68 1 15 19 17 131-8 1-11-134 7Z" fill="var(--book-paper)" />
        <path d="m69 88 1 12m9-6 112-6" strokeWidth="1" />
        <path d="m77 22 61-12 33 48-63 13Z" fill="var(--book-cover)" />
        <path d="m77 22-4 7 34 49 64-13v-7l-63 13Z" fill="var(--book-paper)" />
        <path d="m92 27 36-7m-31 14 22-4m-9 34 49-10" strokeWidth="1.2" />
        <path d="m180 37 29-16 4 6-29 17-9 1Z" fill="var(--book-ribbon)" />
        <path d="m208 21 5 6m-38 18 5-8" strokeWidth="1" />
      </g>
    </svg>
  </div>;
}
