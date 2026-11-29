/**
 * PAGINATION_PROFILES
 * -------------------
 * وصف بنية كل قالب لمحرك التقسيم.
 *
 *  root          : محدد جذر الورقة
 *  flows         : الحاويات التي يتدفق فيها المحتوى بالترتيب
 *  sections      : محدد الأقسام داخل الحاويات
 *  entries       : العناصر القابلة للفصل بين الصفحات (قسم بلا عناصر يبقى كتلة واحدة)
 *  title         : عنوان القسم (يُحذف عند استكمال القسم في صفحة تالية)
 *  firstPageOnly : عناصر تظهر في الصفحة الأولى فقط
 *  css(page)     : تعطيل القيم الثابتة (min-height:1123px ...) ليعمل Letter وغيره
 */

/* ------------------------------------------------------------------ */
/* CSS مشترك                                                           */
/* ------------------------------------------------------------------ */

/**
 * يسمح للمحرك وحده بتقرير مكان الفصل.
 * أي page-break-inside: avoid على قسم كامل يدفعه كله إلى الصفحة التالية
 * ويترك فراغاً في الصفحة الأولى، وهذا هو سبب المشكلة التي ظهرت.
 */
const allowBreaks = (selectors) =>
  `${selectors.map((s) => `.pg-sheet ${s}`).join(",")}{page-break-inside:auto !important;break-inside:auto !important;}`;

/* ------------------------------------------------------------------ */
/* مصنع القوالب ذات الشريط الجانبي (header + main | sidebar)           */
/* ------------------------------------------------------------------ */

/**
 * @param {string} name   اسم الـ profile
 * @param {string} p      بادئة الـ classes في القالب
 * @param {object} [opts]
 * @param {boolean} [opts.splitBlocks=true] اعتبار عناصر المهارات والمراجع قابلة للفصل
 *                                          حتى لا تُدفع شبكة كاملة إلى صفحة جديدة
 */
const makeSidebarProfile = (name, p, { splitBlocks = true } = {}) => ({
  name,
  root: `.${p}-paper`,
  flows: [{ selector: `.${p}-main`, hideWhenEmpty: false }],
  sections: `.${p}-section`,
  entries: [
    `.${p}-timeline-entry`,
    `.${p}-simple-entry`,
    ...(splitBlocks ? [`.${p}-skill`, `.${p}-reference`] : []),
  ].join(", "),
  title: `.${p}-section-title`,
  // الشريط الجانبي ليس تدفقاً: محتواه في الصفحة الأولى فقط، ويبقى العمود بلونه
  firstPageOnly: [`.${p}-header`, `.${p}-side-section`],
  css: (page) => `
    .pg-sheet .${p}-paper{min-height:${page.height}px !important;display:flex !important;flex-direction:column !important;}
    .pg-sheet .${p}-header{flex:0 0 auto !important;}
    .pg-sheet .${p}-body{flex:1 1 auto !important;}
    ${allowBreaks([`.${p}-section`, `.${p}-timeline`, `.${p}-simple-list`, `.${p}-skills`, `.${p}-references`])}
  `,
});

/* ------------------------------------------------------------------ */
/* القوالب                                                             */
/* ------------------------------------------------------------------ */

export const PAGINATION_PROFILES = [
  /* Pro: الـ header داخل main، والشريط الجانبي عمود grid حقيقي */
  {
    name: "pro",
    root: ".eu2-paper",
    flows: [{ selector: ".eu2-main", hideWhenEmpty: false }],
    sections: ".eu2-section",
    entries: ".eu2-entry, .eu2-simple-entry, .eu2-reference, .eu2-skill",
    title: ".eu2-section-title",
    firstPageOnly: [".eu2-header", ".eu2-photo-wrap", ".eu2-sidebar-body"],
    css: (page) => `
      .pg-sheet .eu2-paper{min-height:${page.height}px !important;}
      .pg-sheet .eu2-sidebar{min-height:${page.height}px !important;}
      ${allowBreaks([".eu2-section", ".eu2-timeline", ".eu2-skills", ".eu2-references"])}
    `,
  },

  /* Minimal: عمود واحد، والشريط الجانبي يأتي بعد main كتدفق ثانٍ */
  {
    name: "minimal",
    root: ".mincv-paper",
    flows: [
      { selector: ".mincv-main", hideWhenEmpty: true },
      { selector: ".mincv-sidebar", hideWhenEmpty: true },
    ],
    sections: ".mincv-section, .mincv-side-section",
    entries: ".mincv-timeline-entry, .mincv-simple-entry",
    title: ".mincv-section-title",
    firstPageOnly: [".mincv-header"],
    css: () => "",
  },

  /* Modern */
  {
    name: "modern",
    root: ".qvmt-paper",
    flows: [{ selector: ".qvmt-main", hideWhenEmpty: false }],
    sections: ".qvmt-section",
    entries: ".qvmt-entry, .qvmt-simple-entry",
    title: ".qvmt-section-title",
    firstPageOnly: [".qvmt-header", ".qvmt-photo-wrap", ".qvmt-sidebar-body"],
    css: (page) =>
      `.pg-sheet .qvmt-sidebar{min-height:${page.height}px !important;}`,
  },

  /* القوالب المتطابقة البنية */
  makeSidebarProfile("nordic",    "nordcv"),
  makeSidebarProfile("prestige",  "prstg"),
  makeSidebarProfile("tech",      "techcv"),
  makeSidebarProfile("corporate", "corp"),
  makeSidebarProfile("creative",  "crtv"),
  makeSidebarProfile("elegant",   "elgcv"),
  makeSidebarProfile("executive", "execv"),
];

/* ------------------------------------------------------------------ */
/* البحث                                                               */
/* ------------------------------------------------------------------ */

const PROFILE_BY_NAME = new Map(PAGINATION_PROFILES.map((p) => [p.name, p]));

export const findProfile = (rootEl) =>
  rootEl ? PAGINATION_PROFILES.find((p) => rootEl.matches(p.root)) || null : null;

export const getProfileByName = (name) => PROFILE_BY_NAME.get(name) || null;

/* فحص مبكر في التطوير: اسم مكرر أو root مكرر */
if (process.env.NODE_ENV !== "production") {
  const roots = new Set();
  PAGINATION_PROFILES.forEach((p) => {
    if (roots.has(p.root)) console.warn(`[pagination] root مكرر: ${p.root}`);
    roots.add(p.root);
  });
  if (PROFILE_BY_NAME.size !== PAGINATION_PROFILES.length)
    console.warn("[pagination] يوجد اسما profile مكرران");
}
