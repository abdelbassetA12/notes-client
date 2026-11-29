import { useEffect } from "react";
import { useResume, useTemplateDesign } from "../context/ResumeContext";

const TEMPLATE_DEFAULT_DESIGN = {
  sidebarBackground: "#F4EDE3",
  mainBackground: "#FFFCF7",
  headerBackground: "#EFE1D6",
  primaryColor: "#8B2E3C",
  nameColor: "#42242A",
  headingColor: "#6E2934",
  subheadingColor: "#8B6C68",
  textColor: "#463638",
  linkColor: "#8B2E3C",
  dividerColor: "#E6D3CA",
  sidebarTextColor: "#6E2934",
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
  photoBorderColor: "#FFFCF7",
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

export default function PrestigeTemplate({ resume }) {
  const design = useTemplateDesign(
      "prestige",
      TEMPLATE_DEFAULT_DESIGN
    );
  
    /*
  const { design: savedDesign, registerTemplateDefaults } = useResume();

  useEffect(() => {
    registerTemplateDefaults("prestige", TEMPLATE_DEFAULT_DESIGN);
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
    <h2 className={`prstg-section-title ${side ? "prstg-section-title--side" : ""} prstg-title-${value("sectionTitleStyle", "accent")}`}>
      <span>{label}</span>
    </h2>
  );

  const contactItem = (icon, content) => {
    if (!hasValue(content)) return null;
    return (
      <div className="prstg-contact-item" key={`${icon}-${content}`}>
        {design.showIcons !== false && <span className="prstg-contact-icon">{icon}</span>}
        <span className="prstg-contact-value">{content}</span>
      </div>
    );
  };

  const renderDate = (start, end, present = false) => {
    if (!hasValue(start) && !hasValue(end) && !present) return null;
    return (
      <div className="prstg-date">
        {hasValue(start) && <span>{start}</span>}
        {hasValue(start) && hasValue(end) && <span className="prstg-date-dash">—</span>}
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
      <div className="prstg-timeline">
        {items.map((item, index) => {
          const fields = getFields(item);
          return (
            <article className="prstg-timeline-entry" key={item.id || `${kind}-${index}`}>
              {renderDate(fields.start, fields.end, kind !== "education")}
              <div className="prstg-entry-content">
                {hasValue(fields.title) && <h3>{fields.title}</h3>}
                {hasValue(fields.subtitle) && <strong>{fields.subtitle}</strong>}
                {hasValue(fields.location) && <div className="prstg-location">{fields.location}</div>}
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
      <div className="prstg-simple-list">
        {items.map((item, index) => {
          const fields = config(item);
          return (
            <article className="prstg-simple-entry" key={item.id || `${kind}-${index}`}>
              <div className="prstg-simple-copy">
                {hasValue(fields.title) && <h3>{fields.title}</h3>}
                {hasValue(fields.subtitle) && <strong>{fields.subtitle}</strong>}
                {hasValue(fields.description) && <p>{fields.description}</p>}
                {hasValue(fields.link) && (
                  <a className="prstg-link" href={fields.link} target="_blank" rel="noreferrer">
                    {fields.link}
                  </a>
                )}
              </div>
              {hasValue(fields.date) && <span className="prstg-simple-date">{fields.date}</span>}
            </article>
          );
        })}
      </div>
    );
  };

  const renderSkills = () => {
    if (!hasArray(resume?.skills)) return null;
    return (
      <div className={`prstg-skills prstg-skills--${value("skillStyle", "bars")}`}>
        {resume.skills.map((skill, index) => {
          const level = levelValue(skill.level);
          return (
            <div className="prstg-skill" key={skill.id || skill.name || index}>
              <div className="prstg-skill-top">
                <span>{skill.name}</span>
                {value("skillStyle", "bars") === "text" && <strong>{level}%</strong>}
              </div>
              {value("skillStyle", "bars") === "dots" ? (
                <div className="prstg-skill-dots">
                  {[20, 40, 60, 80, 100].map((point) => (
                    <span className={level >= point ? "active" : ""} key={point} />
                  ))}
                </div>
              ) : value("skillStyle", "bars") === "text" ? null : (
                <div className="prstg-skill-bar"><span style={{ width: `${level}%` }} /></div>
              )}
            </div>
          );
        })}
      </div>
    );
  };

  const renderLanguages = () => hasArray(resume?.languages) && (
    <div className="prstg-language-list">
      {resume.languages.map((item, index) => (
        <div className="prstg-language" key={item.id || item.name || index}>
          <span>{item.name}</span><strong>{item.level}</strong>
        </div>
      ))}
    </div>
  );

  const renderInterests = () => hasArray(resume?.interests) && (
    <div className="prstg-interest-list">
      {resume.interests.map((item, index) => {
        const name = typeof item === "string" ? item : item?.name;
        if (!hasValue(name)) return null;
        return <span className="prstg-interest" key={item?.id || `${name}-${index}`}>{name}</span>;
      })}
    </div>
  );

  const renderReferences = () => hasArray(resume?.references) && (
    <div className="prstg-references">
      {resume.references.map((item, index) => (
        <article className="prstg-reference" key={item.id || `${item.name}-${index}`}>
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
    <section className="prstg-section" key={label}>
      {sectionTitle(label)}
      {content}
    </section>
  ) : null;

  const customSections = hasArray(resume?.customSections)
    ? resume.customSections.map((item, index) => (
        <section className="prstg-section" key={item.id || `custom-${index}`}>
          {sectionTitle(item.title || "Additional information")}
          {hasValue(item.description) && <p className="prstg-custom-description">{item.description}</p>}
        </section>
      ))
    : null;

  const mainSections = [
    section("Profile", hasValue(resume?.profile) && <p className="prstg-profile">{resume.profile}</p>),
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
      <section className="prstg-side-section" key="languages">
        {sectionTitle("Languages", true)}{renderLanguages()}
      </section>
    ),
    hasArray(resume?.interests) && (
      <section className="prstg-side-section" key="interests">
        {sectionTitle("Interests", true)}{renderInterests()}
      </section>
    ),
  ].filter(Boolean);

  return (
    <div
      className="prstg-paper"
      data-show-dividers={design.showDividers ? "true" : "false"}
      data-show-timeline={design.showTimeline ? "true" : "false"}
      data-show-timeline-dots={design.showTimelineDots ? "true" : "false"}
      data-show-item-dividers={design.showItemDividers ? "true" : "false"}
      style={{
        "--prstg-sidebar": value("sidebarBackground", "#E5F0ED"),
        "--prstg-background": value("mainBackground", "#FFFCF6"),
        "--prstg-header": value("headerBackground", "#CBDEDA"),
        "--prstg-primary": value("primaryColor", "#397D73"),
        "--prstg-name": value("nameColor", "#183B36"),
        "--prstg-heading": value("headingColor", "#24564F"),
        "--prstg-subheading": value("subheadingColor", "#42645E"),
        "--prstg-text": value("textColor", "#394B47"),
        "--prstg-link": value("linkColor", "#397D73"),
        "--prstg-divider": value("dividerColor", "#D3DFDB"),
        "--prstg-sidebar-text": value("sidebarTextColor", "#24564F"),
        "--prstg-font": value("fontFamily", "Arial"),
        "--prstg-base-size": px("baseFontSize", 10),
        "--prstg-name-size": px("nameFontSize", 32),
        "--prstg-job-size": px("jobTitleFontSize", 10),
        "--prstg-section-size": px("sectionTitleFontSize", 12),
        "--prstg-heading-size": px("headingFontSize", 11.5),
        "--prstg-subheading-size": px("subheadingFontSize", 9.5),
        "--prstg-text-size": px("textFontSize", 9.3),
        "--prstg-date-size": px("dateFontSize", 8.5),
        "--prstg-location-size": px("locationFontSize", 8.5),
        "--prstg-link-size": px("linkFontSize", 8.5),
        "--prstg-profile-size": px("profileFontSize", 10.5),
        "--prstg-contact-size": px("contactFontSize", 10),
        "--prstg-language-size": px("languageFontSize", 10.5),
        "--prstg-interest-size": px("interestFontSize", 10.5),
        "--prstg-skill-size": px("skillFontSize", 9.5),
        "--prstg-skill-percent-size": px("skillPercentageFontSize", 8),
        "--prstg-section-spacing": px("sectionSpacing", 24),
        "--prstg-title-spacing": px("sectionTitleSpacing", 14),
        "--prstg-entry-spacing": px("entrySpacing", 16),
        "--prstg-divider-width": px("sectionDividerWidth", 40),
        "--prstg-divider-thickness": px("sectionDividerThickness", 2),
      }}
    >
      <header className="prstg-header" style={{ textAlign: value("headerAlign", "left") }}>
        <div className="prstg-header-inner">
          {showPhoto && (
            <div className="prstg-photo-frame-wrap">
              <div
                className={`prstg-photo-frame ${photoStyle}`}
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
                  className="prstg-photo"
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
          <div className="prstg-heading">
            <div className="prstg-eyebrow">CURRICULUM VITAE</div>
            <h1>
              {safe(personal.firstName) || "First Name"}{" "}
              <span>{safe(personal.lastName) || "Last Name"}</span>
            </h1>
            {hasValue(personal.jobTitle) && <div className="prstg-job-title">{personal.jobTitle}</div>}
            <div className="prstg-header-rule" />
            <div className="prstg-contact-grid">
              {contactItem("✉", personal.email)}
              {contactItem("☎", personal.phone)}
              {contactItem("⌖", [personal.city, personal.country].filter(hasValue).join(", "))}
              {contactItem("↗", personal.website)}
              {contactItem("⌂", personal.address)}
            </div>
          </div>
        </div>
      </header>

      <div className="prstg-body">
        <main className="prstg-main">{mainSections}</main>
        <aside className="prstg-sidebar">
          <div className="prstg-sidebar-accent" />
          {sideSections}
          {hasValue(personal.country) && (
            <section className="prstg-side-section">
              {sectionTitle("Location", true)}
              <p className="prstg-side-copy">{[personal.city, personal.country].filter(hasValue).join(", ")}</p>
            </section>
          )}
        </aside>
      </div>

      <style>{`
        .prstg-paper {
          width: 794px;
          min-height: 1123px;
          margin: 0 auto;
          background: var(--prstg-background);
          color: var(--prstg-text);
          font-family: var(--prstg-font);
          font-size: var(--prstg-base-size);
          line-height: 1.5;
          box-sizing: border-box;
          overflow: hidden;
          box-shadow: 0 12px 38px rgba(15, 23, 42, .14);
          -webkit-print-color-adjust: exact;
          print-color-adjust: exact;
        }
        .prstg-paper *, .prstg-paper *::before, .prstg-paper *::after { box-sizing: border-box; }
        .prstg-header {
          background: var(--prstg-header);
          padding: 40px 42px 32px;
          border-bottom: 1px solid var(--prstg-divider);
        }
        .prstg-header-inner {
          display: grid;
          grid-template-columns: auto minmax(0, 1fr);
          align-items: center;
          gap: 28px;
        }
        .prstg-photo-frame-wrap { display: flex; align-items: center; justify-content: center; min-width: 0; }
        .prstg-photo-frame {
          position: relative;
          flex: 0 0 auto;
          overflow: hidden;
          isolation: isolate;
          display: block;
          background: var(--prstg-sidebar);
          border-style: solid;
          border-color: var(--prstg-background);
          -webkit-print-color-adjust: exact;
          print-color-adjust: exact;
        }
        .prstg-photo-frame.circle { border-radius: 50%; }
        .prstg-photo-frame.rounded { border-radius: 18px; }
        .prstg-photo-frame.soft { border-radius: 28px; }
        .prstg-photo-frame.square { border-radius: 0; }
        .prstg-photo-frame.pill { border-radius: 999px; }
        .prstg-photo-frame.top-rounded { border-radius: 28px 28px 0 0; }
        .prstg-photo-frame.bottom-rounded { border-radius: 0 0 28px 28px; }
        .prstg-photo {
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
        .prstg-heading { min-width: 0; }
        .prstg-eyebrow {
          color: var(--prstg-primary);
          font-size: 8px;
          font-weight: 700;
          letter-spacing: 3px;
          margin-bottom: 9px;
        }
        .prstg-heading h1 {
          margin: 0;
          color: var(--prstg-name);
          font-size: var(--prstg-name-size);
          line-height: 1.08;
          font-weight: 300;
          letter-spacing: .2px;
          overflow-wrap: anywhere;
        }
        .prstg-heading h1 span { font-weight: 750; }
        .prstg-job-title {
          margin-top: 10px;
          color: var(--prstg-primary);
          font-size: var(--prstg-job-size);
          font-weight: 700;
          letter-spacing: 1.7px;
          text-transform: uppercase;
          overflow-wrap: anywhere;
        }
        .prstg-header-rule { width: 46px; height: 3px; background: var(--prstg-primary); margin: 18px 0 16px; }
        .prstg-contact-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 9px 18px; }
        .prstg-contact-item { display: grid; grid-template-columns: 17px minmax(0, 1fr); gap: 7px; align-items: start; min-width: 0; color: var(--prstg-text); font-size: var(--prstg-contact-size); line-height: 1.4; }
        .prstg-contact-icon { color: var(--prstg-primary); font-weight: 700; text-align: center; }
        .prstg-contact-value { min-width: 0; overflow-wrap: anywhere; }
        .prstg-body { display: grid; grid-template-columns: minmax(0, 1fr) 225px; align-items: stretch; }
        .prstg-main { min-width: 0; padding: 34px 34px 46px 42px; }
        .prstg-sidebar { min-width: 0; position: relative; padding: 35px 23px 35px; background: var(--prstg-sidebar); color: var(--prstg-sidebar-text); }
        .prstg-sidebar-accent { position: absolute; left: 0; top: 0; width: 4px; height: 100%; background: var(--prstg-primary); opacity: .7; }
        .prstg-section { width: 100%; min-width: 0; margin-top: var(--prstg-section-spacing); page-break-inside: auto; }
        .prstg-main > .prstg-section:first-child { margin-top: 0; }
        .prstg-section-title {
          position: relative;
          margin: 0 0 var(--prstg-title-spacing);
          padding: 0 0 9px;
          color: var(--prstg-heading);
          font-size: var(--prstg-section-size);
          line-height: 1.25;
          font-weight: ${Number(value("sectionTitleWeight", 700))};
          letter-spacing: ${Number(value("sectionTitleLetterSpacing", 1.8))}px;
          text-align: ${value("sectionTitleAlign", "left")};
          text-transform: ${value("uppercaseTitles", true) ? "uppercase" : "none"};
          overflow-wrap: anywhere;
        }
        .prstg-section-title::after {
          content: "";
          position: absolute;
          left: 0;
          bottom: 0;
          width: var(--prstg-divider-width);
          height: var(--prstg-divider-thickness);
          background: var(--prstg-primary);
        }
        .prstg-section-title.prstg-title-plain { padding-bottom: 0; }
        .prstg-section-title.prstg-title-plain::after { display: none; }
        .prstg-section-title.prstg-title-minimal::after { width: 100%; height: 1px; opacity: .45; }
        .prstg-section-title--side { color: var(--prstg-sidebar-text); }
        .prstg-section-title--side::after { background: var(--prstg-primary); }
        .prstg-paper[data-show-dividers="false"] .prstg-section-title::after { display: none; }
        .prstg-paper[data-show-dividers="false"] .prstg-section-title { padding-bottom: 0; }
        .prstg-profile, .prstg-custom-description {
          margin: 0;
          color: var(--prstg-text);
          font-size: var(--prstg-profile-size);
          line-height: 1.65;
          overflow-wrap: anywhere;
        }
        .prstg-timeline { display: flex; flex-direction: column; gap: var(--prstg-entry-spacing); }
        .prstg-timeline-entry { display: grid; grid-template-columns: 72px minmax(0, 1fr); gap: 15px; min-width: 0; page-break-inside: avoid; }
        .prstg-date { display: flex; flex-direction: column; gap: 1px; padding-top: 2px; color: var(--prstg-subheading); font-size: var(--prstg-date-size); line-height: 1.4; text-transform: uppercase; letter-spacing: .2px; overflow-wrap: anywhere; }
        .prstg-date-dash { opacity: .65; }
        .prstg-entry-content { position: relative; min-width: 0; padding-left: 14px; border-left: 1px solid var(--prstg-divider); }
        .prstg-entry-content::before { content: ""; position: absolute; left: -4px; top: 5px; width: 7px; height: 7px; border-radius: 50%; background: var(--prstg-primary); }
        .prstg-paper[data-show-timeline="false"] .prstg-entry-content { border-left: 0; padding-left: 0; }
        .prstg-paper[data-show-timeline="false"] .prstg-entry-content::before,
        .prstg-paper[data-show-timeline-dots="false"] .prstg-entry-content::before { display: none; }
        .prstg-paper[data-show-timeline="false"] .prstg-timeline-entry { grid-template-columns: 72px minmax(0, 1fr); }
        .prstg-entry-content h3, .prstg-simple-entry h3, .prstg-reference h3 { margin: 0; color: var(--prstg-text); font-size: var(--prstg-heading-size); font-weight: 700; line-height: 1.35; overflow-wrap: anywhere; }
        .prstg-entry-content strong, .prstg-simple-entry strong { display: block; margin-top: 3px; color: var(--prstg-subheading); font-size: var(--prstg-subheading-size); line-height: 1.4; font-weight: 650; overflow-wrap: anywhere; }
        .prstg-location { margin-top: 3px; color: var(--prstg-subheading); font-size: var(--prstg-location-size); overflow-wrap: anywhere; }
        .prstg-entry-content p, .prstg-simple-entry p { margin: 6px 0 0; color: var(--prstg-text); font-size: var(--prstg-text-size); line-height: 1.55; overflow-wrap: anywhere; }
        .prstg-simple-list { display: flex; flex-direction: column; }
        .prstg-simple-entry { display: grid; grid-template-columns: minmax(0, 1fr) auto; gap: 16px; padding-bottom: 13px; margin-bottom: 13px; border-bottom: 1px solid var(--prstg-divider); min-width: 0; page-break-inside: avoid; }
        .prstg-simple-entry:last-child { margin-bottom: 0; }
        .prstg-paper[data-show-item-dividers="false"] .prstg-simple-entry { border-bottom: 0; padding-bottom: 0; }
        .prstg-simple-date { color: var(--prstg-subheading); font-size: var(--prstg-date-size); white-space: nowrap; }
        .prstg-link { display: block; margin-top: 5px; color: var(--prstg-link); font-size: var(--prstg-link-size); line-height: 1.4; text-decoration: none; overflow-wrap: anywhere; }
        .prstg-link:hover { text-decoration: underline; }
        .prstg-skills { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 14px 22px; }
        .prstg-skill { min-width: 0; }
        .prstg-skill-top { display: flex; justify-content: space-between; align-items: center; gap: 8px; margin-bottom: 6px; color: var(--prstg-text); font-size: var(--prstg-skill-size); font-weight: 600; }
        .prstg-skill-top span { min-width: 0; overflow-wrap: anywhere; }
        .prstg-skill-top strong { color: var(--prstg-subheading); font-size: var(--prstg-skill-percent-size); font-weight: 500; }
        .prstg-skill-bar { width: 100%; height: 5px; background: var(--prstg-divider); overflow: hidden; border-radius: 20px; }
        .prstg-skill-bar span { display: block; height: 100%; background: var(--prstg-primary); border-radius: inherit; }
        .prstg-skill-dots { display: flex; gap: 5px; }
        .prstg-skill-dots span { width: 7px; height: 7px; border-radius: 50%; background: var(--prstg-divider); }
        .prstg-skill-dots span.active { background: var(--prstg-primary); }
        .prstg-side-section { margin: 0 0 26px; }
        .prstg-side-section:last-child { margin-bottom: 0; }
        .prstg-language-list { display: flex; flex-direction: column; gap: 10px; }
        .prstg-language { display: flex; justify-content: space-between; align-items: flex-start; gap: 8px; padding-bottom: 8px; border-bottom: 1px solid color-mix(in srgb, var(--prstg-sidebar-text) 16%, transparent); color: var(--prstg-sidebar-text); font-size: var(--prstg-language-size); }
        .prstg-language:last-child { border-bottom: 0; padding-bottom: 0; }
        .prstg-language strong { font-size: calc(var(--prstg-language-size) - 1px); font-weight: 600; opacity: .75; text-align: right; }
        .prstg-interest-list { display: flex; flex-wrap: wrap; gap: 7px; }
        .prstg-interest { max-width: 100%; padding: 5px 8px; border: 1px solid color-mix(in srgb, var(--prstg-primary) 35%, transparent); border-radius: 999px; color: var(--prstg-sidebar-text); font-size: var(--prstg-interest-size); overflow-wrap: anywhere; }
        .prstg-side-copy { margin: 0; font-size: var(--prstg-profile-size); line-height: 1.5; overflow-wrap: anywhere; }
        .prstg-references { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 16px; }
        .prstg-reference { min-width: 0; padding-left: 11px; border-left: 2px solid var(--prstg-primary); page-break-inside: avoid; }
        .prstg-reference strong { display: block; margin-top: 3px; color: var(--prstg-primary); font-size: var(--prstg-subheading-size); overflow-wrap: anywhere; }
        .prstg-reference p { margin: 3px 0 0; color: var(--prstg-text); font-size: var(--prstg-text-size); overflow-wrap: anywhere; }
        @page { size: A4; margin: 0; }
        @media print {
          .prstg-paper { width: 794px; min-height: 1123px; margin: 0; box-shadow: none; }
          .prstg-header, .prstg-sidebar { -webkit-print-color-adjust: exact; print-color-adjust: exact; }
          .prstg-photo-frame { overflow: hidden; }
        }
        @media (max-width: 850px) { .prstg-paper { width: 100%; min-height: auto; } }
        @media (max-width: 650px) {
          .prstg-header { padding: 28px 22px 24px; }
          .prstg-header-inner { grid-template-columns: 1fr; gap: 18px; }
          .prstg-photo-frame-wrap { justify-content: flex-start; }
          .prstg-body { grid-template-columns: 1fr; }
          .prstg-main { padding: 28px 22px; }
          .prstg-sidebar { padding: 27px 22px; }
          .prstg-sidebar-accent { width: 100%; height: 3px; }
          .prstg-contact-grid { grid-template-columns: 1fr; }
          .prstg-timeline-entry { grid-template-columns: 1fr; gap: 5px; }
          .prstg-date { flex-direction: row; flex-wrap: wrap; gap: 4px; }
          .prstg-skills, .prstg-references { grid-template-columns: 1fr; }
          .prstg-simple-entry { grid-template-columns: 1fr; gap: 5px; }
          .prstg-simple-date { white-space: normal; }
        }

        /* Prestige visual identity overrides */

        .prstg-paper { font-family: Georgia, "Times New Roman", serif; }
        .prstg-header { border-bottom: 1px solid var(--prstg-primary); }
        .prstg-eyebrow { letter-spacing: 3px; font-size: 8px; }
        .prstg-heading h1 { font-weight: 500; letter-spacing: .3px; }
        .prstg-section-title { letter-spacing: 1.4px; }
        .prstg-section-title::after { height: 1px; width: 52px; }
        .prstg-photo-frame { box-shadow: none !important; }
        .prstg-reference { border-left-width: 1px; }
        .prstg-interest { border-radius: 2px; }
        
            `}</style>
    </div>
  );
}
