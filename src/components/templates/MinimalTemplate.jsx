import { useEffect } from "react";
import { useResume, useTemplateDesign } from "../context/ResumeContext";

const TEMPLATE_DEFAULT_DESIGN = {
  sidebarBackground: "#F4F4F2",
  mainBackground: "#FFFFFF",
  headerBackground: "#FFFFFF",
  primaryColor: "#111827",
  nameColor: "#111827",
  headingColor: "#111827",
  subheadingColor: "#52525B",
  textColor: "#27272A",
  linkColor: "#111827",
  dividerColor: "#E4E4E7",
  sidebarTextColor: "#111827",
  fontFamily: "Arial",
  baseFontSize: 10,
  nameFontSize: 32,
  jobTitleFontSize: 10,
  sectionTitleFontSize: 12,
  headingFontSize: 11.5,
  subheadingFontSize: 9.5,
  textFontSize: 9.3,
  dateFontSize: 8.5,
  locationFontSize: 8.5,
  linkFontSize: 8.5,
  sidebarTextFontSize: 10.5,
  profileFontSize: 10.5,
  contactFontSize: 10,
  languageFontSize: 10.5,
  interestFontSize: 10.5,
  skillFontSize: 9.5,
  skillPercentageFontSize: 8,
  pageSize: "A4",
  layout: "single",
  showDividers: true,
  uppercaseTitles: true,
  sectionTitleAlign: "left",
  sectionTitleStyle: "minimal",
  sectionTitleWeight: 700,
  sectionTitleLetterSpacing: 1.8,
  sectionDividerWidth: 40,
  sectionDividerThickness: 2,
  sectionSpacing: 24,
  sectionTitleSpacing: 14,
  entrySpacing: 16,
  showTimeline: false,
  showTimelineDots: true,
  showItemDividers: true,
  headerAlign: "left",
  skillStyle: "bars",
  showPhoto: true,
  photoStyle: "circle",
  photoSize: 132,
  photoBorderWidth: 3,
  photoBorderStyle: "solid",
  photoBorderColor: "#FFFFFF",
  photoObjectFit: "cover",
  photoScale: 100,
  photoRotation: 0,
  photoOpacity: 100,
  photoShadow: "0 8px 22px rgba(26, 61, 54, 0.18)",
  photoMargin: 0,
  showIcons: true,
  photoPositionX: 0,
  photoPositionY: 0,
};

const safe = (value) => value ?? "";
const hasValue = (value) =>
  value !== undefined && value !== null && String(value).trim() !== "";
const hasArray = (value) => Array.isArray(value) && value.length > 0;
const levelValue = (value) => {
  const number = Number(value);
  return Number.isNaN(number) ? 0 : Math.min(100, Math.max(0, number));
};

export default function MinimalTemplate({ resume }) {
  const design = useTemplateDesign(
      "minimal",
      TEMPLATE_DEFAULT_DESIGN
    );
  /*
  const { design: savedDesign, registerTemplateDefaults } = useResume();

  useEffect(() => {
    registerTemplateDefaults("minimal", TEMPLATE_DEFAULT_DESIGN);
  }, [registerTemplateDefaults]);

  const design = { ...TEMPLATE_DEFAULT_DESIGN, ...(savedDesign || {}) };
  */
  const personal = resume?.personal || {};

  const value = (key, fallback) =>
    design?.[key] !== undefined && design?.[key] !== null
      ? design[key]
      : fallback;

  const px = (key, fallback) => `${Number(value(key, fallback))}px`;
  const showPhoto = design.showPhoto !== false;
  const photoSize = Math.max(24, Number(value("photoSize", 132)) || 132);
  const photoScale = Number(value("photoScale", 100)) || 100;
  const photoOpacity = Number(value("photoOpacity", 100));
  const photoRotation = Number(value("photoRotation", 0)) || 0;
  const photoPositionX = Number(value("photoPositionX", 0)) || 0;
  const photoPositionY = Number(value("photoPositionY", 0)) || 0;
  const photoStyle = value("photoStyle", "circle");

  const sectionTitle = (label, side = false) => (
    <h2 className={`mincv-section-title ${side ? "mincv-section-title--side" : ""} mincv-title-${value("sectionTitleStyle", "accent")}`}>
      <span>{label}</span>
    </h2>
  );

  const contactItem = (icon, content) => {
    if (!hasValue(content)) return null;
    return (
      <div className="mincv-contact-item" key={`${icon}-${content}`}>
        {design.showIcons !== false && <span className="mincv-contact-icon">{icon}</span>}
        <span className="mincv-contact-value">{content}</span>
      </div>
    );
  };

  const renderDate = (start, end, present = false) => {
    if (!hasValue(start) && !hasValue(end) && !present) return null;
    return (
      <div className="mincv-date">
        {hasValue(start) && <span>{start}</span>}
        {hasValue(start) && hasValue(end) && <span className="mincv-date-dash">—</span>}
        {hasValue(end) ? <span>{end}</span> : present && <span>{hasValue(start) ? "Present" : ""}</span>}
      </div>
    );
  };

  const renderTimeline = (items, kind) => {
    if (!hasArray(items)) return null;

    const getFields = (item) => {
      switch (kind) {
        case "education":
          return { title: item.degree, subtitle: item.school, location: item.city, description: item.description, start: item.startDate, end: item.endDate };
        case "experience":
          return { title: item.position, subtitle: item.company, location: item.city, description: item.description, start: item.startDate, end: item.endDate };
        case "volunteer":
          return { title: item.role, subtitle: item.organization, location: item.city, description: item.description, start: item.startDate, end: item.endDate };
        case "organizations":
          return { title: item.organization, subtitle: item.role, description: item.description, start: item.startDate, end: item.endDate };
        default:
          return {};
      }
    };

    return (
      <div className="mincv-timeline">
        {items.map((item, index) => {
          const fields = getFields(item);
          return (
            <article className="mincv-timeline-entry" key={item.id || `${kind}-${index}`}>
              {renderDate(fields.start, fields.end, kind !== "education")}
              <div className="mincv-entry-content">
                {hasValue(fields.title) && <h3>{fields.title}</h3>}
                {hasValue(fields.subtitle) && <strong>{fields.subtitle}</strong>}
                {hasValue(fields.location) && <div className="mincv-location">{fields.location}</div>}
                {hasValue(fields.description) && <p>{fields.description}</p>}
              </div>
            </article>
          );
        })}
      </div>
    );
  };

  const renderSimpleEntries = (items, kind) => {
    if (!hasArray(items)) return null;
    const config = {
      projects: (item) => ({ title: item.name, subtitle: item.role, description: item.description, link: item.link, date: [item.startDate, item.endDate].filter(hasValue).join(" — ") }),
      certificates: (item) => ({ title: item.name, subtitle: item.issuer, link: item.link, date: item.date }),
      courses: (item) => ({ title: item.name, subtitle: item.provider, link: item.link, date: item.date }),
      awards: (item) => ({ title: item.title, subtitle: item.issuer, description: item.description, date: item.date }),
      publications: (item) => ({ title: item.title, subtitle: item.publisher, description: item.description, link: item.link, date: item.date }),
    }[kind];

    return (
      <div className="mincv-simple-list">
        {items.map((item, index) => {
          const fields = config(item);
          return (
            <article className="mincv-simple-entry" key={item.id || `${kind}-${index}`}>
              <div className="mincv-simple-copy">
                {hasValue(fields.title) && <h3>{fields.title}</h3>}
                {hasValue(fields.subtitle) && <strong>{fields.subtitle}</strong>}
                {hasValue(fields.description) && <p>{fields.description}</p>}
                {hasValue(fields.link) && (
                  <a className="mincv-link" href={fields.link} target="_blank" rel="noreferrer">
                    {fields.link}
                  </a>
                )}
              </div>
              {hasValue(fields.date) && <span className="mincv-simple-date">{fields.date}</span>}
            </article>
          );
        })}
      </div>
    );
  };

  const renderSkills = () => {
    if (!hasArray(resume?.skills)) return null;
    return (
      <div className={`mincv-skills mincv-skills--${value("skillStyle", "bars")}`}>
        {resume.skills.map((skill, index) => {
          const level = levelValue(skill.level);
          return (
            <div className="mincv-skill" key={skill.id || skill.name || index}>
              <div className="mincv-skill-top">
                <span>{skill.name}</span>
                {value("skillStyle", "bars") === "text" && <strong>{level}%</strong>}
              </div>
              {value("skillStyle", "bars") === "dots" ? (
                <div className="mincv-skill-dots">
                  {[20, 40, 60, 80, 100].map((point) => (
                    <span className={level >= point ? "active" : ""} key={point} />
                  ))}
                </div>
              ) : value("skillStyle", "bars") === "text" ? null : (
                <div className="mincv-skill-bar"><span style={{ width: `${level}%` }} /></div>
              )}
            </div>
          );
        })}
      </div>
    );
  };

  const renderLanguages = () => hasArray(resume?.languages) && (
    <div className="mincv-language-list">
      {resume.languages.map((item, index) => (
        <div className="mincv-language" key={item.id || item.name || index}>
          <span>{item.name}</span><strong>{item.level}</strong>
        </div>
      ))}
    </div>
  );

  const renderInterests = () => hasArray(resume?.interests) && (
    <div className="mincv-interest-list">
      {resume.interests.map((item, index) => {
        const name = typeof item === "string" ? item : item?.name;
        if (!hasValue(name)) return null;
        return <span className="mincv-interest" key={item?.id || `${name}-${index}`}>{name}</span>;
      })}
    </div>
  );

  const renderReferences = () => hasArray(resume?.references) && (
    <div className="mincv-references">
      {resume.references.map((item, index) => (
        <article className="mincv-reference" key={item.id || `${item.name}-${index}`}>
          {hasValue(item.name) && <h3>{item.name}</h3>}
          {hasValue(item.position) && <strong>{item.position}</strong>}
          {hasValue(item.company) && <p>{item.company}</p>}
          {hasValue(item.email) && <p>{item.email}</p>}
          {hasValue(item.phone) && <p>{item.phone}</p>}
        </article>
      ))}
    </div>
  );

  const section = (label, content) => content ? (
    <section className="mincv-section" key={label}>
      {sectionTitle(label)}
      {content}
    </section>
  ) : null;

  const customSections = hasArray(resume?.customSections)
    ? resume.customSections.map((item, index) => (
        <section className="mincv-section" key={item.id || `custom-${index}`}>
          {sectionTitle(item.title || "Additional information")}
          {hasValue(item.description) && <p className="mincv-custom-description">{item.description}</p>}
        </section>
      ))
    : null;

  const mainSections = [
    section("Profile", hasValue(resume?.profile) && <p className="mincv-profile">{resume.profile}</p>),
    section("Experience", renderTimeline(resume?.experience, "experience")),
    section("Education", renderTimeline(resume?.education, "education")),
    section("Skills", renderSkills()),
    section("Projects", renderSimpleEntries(resume?.projects, "projects")),
    section("Certificates", renderSimpleEntries(resume?.certificates, "certificates")),
    section("Courses", renderSimpleEntries(resume?.courses, "courses")),
    section("Volunteer Experience", renderTimeline(resume?.volunteer, "volunteer")),
    section("Awards", renderSimpleEntries(resume?.awards, "awards")),
    section("Publications", renderSimpleEntries(resume?.publications, "publications")),
    section("Organizations", renderTimeline(resume?.organizations, "organizations")),
    section("References", renderReferences()),
    ...(customSections || []),
  ].filter(Boolean);

  const sideSections = [
    hasArray(resume?.languages) && (
      <section className="mincv-side-section" key="languages">
        {sectionTitle("Languages", true)}{renderLanguages()}
      </section>
    ),
    hasArray(resume?.interests) && (
      <section className="mincv-side-section" key="interests">
        {sectionTitle("Interests", true)}{renderInterests()}
      </section>
    ),
  ].filter(Boolean);

  return (
    <div
      className="mincv-paper"
      data-show-dividers={design.showDividers ? "true" : "false"}
      data-show-timeline={design.showTimeline ? "true" : "false"}
      data-show-timeline-dots={design.showTimelineDots ? "true" : "false"}
      data-show-item-dividers={design.showItemDividers ? "true" : "false"}
      style={{
        "--mincv-sidebar": value("sidebarBackground", "#E5F0ED"),
        "--mincv-background": value("mainBackground", "#FFFCF6"),
        "--mincv-header": value("headerBackground", "#CBDEDA"),
        "--mincv-primary": value("primaryColor", "#397D73"),
        "--mincv-name": value("nameColor", "#183B36"),
        "--mincv-heading": value("headingColor", "#24564F"),
        "--mincv-subheading": value("subheadingColor", "#42645E"),
        "--mincv-text": value("textColor", "#394B47"),
        "--mincv-link": value("linkColor", "#397D73"),
        "--mincv-divider": value("dividerColor", "#D3DFDB"),
        "--mincv-sidebar-text": value("sidebarTextColor", "#24564F"),
        "--mincv-font": value("fontFamily", "Arial"),
        "--mincv-base-size": px("baseFontSize", 10),
        "--mincv-name-size": px("nameFontSize", 32),
        "--mincv-job-size": px("jobTitleFontSize", 10),
        "--mincv-section-size": px("sectionTitleFontSize", 12),
        "--mincv-heading-size": px("headingFontSize", 11.5),
        "--mincv-subheading-size": px("subheadingFontSize", 9.5),
        "--mincv-text-size": px("textFontSize", 9.3),
        "--mincv-date-size": px("dateFontSize", 8.5),
        "--mincv-location-size": px("locationFontSize", 8.5),
        "--mincv-link-size": px("linkFontSize", 8.5),
        "--mincv-profile-size": px("profileFontSize", 10.5),
        "--mincv-contact-size": px("contactFontSize", 10),
        "--mincv-language-size": px("languageFontSize", 10.5),
        "--mincv-interest-size": px("interestFontSize", 10.5),
        "--mincv-skill-size": px("skillFontSize", 9.5),
        "--mincv-skill-percent-size": px("skillPercentageFontSize", 8),
        "--mincv-section-spacing": px("sectionSpacing", 24),
        "--mincv-title-spacing": px("sectionTitleSpacing", 14),
        "--mincv-entry-spacing": px("entrySpacing", 16),
        "--mincv-divider-width": px("sectionDividerWidth", 40),
        "--mincv-divider-thickness": px("sectionDividerThickness", 2),
      }}
    >
      <header className="mincv-header" style={{ textAlign: value("headerAlign", "left") }}>
        <div className="mincv-header-inner">
          {showPhoto && (
            <div className="mincv-photo-frame-wrap">
              <div
                className={`mincv-photo-frame ${photoStyle}`}
                style={{
                  width: `${photoSize}px`,
                  height: `${photoSize}px`,
                  borderWidth: `${Number(value("photoBorderWidth", 3)) || 0}px`,
                  borderStyle: value("photoBorderStyle", "solid"),
                  borderColor: value("photoBorderColor", "#FFFCF6"),
                  boxShadow: value("photoShadow", "none"),
                  margin: `${Number(value("photoMargin", 0)) || 0}px`,
                }}
              >
                <img
                  className="mincv-photo"
                  src={personal.photo || "https://placehold.co/300x300/e5f0ed/397d73?text=Photo"}
                  alt="Profile"
                  style={{
                    width: "auto",
                    height: "auto",
                    maxWidth: "none",
                    maxHeight: "none",
                    position: "absolute",
                    left: `calc(50% + ${photoPositionX}%)`,
                    top: `calc(50% + ${photoPositionY}%)`,
                    transform: `translate(-50%, -50%) scale(${photoScale / 100}) rotate(${photoRotation}deg)`,
                    transformOrigin: "center center",
                    opacity: Math.min(100, Math.max(0, photoOpacity)) / 100,
                  }}
                />
              </div>
            </div>
          )}
        
          <div className="mincv-heading">
            <div className="mincv-eyebrow">CURRICULUM VITAE</div>
            <h1>
              {safe(personal.firstName) || "First Name"}{" "}
              <span>{safe(personal.lastName) || "Last Name"}</span>
            </h1>
            {hasValue(personal.jobTitle) && <div className="mincv-job-title">{personal.jobTitle}</div>}
            <div className="mincv-header-rule" />
            <div className="mincv-contact-grid">
              {contactItem("✉", personal.email)}
              {contactItem("☎", personal.phone)}
              {contactItem("⌖", [personal.city, personal.country].filter(hasValue).join(", "))}
              {contactItem("↗", personal.website)}
              {contactItem("⌂", personal.address)}
            </div>
          </div>
        </div>
      </header>

      <div className="mincv-body">
        <main className="mincv-main">{mainSections}</main>
        <aside className="mincv-sidebar">
          <div className="mincv-sidebar-accent" />
          {sideSections}
          {hasValue(personal.country) && (
            <section className="mincv-side-section">
              {sectionTitle("Location", true)}
              <p className="mincv-side-copy">{[personal.city, personal.country].filter(hasValue).join(", ")}</p>
            </section>
          )}
        </aside>
      </div>

      <style>{`
        .mincv-paper {
          width: 794px;
          min-height: 1123px;
          margin: 0 auto;
          background: var(--mincv-background);
          color: var(--mincv-text);
          font-family: var(--mincv-font);
          font-size: var(--mincv-base-size);
          line-height: 1.5;
          box-sizing: border-box;
          overflow: hidden;
          box-shadow: 0 12px 38px rgba(15, 23, 42, .14);
          -webkit-print-color-adjust: exact;
          print-color-adjust: exact;
        }
        .mincv-paper *, .mincv-paper *::before, .mincv-paper *::after { box-sizing: border-box; }
        .mincv-header {
          background: var(--mincv-header);
          padding: 40px 42px 32px;
          border-bottom: 1px solid var(--mincv-divider);
        }
        .mincv-header-inner {
          display: grid;
          grid-template-columns: auto minmax(0, 1fr);
          align-items: center;
          gap: 28px;
        }
        .mincv-photo-frame-wrap { display: flex; align-items: center; justify-content: center; min-width: 0; }
        .mincv-photo-frame {
          position: relative;
          flex: 0 0 auto;
          overflow: hidden;
          isolation: isolate;
          display: block;
          background: var(--mincv-sidebar);
          border-style: solid;
          border-color: var(--mincv-background);
          -webkit-print-color-adjust: exact;
          print-color-adjust: exact;
        }
        .mincv-photo-frame.circle { border-radius: 50%; }
        .mincv-photo-frame.rounded { border-radius: 18px; }
        .mincv-photo-frame.soft { border-radius: 28px; }
        .mincv-photo-frame.square { border-radius: 0; }
        .mincv-photo-frame.pill { border-radius: 999px; }
        .mincv-photo-frame.top-rounded { border-radius: 28px 28px 0 0; }
        .mincv-photo-frame.bottom-rounded { border-radius: 0 0 28px 28px; }
        .mincv-photo {
          display: block;
          max-width: none;
          max-height: none;
          flex: 0 0 auto;
          object-fit: initial;
          object-position: initial;
          transition: transform .2s ease, opacity .2s ease;
          -webkit-print-color-adjust: exact;
          print-color-adjust: exact;
        }
        .mincv-heading { min-width: 0; }
        .mincv-eyebrow {
          color: var(--mincv-primary);
          font-size: 8px;
          font-weight: 700;
          letter-spacing: 3px;
          margin-bottom: 9px;
        }
        .mincv-heading h1 {
          margin: 0;
          color: var(--mincv-name);
          font-size: var(--mincv-name-size);
          line-height: 1.08;
          font-weight: 300;
          letter-spacing: .2px;
          overflow-wrap: anywhere;
        }
        .mincv-heading h1 span { font-weight: 750; }
        .mincv-job-title {
          margin-top: 10px;
          color: var(--mincv-primary);
          font-size: var(--mincv-job-size);
          font-weight: 700;
          letter-spacing: 1.7px;
          text-transform: uppercase;
          overflow-wrap: anywhere;
        }
        .mincv-header-rule { width: 46px; height: 3px; background: var(--mincv-primary); margin: 18px 0 16px; }
        .mincv-contact-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 9px 18px; }
        .mincv-contact-item { display: grid; grid-template-columns: 17px minmax(0, 1fr); gap: 7px; align-items: start; min-width: 0; color: var(--mincv-text); font-size: var(--mincv-contact-size); line-height: 1.4; }
        .mincv-contact-icon { color: var(--mincv-primary); font-weight: 700; text-align: center; }
        .mincv-contact-value { min-width: 0; overflow-wrap: anywhere; }
        .mincv-body { display: grid; grid-template-columns: minmax(0, 1fr) 225px; align-items: stretch; }
        .mincv-main { min-width: 0; padding: 34px 34px 46px 42px; }
        .mincv-sidebar { min-width: 0; position: relative; padding: 35px 23px 35px; background: var(--mincv-sidebar); color: var(--mincv-sidebar-text); }
        .mincv-sidebar-accent { position: absolute; left: 0; top: 0; width: 4px; height: 100%; background: var(--mincv-primary); opacity: .7; }
        .mincv-section { width: 100%; min-width: 0; margin-top: var(--mincv-section-spacing); page-break-inside: auto; }
        .mincv-main > .mincv-section:first-child { margin-top: 0; }
        .mincv-section-title {
          position: relative;
          margin: 0 0 var(--mincv-title-spacing);
          padding: 0 0 9px;
          color: var(--mincv-heading);
          font-size: var(--mincv-section-size);
          line-height: 1.25;
          font-weight: ${Number(value("sectionTitleWeight", 700))};
          letter-spacing: ${Number(value("sectionTitleLetterSpacing", 1.8))}px;
          text-align: ${value("sectionTitleAlign", "left")};
          text-transform: ${value("uppercaseTitles", true) ? "uppercase" : "none"};
          overflow-wrap: anywhere;
        }
        .mincv-section-title::after {
          content: "";
          position: absolute;
          left: 0;
          bottom: 0;
          width: var(--mincv-divider-width);
          height: var(--mincv-divider-thickness);
          background: var(--mincv-primary);
        }
        .mincv-section-title.mincv-title-plain { padding-bottom: 0; }
        .mincv-section-title.mincv-title-plain::after { display: none; }
        .mincv-section-title.mincv-title-minimal::after { width: 100%; height: 1px; opacity: .45; }
        .mincv-section-title--side { color: var(--mincv-sidebar-text); }
        .mincv-section-title--side::after { background: var(--mincv-primary); }
        .mincv-paper[data-show-dividers="false"] .mincv-section-title::after { display: none; }
        .mincv-paper[data-show-dividers="false"] .mincv-section-title { padding-bottom: 0; }
        .mincv-profile, .mincv-custom-description {
          margin: 0;
          color: var(--mincv-text);
          font-size: var(--mincv-profile-size);
          line-height: 1.65;
          overflow-wrap: anywhere;
        }
        .mincv-timeline { display: flex; flex-direction: column; gap: var(--mincv-entry-spacing); }
        .mincv-timeline-entry { display: grid; grid-template-columns: 72px minmax(0, 1fr); gap: 15px; min-width: 0; page-break-inside: avoid; }
        .mincv-date { display: flex; flex-direction: column; gap: 1px; padding-top: 2px; color: var(--mincv-subheading); font-size: var(--mincv-date-size); line-height: 1.4; text-transform: uppercase; letter-spacing: .2px; overflow-wrap: anywhere; }
        .mincv-date-dash { opacity: .65; }
        .mincv-entry-content { position: relative; min-width: 0; padding-left: 14px; border-left: 1px solid var(--mincv-divider); }
        .mincv-entry-content::before { content: ""; position: absolute; left: -4px; top: 5px; width: 7px; height: 7px; border-radius: 50%; background: var(--mincv-primary); }
        .mincv-paper[data-show-timeline="false"] .mincv-entry-content { border-left: 0; padding-left: 0; }
        .mincv-paper[data-show-timeline="false"] .mincv-entry-content::before,
        .mincv-paper[data-show-timeline-dots="false"] .mincv-entry-content::before { display: none; }
        .mincv-paper[data-show-timeline="false"] .mincv-timeline-entry { grid-template-columns: 72px minmax(0, 1fr); }
        .mincv-entry-content h3, .mincv-simple-entry h3, .mincv-reference h3 { margin: 0; color: var(--mincv-text); font-size: var(--mincv-heading-size); font-weight: 700; line-height: 1.35; overflow-wrap: anywhere; }
        .mincv-entry-content strong, .mincv-simple-entry strong { display: block; margin-top: 3px; color: var(--mincv-subheading); font-size: var(--mincv-subheading-size); line-height: 1.4; font-weight: 650; overflow-wrap: anywhere; }
        .mincv-location { margin-top: 3px; color: var(--mincv-subheading); font-size: var(--mincv-location-size); overflow-wrap: anywhere; }
        .mincv-entry-content p, .mincv-simple-entry p { margin: 6px 0 0; color: var(--mincv-text); font-size: var(--mincv-text-size); line-height: 1.55; overflow-wrap: anywhere; }
        .mincv-simple-list { display: flex; flex-direction: column; }
        .mincv-simple-entry { display: grid; grid-template-columns: minmax(0, 1fr) auto; gap: 16px; padding-bottom: 13px; margin-bottom: 13px; border-bottom: 1px solid var(--mincv-divider); min-width: 0; page-break-inside: avoid; }
        .mincv-simple-entry:last-child { margin-bottom: 0; }
        .mincv-paper[data-show-item-dividers="false"] .mincv-simple-entry { border-bottom: 0; padding-bottom: 0; }
        .mincv-simple-date { color: var(--mincv-subheading); font-size: var(--mincv-date-size); white-space: nowrap; }
        .mincv-link { display: block; margin-top: 5px; color: var(--mincv-link); font-size: var(--mincv-link-size); line-height: 1.4; text-decoration: none; overflow-wrap: anywhere; }
        .mincv-link:hover { text-decoration: underline; }
        .mincv-skills { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 14px 22px; }
        .mincv-skill { min-width: 0; }
        .mincv-skill-top { display: flex; justify-content: space-between; align-items: center; gap: 8px; margin-bottom: 6px; color: var(--mincv-text); font-size: var(--mincv-skill-size); font-weight: 600; }
        .mincv-skill-top span { min-width: 0; overflow-wrap: anywhere; }
        .mincv-skill-top strong { color: var(--mincv-subheading); font-size: var(--mincv-skill-percent-size); font-weight: 500; }
        .mincv-skill-bar { width: 100%; height: 5px; background: var(--mincv-divider); overflow: hidden; border-radius: 20px; }
        .mincv-skill-bar span { display: block; height: 100%; background: var(--mincv-primary); border-radius: inherit; }
        .mincv-skill-dots { display: flex; gap: 5px; }
        .mincv-skill-dots span { width: 7px; height: 7px; border-radius: 50%; background: var(--mincv-divider); }
        .mincv-skill-dots span.active { background: var(--mincv-primary); }
        .mincv-side-section { margin: 0 0 26px; }
        .mincv-side-section:last-child { margin-bottom: 0; }
        .mincv-language-list { display: flex; flex-direction: column; gap: 10px; }
        .mincv-language { display: flex; justify-content: space-between; align-items: flex-start; gap: 8px; padding-bottom: 8px; border-bottom: 1px solid color-mix(in srgb, var(--mincv-sidebar-text) 16%, transparent); color: var(--mincv-sidebar-text); font-size: var(--mincv-language-size); }
        .mincv-language:last-child { border-bottom: 0; padding-bottom: 0; }
        .mincv-language strong { font-size: calc(var(--mincv-language-size) - 1px); font-weight: 600; opacity: .75; text-align: right; }
        .mincv-interest-list { display: flex; flex-wrap: wrap; gap: 7px; }
        .mincv-interest { max-width: 100%; padding: 5px 8px; border: 1px solid color-mix(in srgb, var(--mincv-primary) 35%, transparent); border-radius: 999px; color: var(--mincv-sidebar-text); font-size: var(--mincv-interest-size); overflow-wrap: anywhere; }
        .mincv-side-copy { margin: 0; font-size: var(--mincv-profile-size); line-height: 1.5; overflow-wrap: anywhere; }
        .mincv-references { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 16px; }
        .mincv-reference { min-width: 0; padding-left: 11px; border-left: 2px solid var(--mincv-primary); page-break-inside: avoid; }
        .mincv-reference strong { display: block; margin-top: 3px; color: var(--mincv-primary); font-size: var(--mincv-subheading-size); overflow-wrap: anywhere; }
        .mincv-reference p { margin: 3px 0 0; color: var(--mincv-text); font-size: var(--mincv-text-size); overflow-wrap: anywhere; }
        @page { size: A4; margin: 0; }
        @media print {
          .mincv-paper { width: 794px; min-height: 1123px; margin: 0; box-shadow: none; }
          .mincv-header, .mincv-sidebar { -webkit-print-color-adjust: exact; print-color-adjust: exact; }
          .mincv-photo-frame { overflow: hidden; }
        }
        @media (max-width: 850px) { .mincv-paper { width: 100%; min-height: auto; } }
        @media (max-width: 650px) {
          .mincv-header { padding: 28px 22px 24px; }
          .mincv-header-inner { grid-template-columns: 1fr; gap: 18px; }
          .mincv-photo-frame-wrap { justify-content: flex-start; }
          .mincv-body { grid-template-columns: 1fr; }
          .mincv-main { padding: 28px 22px; }
          .mincv-sidebar { padding: 27px 22px; }
          .mincv-sidebar-accent { width: 100%; height: 3px; }
          .mincv-contact-grid { grid-template-columns: 1fr; }
          .mincv-timeline-entry { grid-template-columns: 1fr; gap: 5px; }
          .mincv-date { flex-direction: row; flex-wrap: wrap; gap: 4px; }
          .mincv-skills, .mincv-references { grid-template-columns: 1fr; }
          .mincv-simple-entry { grid-template-columns: 1fr; gap: 5px; }
          .mincv-simple-date { white-space: normal; }
        }

        /* Minimal visual identity overrides */

        .mincv-header { border-bottom: 1px solid var(--mincv-divider); padding-top: 34px; padding-bottom: 28px; }
        .mincv-body { grid-template-columns: 1fr; }
        .mincv-main { order: 1; padding-top: 30px; }
        .mincv-sidebar { order: 2; border-top: 1px solid var(--mincv-divider); border-right: 0; }
        .mincv-sidebar-accent { display: none; }
        .mincv-section-title { letter-spacing: .6px; }
        .mincv-section-title::after { width: 100%; height: 1px; opacity: .8; }
        .mincv-header-rule { background: var(--mincv-divider); }
       
        .mincv-photo-frame {
  box-shadow: none !important;
}
        .mincv-skills { grid-template-columns: 1fr 1fr; }
        
            `}</style>
    </div>
  );
}
