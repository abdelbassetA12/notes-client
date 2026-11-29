import { useEffect } from "react";
import { useResume, useTemplateDesign } from "../context/ResumeContext";

const TEMPLATE_DEFAULT_DESIGN = {
  sidebarBackground: "#17243A",
  mainBackground: "#FFFFFF",
  headerBackground: "#243752",
  primaryColor: "#C49A52",
  nameColor: "#17243A",
  headingColor: "#263A56",
  subheadingColor: "#65758B",
  textColor: "#263247",
  linkColor: "#C49A52",
  dividerColor: "#D8DFE8",
  sidebarTextColor: "#263A56",
  fontFamily: "Georgia",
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

export default function ExecutiveTemplate({ resume }) {
  const design = useTemplateDesign(
      "executive",
      TEMPLATE_DEFAULT_DESIGN
    );
  /*
  const { design: savedDesign, registerTemplateDefaults } = useResume();

  useEffect(() => {
    registerTemplateDefaults("executive", TEMPLATE_DEFAULT_DESIGN);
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
    <h2 className={`execv-section-title ${side ? "execv-section-title--side" : ""} execv-title-${value("sectionTitleStyle", "accent")}`}>
      <span>{label}</span>
    </h2>
  );

  const contactItem = (icon, content) => {
    if (!hasValue(content)) return null;
    return (
      <div className="execv-contact-item" key={`${icon}-${content}`}>
        {design.showIcons !== false && <span className="execv-contact-icon">{icon}</span>}
        <span className="execv-contact-value">{content}</span>
      </div>
    );
  };

  const renderDate = (start, end, present = false) => {
    if (!hasValue(start) && !hasValue(end) && !present) return null;
    return (
      <div className="execv-date">
        {hasValue(start) && <span>{start}</span>}
        {hasValue(start) && hasValue(end) && <span className="execv-date-dash">—</span>}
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
      <div className="execv-timeline">
        {items.map((item, index) => {
          const fields = getFields(item);
          return (
            <article className="execv-timeline-entry" key={item.id || `${kind}-${index}`}>
              {renderDate(fields.start, fields.end, kind !== "education")}
              <div className="execv-entry-content">
                {hasValue(fields.title) && <h3>{fields.title}</h3>}
                {hasValue(fields.subtitle) && <strong>{fields.subtitle}</strong>}
                {hasValue(fields.location) && <div className="execv-location">{fields.location}</div>}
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
      <div className="execv-simple-list">
        {items.map((item, index) => {
          const fields = config(item);
          return (
            <article className="execv-simple-entry" key={item.id || `${kind}-${index}`}>
              <div className="execv-simple-copy">
                {hasValue(fields.title) && <h3>{fields.title}</h3>}
                {hasValue(fields.subtitle) && <strong>{fields.subtitle}</strong>}
                {hasValue(fields.description) && <p>{fields.description}</p>}
                {hasValue(fields.link) && (
                  <a className="execv-link" href={fields.link} target="_blank" rel="noreferrer">
                    {fields.link}
                  </a>
                )}
              </div>
              {hasValue(fields.date) && <span className="execv-simple-date">{fields.date}</span>}
            </article>
          );
        })}
      </div>
    );
  };

  const renderSkills = () => {
    if (!hasArray(resume?.skills)) return null;
    return (
      <div className={`execv-skills execv-skills--${value("skillStyle", "bars")}`}>
        {resume.skills.map((skill, index) => {
          const level = levelValue(skill.level);
          return (
            <div className="execv-skill" key={skill.id || skill.name || index}>
              <div className="execv-skill-top">
                <span>{skill.name}</span>
                {value("skillStyle", "bars") === "text" && <strong>{level}%</strong>}
              </div>
              {value("skillStyle", "bars") === "dots" ? (
                <div className="execv-skill-dots">
                  {[20, 40, 60, 80, 100].map((point) => (
                    <span className={level >= point ? "active" : ""} key={point} />
                  ))}
                </div>
              ) : value("skillStyle", "bars") === "text" ? null : (
                <div className="execv-skill-bar"><span style={{ width: `${level}%` }} /></div>
              )}
            </div>
          );
        })}
      </div>
    );
  };

  const renderLanguages = () => hasArray(resume?.languages) && (
    <div className="execv-language-list">
      {resume.languages.map((item, index) => (
        <div className="execv-language" key={item.id || item.name || index}>
          <span>{item.name}</span><strong>{item.level}</strong>
        </div>
      ))}
    </div>
  );

  const renderInterests = () => hasArray(resume?.interests) && (
    <div className="execv-interest-list">
      {resume.interests.map((item, index) => {
        const name = typeof item === "string" ? item : item?.name;
        if (!hasValue(name)) return null;
        return <span className="execv-interest" key={item?.id || `${name}-${index}`}>{name}</span>;
      })}
    </div>
  );

  const renderReferences = () => hasArray(resume?.references) && (
    <div className="execv-references">
      {resume.references.map((item, index) => (
        <article className="execv-reference" key={item.id || `${item.name}-${index}`}>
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
    <section className="execv-section" key={label}>
      {sectionTitle(label)}
      {content}
    </section>
  ) : null;

  const customSections = hasArray(resume?.customSections)
    ? resume.customSections.map((item, index) => (
        <section className="execv-section" key={item.id || `custom-${index}`}>
          {sectionTitle(item.title || "Additional information")}
          {hasValue(item.description) && <p className="execv-custom-description">{item.description}</p>}
        </section>
      ))
    : null;

  const mainSections = [
    section("Profile", hasValue(resume?.profile) && <p className="execv-profile">{resume.profile}</p>),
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
      <section className="execv-side-section" key="languages">
        {sectionTitle("Languages", true)}{renderLanguages()}
      </section>
    ),
    hasArray(resume?.interests) && (
      <section className="execv-side-section" key="interests">
        {sectionTitle("Interests", true)}{renderInterests()}
      </section>
    ),
  ].filter(Boolean);

  return (
    <div
      className="execv-paper"
      data-show-dividers={design.showDividers ? "true" : "false"}
      data-show-timeline={design.showTimeline ? "true" : "false"}
      data-show-timeline-dots={design.showTimelineDots ? "true" : "false"}
      data-show-item-dividers={design.showItemDividers ? "true" : "false"}
      style={{
        "--execv-sidebar": value("sidebarBackground", "#E5F0ED"),
        "--execv-background": value("mainBackground", "#FFFCF6"),
        "--execv-header": value("headerBackground", "#CBDEDA"),
        "--execv-primary": value("primaryColor", "#397D73"),
        "--execv-name": value("nameColor", "#183B36"),
        "--execv-heading": value("headingColor", "#24564F"),
        "--execv-subheading": value("subheadingColor", "#42645E"),
        "--execv-text": value("textColor", "#394B47"),
        "--execv-link": value("linkColor", "#397D73"),
        "--execv-divider": value("dividerColor", "#D3DFDB"),
        "--execv-sidebar-text": value("sidebarTextColor", "#24564F"),
        "--execv-font": value("fontFamily", "Arial"),
        "--execv-base-size": px("baseFontSize", 10),
        "--execv-name-size": px("nameFontSize", 32),
        "--execv-job-size": px("jobTitleFontSize", 10),
        "--execv-section-size": px("sectionTitleFontSize", 12),
        "--execv-heading-size": px("headingFontSize", 11.5),
        "--execv-subheading-size": px("subheadingFontSize", 9.5),
        "--execv-text-size": px("textFontSize", 9.3),
        "--execv-date-size": px("dateFontSize", 8.5),
        "--execv-location-size": px("locationFontSize", 8.5),
        "--execv-link-size": px("linkFontSize", 8.5),
        "--execv-profile-size": px("profileFontSize", 10.5),
        "--execv-contact-size": px("contactFontSize", 10),
        "--execv-language-size": px("languageFontSize", 10.5),
        "--execv-interest-size": px("interestFontSize", 10.5),
        "--execv-skill-size": px("skillFontSize", 9.5),
        "--execv-skill-percent-size": px("skillPercentageFontSize", 8),
        "--execv-section-spacing": px("sectionSpacing", 24),
        "--execv-title-spacing": px("sectionTitleSpacing", 14),
        "--execv-entry-spacing": px("entrySpacing", 16),
        "--execv-divider-width": px("sectionDividerWidth", 40),
        "--execv-divider-thickness": px("sectionDividerThickness", 2),
      }}
    >
      <header className="execv-header" style={{ textAlign: value("headerAlign", "left") }}>
        <div className="execv-header-inner">
          {showPhoto && (
            <div className="execv-photo-frame-wrap">
              <div
                className={`execv-photo-frame ${photoStyle}`}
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
                  className="execv-photo"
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
          <div className="execv-heading">
            <div className="execv-eyebrow">CURRICULUM VITAE</div>
            <h1>
              {safe(personal.firstName) || "First Name"}{" "}
              <span>{safe(personal.lastName) || "Last Name"}</span>
            </h1>
            {hasValue(personal.jobTitle) && <div className="execv-job-title">{personal.jobTitle}</div>}
            <div className="execv-header-rule" />
            <div className="execv-contact-grid">
              {contactItem("✉", personal.email)}
              {contactItem("☎", personal.phone)}
              {contactItem("⌖", [personal.city, personal.country].filter(hasValue).join(", "))}
              {contactItem("↗", personal.website)}
              {contactItem("⌂", personal.address)}
            </div>
          </div>
        </div>
      </header>

      <div className="execv-body">
        <main className="execv-main">{mainSections}</main>
        <aside className="execv-sidebar">
          <div className="execv-sidebar-accent" />
          {sideSections}
          {hasValue(personal.country) && (
            <section className="execv-side-section">
              {sectionTitle("Location", true)}
              <p className="execv-side-copy">{[personal.city, personal.country].filter(hasValue).join(", ")}</p>
            </section>
          )}
        </aside>
      </div>

      <style>{`
        .execv-paper {
          width: 794px;
          min-height: 1123px;
          margin: 0 auto;
          background: var(--execv-background);
          color: var(--execv-text);
          font-family: var(--execv-font);
          font-size: var(--execv-base-size);
          line-height: 1.5;
          box-sizing: border-box;
          overflow: hidden;
          box-shadow: 0 12px 38px rgba(15, 23, 42, .14);
          -webkit-print-color-adjust: exact;
          print-color-adjust: exact;
        }
        .execv-paper *, .execv-paper *::before, .execv-paper *::after { box-sizing: border-box; }
        .execv-header {
          background: var(--execv-header);
          padding: 40px 42px 32px;
          border-bottom: 1px solid var(--execv-divider);
        }
        .execv-header-inner {
          display: grid;
          grid-template-columns: auto minmax(0, 1fr);
          align-items: center;
          gap: 28px;
        }
        .execv-photo-frame-wrap { display: flex; align-items: center; justify-content: center; min-width: 0; }
        .execv-photo-frame {
          position: relative;
          flex: 0 0 auto;
          overflow: hidden;
          isolation: isolate;
          display: block;
          background: var(--execv-sidebar);
          border-style: solid;
          border-color: var(--execv-background);
          -webkit-print-color-adjust: exact;
          print-color-adjust: exact;
        }
        .execv-photo-frame.circle { border-radius: 50%; }
        .execv-photo-frame.rounded { border-radius: 18px; }
        .execv-photo-frame.soft { border-radius: 28px; }
        .execv-photo-frame.square { border-radius: 0; }
        .execv-photo-frame.pill { border-radius: 999px; }
        .execv-photo-frame.top-rounded { border-radius: 28px 28px 0 0; }
        .execv-photo-frame.bottom-rounded { border-radius: 0 0 28px 28px; }
        .execv-photo {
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
        .execv-heading { min-width: 0; }
        .execv-eyebrow {
          color: var(--execv-primary);
          font-size: 8px;
          font-weight: 700;
          letter-spacing: 3px;
          margin-bottom: 9px;
        }
        .execv-heading h1 {
          margin: 0;
          color: var(--execv-name);
          font-size: var(--execv-name-size);
          line-height: 1.08;
          font-weight: 300;
          letter-spacing: .2px;
          overflow-wrap: anywhere;
        }
        .execv-heading h1 span { font-weight: 750; }
        .execv-job-title {
          margin-top: 10px;
          color: var(--execv-primary);
          font-size: var(--execv-job-size);
          font-weight: 700;
          letter-spacing: 1.7px;
          text-transform: uppercase;
          overflow-wrap: anywhere;
        }
        .execv-header-rule { width: 46px; height: 3px; background: var(--execv-primary); margin: 18px 0 16px; }
        .execv-contact-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 9px 18px; }
        .execv-contact-item { display: grid; grid-template-columns: 17px minmax(0, 1fr); gap: 7px; align-items: start; min-width: 0; color: var(--execv-text); font-size: var(--execv-contact-size); line-height: 1.4; }
        .execv-contact-icon { color: var(--execv-primary); font-weight: 700; text-align: center; }
        .execv-contact-value { min-width: 0; overflow-wrap: anywhere; }
        .execv-body { display: grid; grid-template-columns: minmax(0, 1fr) 225px; align-items: stretch; }
        .execv-main { min-width: 0; padding: 34px 34px 46px 42px; }
        .execv-sidebar { min-width: 0; position: relative; padding: 35px 23px 35px; background: var(--execv-sidebar); color: var(--execv-sidebar-text); }
        .execv-sidebar-accent { position: absolute; left: 0; top: 0; width: 4px; height: 100%; background: var(--execv-primary); opacity: .7; }
        .execv-section { width: 100%; min-width: 0; margin-top: var(--execv-section-spacing); page-break-inside: auto; }
        .execv-main > .execv-section:first-child { margin-top: 0; }
        .execv-section-title {
          position: relative;
          margin: 0 0 var(--execv-title-spacing);
          padding: 0 0 9px;
          color: var(--execv-heading);
          font-size: var(--execv-section-size);
          line-height: 1.25;
          font-weight: ${Number(value("sectionTitleWeight", 700))};
          letter-spacing: ${Number(value("sectionTitleLetterSpacing", 1.8))}px;
          text-align: ${value("sectionTitleAlign", "left")};
          text-transform: ${value("uppercaseTitles", true) ? "uppercase" : "none"};
          overflow-wrap: anywhere;
        }
        .execv-section-title::after {
          content: "";
          position: absolute;
          left: 0;
          bottom: 0;
          width: var(--execv-divider-width);
          height: var(--execv-divider-thickness);
          background: var(--execv-primary);
        }
        .execv-section-title.execv-title-plain { padding-bottom: 0; }
        .execv-section-title.execv-title-plain::after { display: none; }
        .execv-section-title.execv-title-minimal::after { width: 100%; height: 1px; opacity: .45; }
        .execv-section-title--side { color: var(--execv-sidebar-text); }
        .execv-section-title--side::after { background: var(--execv-primary); }
        .execv-paper[data-show-dividers="false"] .execv-section-title::after { display: none; }
        .execv-paper[data-show-dividers="false"] .execv-section-title { padding-bottom: 0; }
        .execv-profile, .execv-custom-description {
          margin: 0;
          color: var(--execv-text);
          font-size: var(--execv-profile-size);
          line-height: 1.65;
          overflow-wrap: anywhere;
        }
        .execv-timeline { display: flex; flex-direction: column; gap: var(--execv-entry-spacing); }
        .execv-timeline-entry { display: grid; grid-template-columns: 72px minmax(0, 1fr); gap: 15px; min-width: 0; page-break-inside: avoid; }
        .execv-date { display: flex; flex-direction: column; gap: 1px; padding-top: 2px; color: var(--execv-subheading); font-size: var(--execv-date-size); line-height: 1.4; text-transform: uppercase; letter-spacing: .2px; overflow-wrap: anywhere; }
        .execv-date-dash { opacity: .65; }
        .execv-entry-content { position: relative; min-width: 0; padding-left: 14px; border-left: 1px solid var(--execv-divider); }
        .execv-entry-content::before { content: ""; position: absolute; left: -4px; top: 5px; width: 7px; height: 7px; border-radius: 50%; background: var(--execv-primary); }
        .execv-paper[data-show-timeline="false"] .execv-entry-content { border-left: 0; padding-left: 0; }
        .execv-paper[data-show-timeline="false"] .execv-entry-content::before,
        .execv-paper[data-show-timeline-dots="false"] .execv-entry-content::before { display: none; }
        .execv-paper[data-show-timeline="false"] .execv-timeline-entry { grid-template-columns: 72px minmax(0, 1fr); }
        .execv-entry-content h3, .execv-simple-entry h3, .execv-reference h3 { margin: 0; color: var(--execv-text); font-size: var(--execv-heading-size); font-weight: 700; line-height: 1.35; overflow-wrap: anywhere; }
        .execv-entry-content strong, .execv-simple-entry strong { display: block; margin-top: 3px; color: var(--execv-subheading); font-size: var(--execv-subheading-size); line-height: 1.4; font-weight: 650; overflow-wrap: anywhere; }
        .execv-location { margin-top: 3px; color: var(--execv-subheading); font-size: var(--execv-location-size); overflow-wrap: anywhere; }
        .execv-entry-content p, .execv-simple-entry p { margin: 6px 0 0; color: var(--execv-text); font-size: var(--execv-text-size); line-height: 1.55; overflow-wrap: anywhere; }
        .execv-simple-list { display: flex; flex-direction: column; }
        .execv-simple-entry { display: grid; grid-template-columns: minmax(0, 1fr) auto; gap: 16px; padding-bottom: 13px; margin-bottom: 13px; border-bottom: 1px solid var(--execv-divider); min-width: 0; page-break-inside: avoid; }
        .execv-simple-entry:last-child { margin-bottom: 0; }
        .execv-paper[data-show-item-dividers="false"] .execv-simple-entry { border-bottom: 0; padding-bottom: 0; }
        .execv-simple-date { color: var(--execv-subheading); font-size: var(--execv-date-size); white-space: nowrap; }
        .execv-link { display: block; margin-top: 5px; color: var(--execv-link); font-size: var(--execv-link-size); line-height: 1.4; text-decoration: none; overflow-wrap: anywhere; }
        .execv-link:hover { text-decoration: underline; }
        .execv-skills { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 14px 22px; }
        .execv-skill { min-width: 0; }
        .execv-skill-top { display: flex; justify-content: space-between; align-items: center; gap: 8px; margin-bottom: 6px; color: var(--execv-text); font-size: var(--execv-skill-size); font-weight: 600; }
        .execv-skill-top span { min-width: 0; overflow-wrap: anywhere; }
        .execv-skill-top strong { color: var(--execv-subheading); font-size: var(--execv-skill-percent-size); font-weight: 500; }
        .execv-skill-bar { width: 100%; height: 5px; background: var(--execv-divider); overflow: hidden; border-radius: 20px; }
        .execv-skill-bar span { display: block; height: 100%; background: var(--execv-primary); border-radius: inherit; }
        .execv-skill-dots { display: flex; gap: 5px; }
        .execv-skill-dots span { width: 7px; height: 7px; border-radius: 50%; background: var(--execv-divider); }
        .execv-skill-dots span.active { background: var(--execv-primary); }
        .execv-side-section { margin: 0 0 26px; }
        .execv-side-section:last-child { margin-bottom: 0; }
        .execv-language-list { display: flex; flex-direction: column; gap: 10px; }
        .execv-language { display: flex; justify-content: space-between; align-items: flex-start; gap: 8px; padding-bottom: 8px; border-bottom: 1px solid color-mix(in srgb, var(--execv-sidebar-text) 16%, transparent); color: var(--execv-sidebar-text); font-size: var(--execv-language-size); }
        .execv-language:last-child { border-bottom: 0; padding-bottom: 0; }
        .execv-language strong { font-size: calc(var(--execv-language-size) - 1px); font-weight: 600; opacity: .75; text-align: right; }
        .execv-interest-list { display: flex; flex-wrap: wrap; gap: 7px; }
        .execv-interest { max-width: 100%; padding: 5px 8px; border: 1px solid color-mix(in srgb, var(--execv-primary) 35%, transparent); border-radius: 999px; color: var(--execv-sidebar-text); font-size: var(--execv-interest-size); overflow-wrap: anywhere; }
        .execv-side-copy { margin: 0; font-size: var(--execv-profile-size); line-height: 1.5; overflow-wrap: anywhere; }
        .execv-references { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 16px; }
        .execv-reference { min-width: 0; padding-left: 11px; border-left: 2px solid var(--execv-primary); page-break-inside: avoid; }
        .execv-reference strong { display: block; margin-top: 3px; color: var(--execv-primary); font-size: var(--execv-subheading-size); overflow-wrap: anywhere; }
        .execv-reference p { margin: 3px 0 0; color: var(--execv-text); font-size: var(--execv-text-size); overflow-wrap: anywhere; }
        @page { size: A4; margin: 0; }
        @media print {
          .execv-paper { width: 794px; min-height: 1123px; margin: 0; box-shadow: none; }
          .execv-header, .execv-sidebar { -webkit-print-color-adjust: exact; print-color-adjust: exact; }
          .execv-photo-frame { overflow: hidden; }
        }
        @media (max-width: 850px) { .execv-paper { width: 100%; min-height: auto; } }
        @media (max-width: 650px) {
          .execv-header { padding: 28px 22px 24px; }
          .execv-header-inner { grid-template-columns: 1fr; gap: 18px; }
          .execv-photo-frame-wrap { justify-content: flex-start; }
          .execv-body { grid-template-columns: 1fr; }
          .execv-main { padding: 28px 22px; }
          .execv-sidebar { padding: 27px 22px; }
          .execv-sidebar-accent { width: 100%; height: 3px; }
          .execv-contact-grid { grid-template-columns: 1fr; }
          .execv-timeline-entry { grid-template-columns: 1fr; gap: 5px; }
          .execv-date { flex-direction: row; flex-wrap: wrap; gap: 4px; }
          .execv-skills, .execv-references { grid-template-columns: 1fr; }
          .execv-simple-entry { grid-template-columns: 1fr; gap: 5px; }
          .execv-simple-date { white-space: normal; }
        }

        /* Executive visual identity overrides */

        .execv-header { border-bottom: 5px solid var(--execv-primary); }
        .execv-eyebrow { letter-spacing: 3px; }
        .execv-sidebar { background: var(--execv-sidebar); color: var(--execv-sidebar-text); }
        .execv-sidebar .execv-section-title { color: var(--execv-sidebar-text); }
        .execv-section-title::after { height: 2px; }
        .execv-name h1, .execv-heading h1 { letter-spacing: .4px; }
        .execv-paper { box-shadow: 0 16px 44px rgba(15,23,42,.18); }
        
            `}</style>
    </div>
  );
}
