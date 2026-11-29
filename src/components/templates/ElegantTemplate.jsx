 import { useEffect } from "react";
import { useResume, useTemplateDesign } from "../context/ResumeContext";

const TEMPLATE_DEFAULT_DESIGN = {
  sidebarBackground: "#E5F0ED",
  mainBackground: "#FFFCF6",
  headerBackground: "#CBDEDA",
  primaryColor: "#397D73",
  nameColor: "#183B36",
  headingColor: "#24564F",
  subheadingColor: "#42645E",
  textColor: "#394B47",
  linkColor: "#397D73",
  dividerColor: "#D3DFDB",
  sidebarTextColor: "#24564F",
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
  sectionTitleStyle: "accent",
  sectionTitleWeight: 700,
  sectionTitleLetterSpacing: 1.8,
  sectionDividerWidth: 40,
  sectionDividerThickness: 2,
  sectionSpacing: 24,
  sectionTitleSpacing: 14,
  entrySpacing: 16,
  showTimeline: true,
  showTimelineDots: true,
  showItemDividers: true,
  headerAlign: "left",
  skillStyle: "bars",
  showPhoto: true,
  photoStyle: "circle",
  photoSize: 132,
  photoBorderWidth: 3,
  photoBorderStyle: "solid",
  photoBorderColor: "#FFFCF6",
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

export default function ElegantTemplate({ resume }) {

 const design = useTemplateDesign(
      "elegantTemplate",
      TEMPLATE_DEFAULT_DESIGN
    );
/*
  const { design: savedDesign, registerTemplateDefaults } = useResume();

  useEffect(() => {
    registerTemplateDefaults("elegant", TEMPLATE_DEFAULT_DESIGN);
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
    <h2 className={`elgcv-section-title ${side ? "elgcv-section-title--side" : ""} elgcv-title-${value("sectionTitleStyle", "accent")}`}>
      <span>{label}</span>
    </h2>
  );

  const contactItem = (icon, content) => {
    if (!hasValue(content)) return null;
    return (
      <div className="elgcv-contact-item" key={`${icon}-${content}`}>
        {design.showIcons !== false && <span className="elgcv-contact-icon">{icon}</span>}
        <span className="elgcv-contact-value">{content}</span>
      </div>
    );
  };

  const renderDate = (start, end, present = false) => {
    if (!hasValue(start) && !hasValue(end) && !present) return null;
    return (
      <div className="elgcv-date">
        {hasValue(start) && <span>{start}</span>}
        {hasValue(start) && hasValue(end) && <span className="elgcv-date-dash">—</span>}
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
      <div className="elgcv-timeline">
        {items.map((item, index) => {
          const fields = getFields(item);
          return (
            <article className="elgcv-timeline-entry" key={item.id || `${kind}-${index}`}>
              {renderDate(fields.start, fields.end, kind !== "education")}
              <div className="elgcv-entry-content">
                {hasValue(fields.title) && <h3>{fields.title}</h3>}
                {hasValue(fields.subtitle) && <strong>{fields.subtitle}</strong>}
                {hasValue(fields.location) && <div className="elgcv-location">{fields.location}</div>}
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
      <div className="elgcv-simple-list">
        {items.map((item, index) => {
          const fields = config(item);
          return (
            <article className="elgcv-simple-entry" key={item.id || `${kind}-${index}`}>
              <div className="elgcv-simple-copy">
                {hasValue(fields.title) && <h3>{fields.title}</h3>}
                {hasValue(fields.subtitle) && <strong>{fields.subtitle}</strong>}
                {hasValue(fields.description) && <p>{fields.description}</p>}
                {hasValue(fields.link) && (
                  <a className="elgcv-link" href={fields.link} target="_blank" rel="noreferrer">
                    {fields.link}
                  </a>
                )}
              </div>
              {hasValue(fields.date) && <span className="elgcv-simple-date">{fields.date}</span>}
            </article>
          );
        })}
      </div>
    );
  };

  const renderSkills = () => {
    if (!hasArray(resume?.skills)) return null;
    return (
      <div className={`elgcv-skills elgcv-skills--${value("skillStyle", "bars")}`}>
        {resume.skills.map((skill, index) => {
          const level = levelValue(skill.level);
          return (
            <div className="elgcv-skill" key={skill.id || skill.name || index}>
              <div className="elgcv-skill-top">
                <span>{skill.name}</span>
                {value("skillStyle", "bars") === "text" && <strong>{level}%</strong>}
              </div>
              {value("skillStyle", "bars") === "dots" ? (
                <div className="elgcv-skill-dots">
                  {[20, 40, 60, 80, 100].map((point) => (
                    <span className={level >= point ? "active" : ""} key={point} />
                  ))}
                </div>
              ) : value("skillStyle", "bars") === "text" ? null : (
                <div className="elgcv-skill-bar"><span style={{ width: `${level}%` }} /></div>
              )}
            </div>
          );
        })}
      </div>
    );
  };

  const renderLanguages = () => hasArray(resume?.languages) && (
    <div className="elgcv-language-list">
      {resume.languages.map((item, index) => (
        <div className="elgcv-language" key={item.id || item.name || index}>
          <span>{item.name}</span><strong>{item.level}</strong>
        </div>
      ))}
    </div>
  );

  const renderInterests = () => hasArray(resume?.interests) && (
    <div className="elgcv-interest-list">
      {resume.interests.map((item, index) => {
        const name = typeof item === "string" ? item : item?.name;
        if (!hasValue(name)) return null;
        return <span className="elgcv-interest" key={item?.id || `${name}-${index}`}>{name}</span>;
      })}
    </div>
  );

  const renderReferences = () => hasArray(resume?.references) && (
    <div className="elgcv-references">
      {resume.references.map((item, index) => (
        <article className="elgcv-reference" key={item.id || `${item.name}-${index}`}>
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
    <section className="elgcv-section" key={label}>
      {sectionTitle(label)}
      {content}
    </section>
  ) : null;

  const customSections = hasArray(resume?.customSections)
    ? resume.customSections.map((item, index) => (
        <section className="elgcv-section" key={item.id || `custom-${index}`}>
          {sectionTitle(item.title || "Additional information")}
          {hasValue(item.description) && <p className="elgcv-custom-description">{item.description}</p>}
        </section>
      ))
    : null;

  const mainSections = [
    section("Profile", hasValue(resume?.profile) && <p className="elgcv-profile">{resume.profile}</p>),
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
      <section className="elgcv-side-section" key="languages">
        {sectionTitle("Languages", true)}{renderLanguages()}
      </section>
    ),
    hasArray(resume?.interests) && (
      <section className="elgcv-side-section" key="interests">
        {sectionTitle("Interests", true)}{renderInterests()}
      </section>
    ),
  ].filter(Boolean);

  return (
    <div
      className="elgcv-paper"
      data-show-dividers={design.showDividers ? "true" : "false"}
      data-show-timeline={design.showTimeline ? "true" : "false"}
      data-show-timeline-dots={design.showTimelineDots ? "true" : "false"}
      data-show-item-dividers={design.showItemDividers ? "true" : "false"}
      style={{
        "--elgcv-sidebar": value("sidebarBackground", "#E5F0ED"),
        "--elgcv-background": value("mainBackground", "#FFFCF6"),
        "--elgcv-header": value("headerBackground", "#CBDEDA"),
        "--elgcv-primary": value("primaryColor", "#397D73"),
        "--elgcv-name": value("nameColor", "#183B36"),
        "--elgcv-heading": value("headingColor", "#24564F"),
        "--elgcv-subheading": value("subheadingColor", "#42645E"),
        "--elgcv-text": value("textColor", "#394B47"),
        "--elgcv-link": value("linkColor", "#397D73"),
        "--elgcv-divider": value("dividerColor", "#D3DFDB"),
        "--elgcv-sidebar-text": value("sidebarTextColor", "#24564F"),
        "--elgcv-font": value("fontFamily", "Arial"),
        "--elgcv-base-size": px("baseFontSize", 10),
        "--elgcv-name-size": px("nameFontSize", 32),
        "--elgcv-job-size": px("jobTitleFontSize", 10),
        "--elgcv-section-size": px("sectionTitleFontSize", 12),
        "--elgcv-heading-size": px("headingFontSize", 11.5),
        "--elgcv-subheading-size": px("subheadingFontSize", 9.5),
        "--elgcv-text-size": px("textFontSize", 9.3),
        "--elgcv-date-size": px("dateFontSize", 8.5),
        "--elgcv-location-size": px("locationFontSize", 8.5),
        "--elgcv-link-size": px("linkFontSize", 8.5),
        "--elgcv-profile-size": px("profileFontSize", 10.5),
        "--elgcv-contact-size": px("contactFontSize", 10),
        "--elgcv-language-size": px("languageFontSize", 10.5),
        "--elgcv-interest-size": px("interestFontSize", 10.5),
        "--elgcv-skill-size": px("skillFontSize", 9.5),
        "--elgcv-skill-percent-size": px("skillPercentageFontSize", 8),
        "--elgcv-section-spacing": px("sectionSpacing", 24),
        "--elgcv-title-spacing": px("sectionTitleSpacing", 14),
        "--elgcv-entry-spacing": px("entrySpacing", 16),
        "--elgcv-divider-width": px("sectionDividerWidth", 40),
        "--elgcv-divider-thickness": px("sectionDividerThickness", 2),
      }}
    >
      <header className="elgcv-header" style={{ textAlign: value("headerAlign", "left") }}>
        <div className="elgcv-header-inner">
          {showPhoto && (
            <div className="elgcv-photo-frame-wrap">
              <div
                className={`elgcv-photo-frame ${photoStyle}`}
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
                  className="elgcv-photo"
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
          <div className="elgcv-heading">
            <div className="elgcv-eyebrow">CURRICULUM VITAE</div>
            <h1>
              {safe(personal.firstName) || "First Name"}{" "}
              <span>{safe(personal.lastName) || "Last Name"}</span>
            </h1>
            {hasValue(personal.jobTitle) && <div className="elgcv-job-title">{personal.jobTitle}</div>}
            <div className="elgcv-header-rule" />
            <div className="elgcv-contact-grid">
              {contactItem("✉", personal.email)}
              {contactItem("☎", personal.phone)}
              {contactItem("⌖", [personal.city, personal.country].filter(hasValue).join(", "))}
              {contactItem("↗", personal.website)}
              {contactItem("⌂", personal.address)}
            </div>
          </div>
        </div>
      </header>

      <div className="elgcv-body">
        <main className="elgcv-main">{mainSections}</main>
        <aside className="elgcv-sidebar">
          <div className="elgcv-sidebar-accent" />
          {sideSections}
          {hasValue(personal.country) && (
            <section className="elgcv-side-section">
              {sectionTitle("Location", true)}
              <p className="elgcv-side-copy">{[personal.city, personal.country].filter(hasValue).join(", ")}</p>
            </section>
          )}
        </aside>
      </div>

      <style>{`
        .elgcv-paper {
          width: 794px;
          min-height: 1123px;
          margin: 0 auto;
          background: var(--elgcv-background);
          color: var(--elgcv-text);
          font-family: var(--elgcv-font);
          font-size: var(--elgcv-base-size);
          line-height: 1.5;
          box-sizing: border-box;
          overflow: hidden;
          box-shadow: 0 12px 38px rgba(15, 23, 42, .14);
          -webkit-print-color-adjust: exact;
          print-color-adjust: exact;
        }
        .elgcv-paper *, .elgcv-paper *::before, .elgcv-paper *::after { box-sizing: border-box; }
        .elgcv-header {
          background: var(--elgcv-header);
          padding: 40px 42px 32px;
          border-bottom: 1px solid var(--elgcv-divider);
        }
        .elgcv-header-inner {
          display: grid;
          grid-template-columns: auto minmax(0, 1fr);
          align-items: center;
          gap: 28px;
        }
        .elgcv-photo-frame-wrap { display: flex; align-items: center; justify-content: center; min-width: 0; }
        .elgcv-photo-frame {
          position: relative;
          flex: 0 0 auto;
          overflow: hidden;
          isolation: isolate;
          display: block;
          background: var(--elgcv-sidebar);
          border-style: solid;
          border-color: var(--elgcv-background);
          -webkit-print-color-adjust: exact;
          print-color-adjust: exact;
        }
        .elgcv-photo-frame.circle { border-radius: 50%; }
        .elgcv-photo-frame.rounded { border-radius: 18px; }
        .elgcv-photo-frame.soft { border-radius: 28px; }
        .elgcv-photo-frame.square { border-radius: 0; }
        .elgcv-photo-frame.pill { border-radius: 999px; }
        .elgcv-photo-frame.top-rounded { border-radius: 28px 28px 0 0; }
        .elgcv-photo-frame.bottom-rounded { border-radius: 0 0 28px 28px; }
        .elgcv-photo {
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
        .elgcv-heading { min-width: 0; }
        .elgcv-eyebrow {
          color: var(--elgcv-primary);
          font-size: 8px;
          font-weight: 700;
          letter-spacing: 3px;
          margin-bottom: 9px;
        }
        .elgcv-heading h1 {
          margin: 0;
          color: var(--elgcv-name);
          font-size: var(--elgcv-name-size);
          line-height: 1.08;
          font-weight: 300;
          letter-spacing: .2px;
          overflow-wrap: anywhere;
        }
        .elgcv-heading h1 span { font-weight: 750; }
        .elgcv-job-title {
          margin-top: 10px;
          color: var(--elgcv-primary);
          font-size: var(--elgcv-job-size);
          font-weight: 700;
          letter-spacing: 1.7px;
          text-transform: uppercase;
          overflow-wrap: anywhere;
        }
        .elgcv-header-rule { width: 46px; height: 3px; background: var(--elgcv-primary); margin: 18px 0 16px; }
        .elgcv-contact-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 9px 18px; }
        .elgcv-contact-item { display: grid; grid-template-columns: 17px minmax(0, 1fr); gap: 7px; align-items: start; min-width: 0; color: var(--elgcv-text); font-size: var(--elgcv-contact-size); line-height: 1.4; }
        .elgcv-contact-icon { color: var(--elgcv-primary); font-weight: 700; text-align: center; }
        .elgcv-contact-value { min-width: 0; overflow-wrap: anywhere; }
        .elgcv-body { display: grid; grid-template-columns: minmax(0, 1fr) 225px; align-items: stretch; }
        .elgcv-main { min-width: 0; padding: 34px 34px 46px 42px; }
        .elgcv-sidebar { min-width: 0; position: relative; padding: 35px 23px 35px; background: var(--elgcv-sidebar); color: var(--elgcv-sidebar-text); }
        .elgcv-sidebar-accent { position: absolute; left: 0; top: 0; width: 4px; height: 100%; background: var(--elgcv-primary); opacity: .7; }
        .elgcv-section { width: 100%; min-width: 0; margin-top: var(--elgcv-section-spacing); page-break-inside: auto; }
        .elgcv-main > .elgcv-section:first-child { margin-top: 0; }
        .elgcv-section-title {
          position: relative;
          margin: 0 0 var(--elgcv-title-spacing);
          padding: 0 0 9px;
          color: var(--elgcv-heading);
          font-size: var(--elgcv-section-size);
          line-height: 1.25;
          font-weight: ${Number(value("sectionTitleWeight", 700))};
          letter-spacing: ${Number(value("sectionTitleLetterSpacing", 1.8))}px;
          text-align: ${value("sectionTitleAlign", "left")};
          text-transform: ${value("uppercaseTitles", true) ? "uppercase" : "none"};
          overflow-wrap: anywhere;
        }
        .elgcv-section-title::after {
          content: "";
          position: absolute;
          left: 0;
          bottom: 0;
          width: var(--elgcv-divider-width);
          height: var(--elgcv-divider-thickness);
          background: var(--elgcv-primary);
        }
        .elgcv-section-title.elgcv-title-plain { padding-bottom: 0; }
        .elgcv-section-title.elgcv-title-plain::after { display: none; }
        .elgcv-section-title.elgcv-title-minimal::after { width: 100%; height: 1px; opacity: .45; }
        .elgcv-section-title--side { color: var(--elgcv-sidebar-text); }
        .elgcv-section-title--side::after { background: var(--elgcv-primary); }
        .elgcv-paper[data-show-dividers="false"] .elgcv-section-title::after { display: none; }
        .elgcv-paper[data-show-dividers="false"] .elgcv-section-title { padding-bottom: 0; }
        .elgcv-profile, .elgcv-custom-description {
          margin: 0;
          color: var(--elgcv-text);
          font-size: var(--elgcv-profile-size);
          line-height: 1.65;
          overflow-wrap: anywhere;
        }
        .elgcv-timeline { display: flex; flex-direction: column; gap: var(--elgcv-entry-spacing); }
        .elgcv-timeline-entry { display: grid; grid-template-columns: 72px minmax(0, 1fr); gap: 15px; min-width: 0; page-break-inside: avoid; }
        .elgcv-date { display: flex; flex-direction: column; gap: 1px; padding-top: 2px; color: var(--elgcv-subheading); font-size: var(--elgcv-date-size); line-height: 1.4; text-transform: uppercase; letter-spacing: .2px; overflow-wrap: anywhere; }
        .elgcv-date-dash { opacity: .65; }
        .elgcv-entry-content { position: relative; min-width: 0; padding-left: 14px; border-left: 1px solid var(--elgcv-divider); }
        .elgcv-entry-content::before { content: ""; position: absolute; left: -4px; top: 5px; width: 7px; height: 7px; border-radius: 50%; background: var(--elgcv-primary); }
        .elgcv-paper[data-show-timeline="false"] .elgcv-entry-content { border-left: 0; padding-left: 0; }
        .elgcv-paper[data-show-timeline="false"] .elgcv-entry-content::before,
        .elgcv-paper[data-show-timeline-dots="false"] .elgcv-entry-content::before { display: none; }
        .elgcv-paper[data-show-timeline="false"] .elgcv-timeline-entry { grid-template-columns: 72px minmax(0, 1fr); }
        .elgcv-entry-content h3, .elgcv-simple-entry h3, .elgcv-reference h3 { margin: 0; color: var(--elgcv-text); font-size: var(--elgcv-heading-size); font-weight: 700; line-height: 1.35; overflow-wrap: anywhere; }
        .elgcv-entry-content strong, .elgcv-simple-entry strong { display: block; margin-top: 3px; color: var(--elgcv-subheading); font-size: var(--elgcv-subheading-size); line-height: 1.4; font-weight: 650; overflow-wrap: anywhere; }
        .elgcv-location { margin-top: 3px; color: var(--elgcv-subheading); font-size: var(--elgcv-location-size); overflow-wrap: anywhere; }
        .elgcv-entry-content p, .elgcv-simple-entry p { margin: 6px 0 0; color: var(--elgcv-text); font-size: var(--elgcv-text-size); line-height: 1.55; overflow-wrap: anywhere; }
        .elgcv-simple-list { display: flex; flex-direction: column; }
        .elgcv-simple-entry { display: grid; grid-template-columns: minmax(0, 1fr) auto; gap: 16px; padding-bottom: 13px; margin-bottom: 13px; border-bottom: 1px solid var(--elgcv-divider); min-width: 0; page-break-inside: avoid; }
        .elgcv-simple-entry:last-child { margin-bottom: 0; }
        .elgcv-paper[data-show-item-dividers="false"] .elgcv-simple-entry { border-bottom: 0; padding-bottom: 0; }
        .elgcv-simple-date { color: var(--elgcv-subheading); font-size: var(--elgcv-date-size); white-space: nowrap; }
        .elgcv-link { display: block; margin-top: 5px; color: var(--elgcv-link); font-size: var(--elgcv-link-size); line-height: 1.4; text-decoration: none; overflow-wrap: anywhere; }
        .elgcv-link:hover { text-decoration: underline; }
        .elgcv-skills { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 14px 22px; }
        .elgcv-skill { min-width: 0; }
        .elgcv-skill-top { display: flex; justify-content: space-between; align-items: center; gap: 8px; margin-bottom: 6px; color: var(--elgcv-text); font-size: var(--elgcv-skill-size); font-weight: 600; }
        .elgcv-skill-top span { min-width: 0; overflow-wrap: anywhere; }
        .elgcv-skill-top strong { color: var(--elgcv-subheading); font-size: var(--elgcv-skill-percent-size); font-weight: 500; }
        .elgcv-skill-bar { width: 100%; height: 5px; background: var(--elgcv-divider); overflow: hidden; border-radius: 20px; }
        .elgcv-skill-bar span { display: block; height: 100%; background: var(--elgcv-primary); border-radius: inherit; }
        .elgcv-skill-dots { display: flex; gap: 5px; }
        .elgcv-skill-dots span { width: 7px; height: 7px; border-radius: 50%; background: var(--elgcv-divider); }
        .elgcv-skill-dots span.active { background: var(--elgcv-primary); }
        .elgcv-side-section { margin: 0 0 26px; }
        .elgcv-side-section:last-child { margin-bottom: 0; }
        .elgcv-language-list { display: flex; flex-direction: column; gap: 10px; }
        .elgcv-language { display: flex; justify-content: space-between; align-items: flex-start; gap: 8px; padding-bottom: 8px; border-bottom: 1px solid color-mix(in srgb, var(--elgcv-sidebar-text) 16%, transparent); color: var(--elgcv-sidebar-text); font-size: var(--elgcv-language-size); }
        .elgcv-language:last-child { border-bottom: 0; padding-bottom: 0; }
        .elgcv-language strong { font-size: calc(var(--elgcv-language-size) - 1px); font-weight: 600; opacity: .75; text-align: right; }
        .elgcv-interest-list { display: flex; flex-wrap: wrap; gap: 7px; }
        .elgcv-interest { max-width: 100%; padding: 5px 8px; border: 1px solid color-mix(in srgb, var(--elgcv-primary) 35%, transparent); border-radius: 999px; color: var(--elgcv-sidebar-text); font-size: var(--elgcv-interest-size); overflow-wrap: anywhere; }
        .elgcv-side-copy { margin: 0; font-size: var(--elgcv-profile-size); line-height: 1.5; overflow-wrap: anywhere; }
        .elgcv-references { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 16px; }
        .elgcv-reference { min-width: 0; padding-left: 11px; border-left: 2px solid var(--elgcv-primary); page-break-inside: avoid; }
        .elgcv-reference strong { display: block; margin-top: 3px; color: var(--elgcv-primary); font-size: var(--elgcv-subheading-size); overflow-wrap: anywhere; }
        .elgcv-reference p { margin: 3px 0 0; color: var(--elgcv-text); font-size: var(--elgcv-text-size); overflow-wrap: anywhere; }
        @page { size: A4; margin: 0; }
        @media print {
          .elgcv-paper { width: 794px; min-height: 1123px; margin: 0; box-shadow: none; }
          .elgcv-header, .elgcv-sidebar { -webkit-print-color-adjust: exact; print-color-adjust: exact; }
          .elgcv-photo-frame { overflow: hidden; }
        }
        @media (max-width: 850px) { .elgcv-paper { width: 100%; min-height: auto; } }
        @media (max-width: 650px) {
          .elgcv-header { padding: 28px 22px 24px; }
          .elgcv-header-inner { grid-template-columns: 1fr; gap: 18px; }
          .elgcv-photo-frame-wrap { justify-content: flex-start; }
          .elgcv-body { grid-template-columns: 1fr; }
          .elgcv-main { padding: 28px 22px; }
          .elgcv-sidebar { padding: 27px 22px; }
          .elgcv-sidebar-accent { width: 100%; height: 3px; }
          .elgcv-contact-grid { grid-template-columns: 1fr; }
          .elgcv-timeline-entry { grid-template-columns: 1fr; gap: 5px; }
          .elgcv-date { flex-direction: row; flex-wrap: wrap; gap: 4px; }
          .elgcv-skills, .elgcv-references { grid-template-columns: 1fr; }
          .elgcv-simple-entry { grid-template-columns: 1fr; gap: 5px; }
          .elgcv-simple-date { white-space: normal; }
        }
      `}</style>
    </div>
  );
}

  