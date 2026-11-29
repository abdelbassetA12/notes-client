


import { useCallback, useEffect, useRef, useState } from "react";
import { PAGINATION_PROFILES, findProfile } from "./paginationProfiles";

const PAGE_SIZES = {
  A4: { width: 794, height: 1123 },
  Letter: { width: 816, height: 1056 },
};

/* ---------- المحرك ---------- */
function paginate(liveRoot, probeHost, page) {
  const profile = findProfile(liveRoot);
  const source = liveRoot.cloneNode(true);

  if (!profile) {
    console.warn("ResumePagination: no profile for this template, rendering as one page.");
    return [{ html: source.outerHTML, overflow: true }];
  }

  // 1) فهرسة الأقسام والعناصر في النسخة المصدر
  const sections = [];
  profile.flows.forEach((flow, fi) => {
    const container = source.querySelector(flow.selector);
    if (!container) return;
    container.setAttribute("data-pg-flow", fi);
    [...container.querySelectorAll(profile.sections)]
      .filter((el) => !el.parentElement.closest(profile.sections))
      .forEach((el) => {
        const entries = profile.entries ? [...el.querySelectorAll(profile.entries)] : [];
        entries.forEach((en, j) => en.setAttribute("data-pg-entry", j));
        el.setAttribute("data-pg-sec", sections.length);
        sections.push({ splittable: entries.length >= 2, count: entries.length });
      });
  });

  // 2) الوحدات غير القابلة للتجزئة بالترتيب الأصلي
  const units = [];
  sections.forEach((s, i) => {
    const n = s.splittable ? s.count : 1;
    for (let e = 0; e < n; e++) units.push({ s: i, e }); // e=0: العنوان + أول عنصر
  });

  // 3) بناء صفحة من نطاق وحدات
  const build = (pageIdx, a, b) => {
    const included = new Map();
    for (let k = a; k <= b; k++) {
      const u = units[k];
      if (!included.has(u.s)) included.set(u.s, new Set());
      included.get(u.s).add(u.e);
    }
    const root = source.cloneNode(true);
    if (pageIdx > 0) {
      profile.firstPageOnly.forEach((sel) =>
        root.querySelectorAll(sel).forEach((n) => n.remove())
      );
    }
    sections.forEach((s, i) => {
      const el = root.querySelector(`[data-pg-sec="${i}"]`);
      if (!el) return;
      const set = included.get(i);
      if (!set) return el.remove();
      if (s.splittable) {
        el.querySelectorAll("[data-pg-entry]").forEach((en) => {
          if (!set.has(Number(en.getAttribute("data-pg-entry")))) en.remove();
        });
        if (!set.has(0)) el.querySelector(profile.title)?.remove();
      }
    });
    profile.flows.forEach((flow, fi) => {
      if (!flow.hideWhenEmpty) return;
      const c = root.querySelector(`[data-pg-flow="${fi}"]`);
      if (c && !c.querySelector("[data-pg-sec]")) c.remove();
    });
    return root;
  };

  // 4) القياس بالارتفاع الحقيقي
  const fits = (root) => {
    probeHost.appendChild(root);
    const ok = root.offsetHeight <= page.height + 1;
    root.remove();
    return ok;
  };

  // 5) توزيع جشع + بحث ثنائي
  const out = [];
  let start = 0;
  let pageIdx = 0;
  while (start < units.length && pageIdx < 60) {
    let lo = start, hi = units.length - 1, best = start; // وحدة واحدة على الأقل لتفادي الحلقة اللانهائية
    while (lo <= hi) {
      const mid = (lo + hi) >> 1;
      if (fits(build(pageIdx, start, mid))) { best = mid; lo = mid + 1; }
      else hi = mid - 1;
    }
    out.push({ html: build(pageIdx, start, best).outerHTML });
    start = best + 1;
    pageIdx++;
  }
  if (!out.length) out.push({ html: build(0, 0, -1).outerHTML });
  return out;
}

/* ---------- المكوّن ---------- */
export default function ResumePagination({ Template, resume, pageSize = "A4" }) {
  const page = PAGE_SIZES[pageSize] || PAGE_SIZES.A4;
  const measureRef = useRef(null);
  const probeRef = useRef(null);
  const [pages, setPages] = useState([]);

  const run = useCallback(() => {
    const root = measureRef.current?.firstElementChild;
    const probe = probeRef.current;
    if (!root || !probe) return;
    const next = paginate(root, probe, page);
    setPages((prev) =>
      prev.length === next.length && prev.every((p, i) => p.html === next[i].html)
        ? prev
        : next
    );
  }, [page.width, page.height]);

  useEffect(() => {
    const el = measureRef.current;
    if (!el) return;
    let raf = 0;
    let cancelled = false;
    const schedule = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => !cancelled && run());
    };
    // أي تغيير في القالب المرسوم (بيانات، تصميم، CSS) يعيد التوزيع
    const mo = new MutationObserver(schedule);
    mo.observe(el, { childList: true, subtree: true, attributes: true, characterData: true });
    document.fonts?.ready.then(schedule);
    schedule();
    return () => {
      cancelled = true;
      cancelAnimationFrame(raf);
      mo.disconnect();
    };
  }, [run, resume, pageSize]);

  const profileCss = PAGINATION_PROFILES.map((p) => p.css?.(page) || "").join("\n");

  return (
    <div
      className="pagination-container"
      style={{ "--page-width": `${page.width}px`, "--page-height": `${page.height}px` }}
    >
      {/* القالب الحي: يُرسم مرة واحدة فقط للقياس */}
      <div ref={measureRef} className="pagination-measure pg-sheet">
        <Template resume={resume} />
      </div>
      {/* منطقة قياس مؤقتة للصفحات المرشحة */}
      <div ref={probeRef} className="pagination-probe pg-sheet" />

      {pages.map((p, index) => (
        <div
          className="resume-page"
          key={index}
          style={p.overflow ? { height: "auto", overflow: "visible" } : undefined}
        >
          <div
            className="resume-page-content pg-sheet"
            dangerouslySetInnerHTML={{ __html: p.html }}
          />
        </div>
      ))}

      <style>{`
        .pagination-container{display:flex;flex-direction:column;align-items:center;gap:30px;width:100%;}
        .pagination-measure,.pagination-probe{position:absolute;left:-99999px;top:0;width:var(--page-width);pointer-events:none;}
        .pagination-measure{visibility:hidden;}
        .pagination-probe{visibility:hidden;}

        /* توحيد مقاس الورقة دون المساس بتصميم القالب */
        .pg-sheet > :first-child{
          width:var(--page-width) !important;
          min-width:var(--page-width) !important;
          max-width:var(--page-width) !important;
          min-height:var(--page-height) !important;
          margin:0 !important;
          box-shadow:none !important;
        }
        ${profileCss}

        .resume-page{position:relative;width:var(--page-width);height:var(--page-height);
          min-width:var(--page-width);max-width:var(--page-width);overflow:hidden;background:#fff;
          box-shadow:0 8px 30px rgba(0,0,0,.12);flex-shrink:0;}
        .resume-page-content{position:absolute;left:0;top:0;width:var(--page-width);}

        @page{size:${pageSize === "Letter" ? "Letter" : "A4"};margin:0;}
        @media print{
          .pagination-container{gap:0;}
          .pagination-measure,.pagination-probe{display:none !important;}
          .resume-page{box-shadow:none;break-after:page;page-break-after:always;}
          .resume-page:last-child{break-after:auto;page-break-after:auto;}
        }
      `}</style>
    </div>
  );
}
