import { useEffect } from "react";
import { useResume, useTemplateDesign } from "../context/ResumeContext";

const TEMPLATE_DEFAULT_DESIGN = {
  sidebarBackground: "#E8F5F1",
  mainBackground: "#FFFEFC",
  headerBackground: "#D8F0E8",
  primaryColor: "#0F766E",
  nameColor: "#124E4A",
  headingColor: "#17665E",
  subheadingColor: "#477D77",
  textColor: "#253D3A",
  linkColor: "#0F766E",
  dividerColor: "#B8DCD3",
  sidebarTextColor: "#17665E",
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
  photoBorderColor: "#FFFEFC",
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

export default function CreativeTemplate({ resume }) {
   const design = useTemplateDesign(
      "creative",
      TEMPLATE_DEFAULT_DESIGN
    );
  
    /*
  const { design: savedDesign, registerTemplateDefaults } = useResume();

  useEffect(() => {
    registerTemplateDefaults("creative", TEMPLATE_DEFAULT_DESIGN);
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
    <h2 className={`crtv-section-title ${side ? "crtv-section-title--side" : ""} crtv-title-${value("sectionTitleStyle", "accent")}`}>
      <span>{label}</span>
    </h2>
  );

  const contactItem = (icon, content) => {
    if (!hasValue(content)) return null;
    return (
      <div className="crtv-contact-item" key={`${icon}-${content}`}>
        {design.showIcons !== false && <span className="crtv-contact-icon">{icon}</span>}
        <span className="crtv-contact-value">{content}</span>
      </div>
    );
  };

  const renderDate = (start, end, present = false) => {
    if (!hasValue(start) && !hasValue(end) && !present) return null;
    return (
      <div className="crtv-date">
        {hasValue(start) && <span>{start}</span>}
        {hasValue(start) && hasValue(end) && <span className="crtv-date-dash">—</span>}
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
      <div className="crtv-timeline">
        {items.map((item, index) => {
          const fields = getFields(item);
          return (
            <article className="crtv-timeline-entry" key={item.id || `${kind}-${index}`}>
              {renderDate(fields.start, fields.end, kind !== "education")}
              <div className="crtv-entry-content">
                {hasValue(fields.title) && <h3>{fields.title}</h3>}
                {hasValue(fields.subtitle) && <strong>{fields.subtitle}</strong>}
                {hasValue(fields.location) && <div className="crtv-location">{fields.location}</div>}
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
      <div className="crtv-simple-list">
        {items.map((item, index) => {
          const fields = config(item);
          return (
            <article className="crtv-simple-entry" key={item.id || `${kind}-${index}`}>
              <div className="crtv-simple-copy">
                {hasValue(fields.title) && <h3>{fields.title}</h3>}
                {hasValue(fields.subtitle) && <strong>{fields.subtitle}</strong>}
                {hasValue(fields.description) && <p>{fields.description}</p>}
                {hasValue(fields.link) && (
                  <a className="crtv-link" href={fields.link} target="_blank" rel="noreferrer">
                    {fields.link}
                  </a>
                )}
              </div>
              {hasValue(fields.date) && <span className="crtv-simple-date">{fields.date}</span>}
            </article>
          );
        })}
      </div>
    );
  };

  const renderSkills = () => {
    if (!hasArray(resume?.skills)) return null;
    return (
      <div className={`crtv-skills crtv-skills--${value("skillStyle", "bars")}`}>
        {resume.skills.map((skill, index) => {
          const level = levelValue(skill.level);
          return (
            <div className="crtv-skill" key={skill.id || skill.name || index}>
              <div className="crtv-skill-top">
                <span>{skill.name}</span>
                {value("skillStyle", "bars") === "text" && <strong>{level}%</strong>}
              </div>
              {value("skillStyle", "bars") === "dots" ? (
                <div className="crtv-skill-dots">
                  {[20, 40, 60, 80, 100].map((point) => (
                    <span className={level >= point ? "active" : ""} key={point} />
                  ))}
                </div>
              ) : value("skillStyle", "bars") === "text" ? null : (
                <div className="crtv-skill-bar"><span style={{ width: `${level}%` }} /></div>
              )}
            </div>
          );
        })}
      </div>
    );
  };

  const renderLanguages = () => hasArray(resume?.languages) && (
    <div className="crtv-language-list">
      {resume.languages.map((item, index) => (
        <div className="crtv-language" key={item.id || item.name || index}>
          <span>{item.name}</span><strong>{item.level}</strong>
        </div>
      ))}
    </div>
  );

  const renderInterests = () => hasArray(resume?.interests) && (
    <div className="crtv-interest-list">
      {resume.interests.map((item, index) => {
        const name = typeof item === "string" ? item : item?.name;
        if (!hasValue(name)) return null;
        return <span className="crtv-interest" key={item?.id || `${name}-${index}`}>{name}</span>;
      })}
    </div>
  );

  const renderReferences = () => hasArray(resume?.references) && (
    <div className="crtv-references">
      {resume.references.map((item, index) => (
        <article className="crtv-reference" key={item.id || `${item.name}-${index}`}>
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
    <section className="crtv-section" key={label}>
      {sectionTitle(label)}
      {content}
    </section>
  ) : null;

  const customSections = hasArray(resume?.customSections)
    ? resume.customSections.map((item, index) => (
        <section className="crtv-section" key={item.id || `custom-${index}`}>
          {sectionTitle(item.title || "Additional information")}
          {hasValue(item.description) && <p className="crtv-custom-description">{item.description}</p>}
        </section>
      ))
    : null;

  const mainSections = [
    section("Profile", hasValue(resume?.profile) && <p className="crtv-profile">{resume.profile}</p>),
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
      <section className="crtv-side-section" key="languages">
        {sectionTitle("Languages", true)}{renderLanguages()}
      </section>
    ),
    hasArray(resume?.interests) && (
      <section className="crtv-side-section" key="interests">
        {sectionTitle("Interests", true)}{renderInterests()}
      </section>
    ),
  ].filter(Boolean);

  return (
    <div
      className="crtv-paper"
      data-show-dividers={design.showDividers ? "true" : "false"}
      data-show-timeline={design.showTimeline ? "true" : "false"}
      data-show-timeline-dots={design.showTimelineDots ? "true" : "false"}
      data-show-item-dividers={design.showItemDividers ? "true" : "false"}
      style={{
        "--crtv-sidebar": value("sidebarBackground", "#E5F0ED"),
        "--crtv-background": value("mainBackground", "#FFFCF6"),
        "--crtv-header": value("headerBackground", "#CBDEDA"),
        "--crtv-primary": value("primaryColor", "#397D73"),
        "--crtv-name": value("nameColor", "#183B36"),
        "--crtv-heading": value("headingColor", "#24564F"),
        "--crtv-subheading": value("subheadingColor", "#42645E"),
        "--crtv-text": value("textColor", "#394B47"),
        "--crtv-link": value("linkColor", "#397D73"),
        "--crtv-divider": value("dividerColor", "#D3DFDB"),
        "--crtv-sidebar-text": value("sidebarTextColor", "#24564F"),
        "--crtv-font": value("fontFamily", "Arial"),
        "--crtv-base-size": px("baseFontSize", 10),
        "--crtv-name-size": px("nameFontSize", 32),
        "--crtv-job-size": px("jobTitleFontSize", 10),
        "--crtv-section-size": px("sectionTitleFontSize", 12),
        "--crtv-heading-size": px("headingFontSize", 11.5),
        "--crtv-subheading-size": px("subheadingFontSize", 9.5),
        "--crtv-text-size": px("textFontSize", 9.3),
        "--crtv-date-size": px("dateFontSize", 8.5),
        "--crtv-location-size": px("locationFontSize", 8.5),
        "--crtv-link-size": px("linkFontSize", 8.5),
        "--crtv-profile-size": px("profileFontSize", 10.5),
        "--crtv-contact-size": px("contactFontSize", 10),
        "--crtv-language-size": px("languageFontSize", 10.5),
        "--crtv-interest-size": px("interestFontSize", 10.5),
        "--crtv-skill-size": px("skillFontSize", 9.5),
        "--crtv-skill-percent-size": px("skillPercentageFontSize", 8),
        "--crtv-section-spacing": px("sectionSpacing", 24),
        "--crtv-title-spacing": px("sectionTitleSpacing", 14),
        "--crtv-entry-spacing": px("entrySpacing", 16),
        "--crtv-divider-width": px("sectionDividerWidth", 40),
        "--crtv-divider-thickness": px("sectionDividerThickness", 2),
      }}
    >
      <header className="crtv-header" style={{ textAlign: value("headerAlign", "left") }}>
        <div className="crtv-header-inner">
          {showPhoto && (
            <div className="crtv-photo-frame-wrap">
              <div
                className={`crtv-photo-frame ${photoStyle}`}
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
                  className="crtv-photo"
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
          <div className="crtv-heading">
            <div className="crtv-eyebrow">CURRICULUM VITAE</div>
            <h1>
              {safe(personal.firstName) || "First Name"}{" "}
              <span>{safe(personal.lastName) || "Last Name"}</span>
            </h1>
            {hasValue(personal.jobTitle) && <div className="crtv-job-title">{personal.jobTitle}</div>}
            <div className="crtv-header-rule" />
            <div className="crtv-contact-grid">
              {contactItem("✉", personal.email)}
              {contactItem("☎", personal.phone)}
              {contactItem("⌖", [personal.city, personal.country].filter(hasValue).join(", "))}
              {contactItem("↗", personal.website)}
              {contactItem("⌂", personal.address)}
            </div>
          </div>
        </div>
      </header>

      <div className="crtv-body">
        <main className="crtv-main">{mainSections}</main>
        <aside className="crtv-sidebar">
          <div className="crtv-sidebar-accent" />
          {sideSections}
          {hasValue(personal.country) && (
            <section className="crtv-side-section">
              {sectionTitle("Location", true)}
              <p className="crtv-side-copy">{[personal.city, personal.country].filter(hasValue).join(", ")}</p>
            </section>
          )}
        </aside>
      </div>

      <style>{`
        .crtv-paper {
          width: 794px;
          min-height: 1123px;
          margin: 0 auto;
          background: var(--crtv-background);
          color: var(--crtv-text);
          font-family: var(--crtv-font);
          font-size: var(--crtv-base-size);
          line-height: 1.5;
          box-sizing: border-box;
          overflow: hidden;
          box-shadow: 0 12px 38px rgba(15, 23, 42, .14);
          -webkit-print-color-adjust: exact;
          print-color-adjust: exact;
        }
        .crtv-paper *, .crtv-paper *::before, .crtv-paper *::after { box-sizing: border-box; }
        .crtv-header {
          background: var(--crtv-header);
          padding: 40px 42px 32px;
          border-bottom: 1px solid var(--crtv-divider);
        }
        .crtv-header-inner {
          display: grid;
          grid-template-columns: auto minmax(0, 1fr);
          align-items: center;
          gap: 28px;
        }
        .crtv-photo-frame-wrap { display: flex; align-items: center; justify-content: center; min-width: 0; }
        .crtv-photo-frame {
          position: relative;
          flex: 0 0 auto;
          overflow: hidden;
          isolation: isolate;
          display: block;
          background: var(--crtv-sidebar);
          border-style: solid;
          border-color: var(--crtv-background);
          -webkit-print-color-adjust: exact;
          print-color-adjust: exact;
        }
        .crtv-photo-frame.circle { border-radius: 50%; }
        .crtv-photo-frame.rounded { border-radius: 18px; }
        .crtv-photo-frame.soft { border-radius: 28px; }
        .crtv-photo-frame.square { border-radius: 0; }
        .crtv-photo-frame.pill { border-radius: 999px; }
        .crtv-photo-frame.top-rounded { border-radius: 28px 28px 0 0; }
        .crtv-photo-frame.bottom-rounded { border-radius: 0 0 28px 28px; }
        .crtv-photo {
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
        .crtv-heading { min-width: 0; }
        .crtv-eyebrow {
          color: var(--crtv-primary);
          font-size: 8px;
          font-weight: 700;
          letter-spacing: 3px;
          margin-bottom: 9px;
        }
        .crtv-heading h1 {
          margin: 0;
          color: var(--crtv-name);
          font-size: var(--crtv-name-size);
          line-height: 1.08;
          font-weight: 300;
          letter-spacing: .2px;
          overflow-wrap: anywhere;
        }
        .crtv-heading h1 span { font-weight: 750; }
        .crtv-job-title {
          margin-top: 10px;
          color: var(--crtv-primary);
          font-size: var(--crtv-job-size);
          font-weight: 700;
          letter-spacing: 1.7px;
          text-transform: uppercase;
          overflow-wrap: anywhere;
        }
        .crtv-header-rule { width: 46px; height: 3px; background: var(--crtv-primary); margin: 18px 0 16px; }
        .crtv-contact-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 9px 18px; }
        .crtv-contact-item { display: grid; grid-template-columns: 17px minmax(0, 1fr); gap: 7px; align-items: start; min-width: 0; color: var(--crtv-text); font-size: var(--crtv-contact-size); line-height: 1.4; }
        .crtv-contact-icon { color: var(--crtv-primary); font-weight: 700; text-align: center; }
        .crtv-contact-value { min-width: 0; overflow-wrap: anywhere; }
        .crtv-body { display: grid; grid-template-columns: minmax(0, 1fr) 225px; align-items: stretch; }
        .crtv-main { min-width: 0; padding: 34px 34px 46px 42px; }
        .crtv-sidebar { min-width: 0; position: relative; padding: 35px 23px 35px; background: var(--crtv-sidebar); color: var(--crtv-sidebar-text); }
        .crtv-sidebar-accent { position: absolute; left: 0; top: 0; width: 4px; height: 100%; background: var(--crtv-primary); opacity: .7; }
        .crtv-section { width: 100%; min-width: 0; margin-top: var(--crtv-section-spacing); page-break-inside: auto; }
        .crtv-main > .crtv-section:first-child { margin-top: 0; }
        .crtv-section-title {
          position: relative;
          margin: 0 0 var(--crtv-title-spacing);
          padding: 0 0 9px;
          color: var(--crtv-heading);
          font-size: var(--crtv-section-size);
          line-height: 1.25;
          font-weight: ${Number(value("sectionTitleWeight", 700))};
          letter-spacing: ${Number(value("sectionTitleLetterSpacing", 1.8))}px;
          text-align: ${value("sectionTitleAlign", "left")};
          text-transform: ${value("uppercaseTitles", true) ? "uppercase" : "none"};
          overflow-wrap: anywhere;
        }
        .crtv-section-title::after {
          content: "";
          position: absolute;
          left: 0;
          bottom: 0;
          width: var(--crtv-divider-width);
          height: var(--crtv-divider-thickness);
          background: var(--crtv-primary);
        }
        .crtv-section-title.crtv-title-plain { padding-bottom: 0; }
        .crtv-section-title.crtv-title-plain::after { display: none; }
        .crtv-section-title.crtv-title-minimal::after { width: 100%; height: 1px; opacity: .45; }
        .crtv-section-title--side { color: var(--crtv-sidebar-text); }
        .crtv-section-title--side::after { background: var(--crtv-primary); }
        .crtv-paper[data-show-dividers="false"] .crtv-section-title::after { display: none; }
        .crtv-paper[data-show-dividers="false"] .crtv-section-title { padding-bottom: 0; }
        .crtv-profile, .crtv-custom-description {
          margin: 0;
          color: var(--crtv-text);
          font-size: var(--crtv-profile-size);
          line-height: 1.65;
          overflow-wrap: anywhere;
        }
        .crtv-timeline { display: flex; flex-direction: column; gap: var(--crtv-entry-spacing); }
        .crtv-timeline-entry { display: grid; grid-template-columns: 72px minmax(0, 1fr); gap: 15px; min-width: 0; page-break-inside: avoid; }
        .crtv-date { display: flex; flex-direction: column; gap: 1px; padding-top: 2px; color: var(--crtv-subheading); font-size: var(--crtv-date-size); line-height: 1.4; text-transform: uppercase; letter-spacing: .2px; overflow-wrap: anywhere; }
        .crtv-date-dash { opacity: .65; }
        .crtv-entry-content { position: relative; min-width: 0; padding-left: 14px; border-left: 1px solid var(--crtv-divider); }
        .crtv-entry-content::before { content: ""; position: absolute; left: -4px; top: 5px; width: 7px; height: 7px; border-radius: 50%; background: var(--crtv-primary); }
        .crtv-paper[data-show-timeline="false"] .crtv-entry-content { border-left: 0; padding-left: 0; }
        .crtv-paper[data-show-timeline="false"] .crtv-entry-content::before,
        .crtv-paper[data-show-timeline-dots="false"] .crtv-entry-content::before { display: none; }
        .crtv-paper[data-show-timeline="false"] .crtv-timeline-entry { grid-template-columns: 72px minmax(0, 1fr); }
        .crtv-entry-content h3, .crtv-simple-entry h3, .crtv-reference h3 { margin: 0; color: var(--crtv-text); font-size: var(--crtv-heading-size); font-weight: 700; line-height: 1.35; overflow-wrap: anywhere; }
        .crtv-entry-content strong, .crtv-simple-entry strong { display: block; margin-top: 3px; color: var(--crtv-subheading); font-size: var(--crtv-subheading-size); line-height: 1.4; font-weight: 650; overflow-wrap: anywhere; }
        .crtv-location { margin-top: 3px; color: var(--crtv-subheading); font-size: var(--crtv-location-size); overflow-wrap: anywhere; }
        .crtv-entry-content p, .crtv-simple-entry p { margin: 6px 0 0; color: var(--crtv-text); font-size: var(--crtv-text-size); line-height: 1.55; overflow-wrap: anywhere; }
        .crtv-simple-list { display: flex; flex-direction: column; }
        .crtv-simple-entry { display: grid; grid-template-columns: minmax(0, 1fr) auto; gap: 16px; padding-bottom: 13px; margin-bottom: 13px; border-bottom: 1px solid var(--crtv-divider); min-width: 0; page-break-inside: avoid; }
        .crtv-simple-entry:last-child { margin-bottom: 0; }
        .crtv-paper[data-show-item-dividers="false"] .crtv-simple-entry { border-bottom: 0; padding-bottom: 0; }
        .crtv-simple-date { color: var(--crtv-subheading); font-size: var(--crtv-date-size); white-space: nowrap; }
        .crtv-link { display: block; margin-top: 5px; color: var(--crtv-link); font-size: var(--crtv-link-size); line-height: 1.4; text-decoration: none; overflow-wrap: anywhere; }
        .crtv-link:hover { text-decoration: underline; }
        .crtv-skills { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 14px 22px; }
        .crtv-skill { min-width: 0; }
        .crtv-skill-top { display: flex; justify-content: space-between; align-items: center; gap: 8px; margin-bottom: 6px; color: var(--crtv-text); font-size: var(--crtv-skill-size); font-weight: 600; }
        .crtv-skill-top span { min-width: 0; overflow-wrap: anywhere; }
        .crtv-skill-top strong { color: var(--crtv-subheading); font-size: var(--crtv-skill-percent-size); font-weight: 500; }
        .crtv-skill-bar { width: 100%; height: 5px; background: var(--crtv-divider); overflow: hidden; border-radius: 20px; }
        .crtv-skill-bar span { display: block; height: 100%; background: var(--crtv-primary); border-radius: inherit; }
        .crtv-skill-dots { display: flex; gap: 5px; }
        .crtv-skill-dots span { width: 7px; height: 7px; border-radius: 50%; background: var(--crtv-divider); }
        .crtv-skill-dots span.active { background: var(--crtv-primary); }
        .crtv-side-section { margin: 0 0 26px; }
        .crtv-side-section:last-child { margin-bottom: 0; }
        .crtv-language-list { display: flex; flex-direction: column; gap: 10px; }
        .crtv-language { display: flex; justify-content: space-between; align-items: flex-start; gap: 8px; padding-bottom: 8px; border-bottom: 1px solid color-mix(in srgb, var(--crtv-sidebar-text) 16%, transparent); color: var(--crtv-sidebar-text); font-size: var(--crtv-language-size); }
        .crtv-language:last-child { border-bottom: 0; padding-bottom: 0; }
        .crtv-language strong { font-size: calc(var(--crtv-language-size) - 1px); font-weight: 600; opacity: .75; text-align: right; }
        .crtv-interest-list { display: flex; flex-wrap: wrap; gap: 7px; }
        .crtv-interest { max-width: 100%; padding: 5px 8px; border: 1px solid color-mix(in srgb, var(--crtv-primary) 35%, transparent); border-radius: 999px; color: var(--crtv-sidebar-text); font-size: var(--crtv-interest-size); overflow-wrap: anywhere; }
        .crtv-side-copy { margin: 0; font-size: var(--crtv-profile-size); line-height: 1.5; overflow-wrap: anywhere; }
        .crtv-references { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 16px; }
        .crtv-reference { min-width: 0; padding-left: 11px; border-left: 2px solid var(--crtv-primary); page-break-inside: avoid; }
        .crtv-reference strong { display: block; margin-top: 3px; color: var(--crtv-primary); font-size: var(--crtv-subheading-size); overflow-wrap: anywhere; }
        .crtv-reference p { margin: 3px 0 0; color: var(--crtv-text); font-size: var(--crtv-text-size); overflow-wrap: anywhere; }
        @page { size: A4; margin: 0; }
        @media print {
          .crtv-paper { width: 794px; min-height: 1123px; margin: 0; box-shadow: none; }
          .crtv-header, .crtv-sidebar { -webkit-print-color-adjust: exact; print-color-adjust: exact; }
          .crtv-photo-frame { overflow: hidden; }
        }
        @media (max-width: 850px) { .crtv-paper { width: 100%; min-height: auto; } }
        @media (max-width: 650px) {
          .crtv-header { padding: 28px 22px 24px; }
          .crtv-header-inner { grid-template-columns: 1fr; gap: 18px; }
          .crtv-photo-frame-wrap { justify-content: flex-start; }
          .crtv-body { grid-template-columns: 1fr; }
          .crtv-main { padding: 28px 22px; }
          .crtv-sidebar { padding: 27px 22px; }
          .crtv-sidebar-accent { width: 100%; height: 3px; }
          .crtv-contact-grid { grid-template-columns: 1fr; }
          .crtv-timeline-entry { grid-template-columns: 1fr; gap: 5px; }
          .crtv-date { flex-direction: row; flex-wrap: wrap; gap: 4px; }
          .crtv-skills, .crtv-references { grid-template-columns: 1fr; }
          .crtv-simple-entry { grid-template-columns: 1fr; gap: 5px; }
          .crtv-simple-date { white-space: normal; }
        }

        /* Creative visual identity overrides */

        .crtv-header { border-radius: 0 0 34px 0; position: relative; }
        .crtv-header::before { content: ""; position: absolute; left: 0; top: 0; width: 8px; height: 100%; background: var(--crtv-primary); }
        .crtv-header-inner { gap: 30px; }
        .crtv-photo-frame {
  box-shadow: none !important;
}
        .crtv-section-title { text-transform: none; letter-spacing: .2px; }
        .crtv-section-title::after { width: 56px; border-radius: 8px; }
        .crtv-sidebar { border-radius: 24px 0 0 0; }
        .crtv-interest { border-radius: 8px; }
        .crtv-skill-bar { height: 7px; border-radius: 4px; }
        
            `}</style>
    </div>
  );
}
