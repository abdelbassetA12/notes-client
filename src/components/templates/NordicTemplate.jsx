import { useEffect } from "react";
import { useResume, useTemplateDesign } from "../context/ResumeContext";

const TEMPLATE_DEFAULT_DESIGN = {
  sidebarBackground: "#E8E5DC",
  mainBackground: "#FCFBF7",
  headerBackground: "#E8E5DC",
  primaryColor: "#718477",
  nameColor: "#25352D",
  headingColor: "#344B3D",
  subheadingColor: "#69776D",
  textColor: "#39443D",
  linkColor: "#718477",
  dividerColor: "#D8D7CC",
  sidebarTextColor: "#344B3D",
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
  photoBorderColor: "#FCFBF7",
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

export default function NordicTemplate({ resume }) {
  const design = useTemplateDesign(
      "nordic",
      TEMPLATE_DEFAULT_DESIGN
    );
  /*
  const { design: savedDesign, registerTemplateDefaults } = useResume();

  useEffect(() => {
    registerTemplateDefaults("nordic", TEMPLATE_DEFAULT_DESIGN);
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
    <h2 className={`nordcv-section-title ${side ? "nordcv-section-title--side" : ""} nordcv-title-${value("sectionTitleStyle", "accent")}`}>
      <span>{label}</span>
    </h2>
  );

  const contactItem = (icon, content) => {
    if (!hasValue(content)) return null;
    return (
      <div className="nordcv-contact-item" key={`${icon}-${content}`}>
        {design.showIcons !== false && <span className="nordcv-contact-icon">{icon}</span>}
        <span className="nordcv-contact-value">{content}</span>
      </div>
    );
  };

  const renderDate = (start, end, present = false) => {
    if (!hasValue(start) && !hasValue(end) && !present) return null;
    return (
      <div className="nordcv-date">
        {hasValue(start) && <span>{start}</span>}
        {hasValue(start) && hasValue(end) && <span className="nordcv-date-dash">—</span>}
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
      <div className="nordcv-timeline">
        {items.map((item, index) => {
          const fields = getFields(item);
          return (
            <article className="nordcv-timeline-entry" key={item.id || `${kind}-${index}`}>
              {renderDate(fields.start, fields.end, kind !== "education")}
              <div className="nordcv-entry-content">
                {hasValue(fields.title) && <h3>{fields.title}</h3>}
                {hasValue(fields.subtitle) && <strong>{fields.subtitle}</strong>}
                {hasValue(fields.location) && <div className="nordcv-location">{fields.location}</div>}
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
      <div className="nordcv-simple-list">
        {items.map((item, index) => {
          const fields = config(item);
          return (
            <article className="nordcv-simple-entry" key={item.id || `${kind}-${index}`}>
              <div className="nordcv-simple-copy">
                {hasValue(fields.title) && <h3>{fields.title}</h3>}
                {hasValue(fields.subtitle) && <strong>{fields.subtitle}</strong>}
                {hasValue(fields.description) && <p>{fields.description}</p>}
                {hasValue(fields.link) && (
                  <a className="nordcv-link" href={fields.link} target="_blank" rel="noreferrer">
                    {fields.link}
                  </a>
                )}
              </div>
              {hasValue(fields.date) && <span className="nordcv-simple-date">{fields.date}</span>}
            </article>
          );
        })}
      </div>
    );
  };

  const renderSkills = () => {
    if (!hasArray(resume?.skills)) return null;
    return (
      <div className={`nordcv-skills nordcv-skills--${value("skillStyle", "bars")}`}>
        {resume.skills.map((skill, index) => {
          const level = levelValue(skill.level);
          return (
            <div className="nordcv-skill" key={skill.id || skill.name || index}>
              <div className="nordcv-skill-top">
                <span>{skill.name}</span>
                {value("skillStyle", "bars") === "text" && <strong>{level}%</strong>}
              </div>
              {value("skillStyle", "bars") === "dots" ? (
                <div className="nordcv-skill-dots">
                  {[20, 40, 60, 80, 100].map((point) => (
                    <span className={level >= point ? "active" : ""} key={point} />
                  ))}
                </div>
              ) : value("skillStyle", "bars") === "text" ? null : (
                <div className="nordcv-skill-bar"><span style={{ width: `${level}%` }} /></div>
              )}
            </div>
          );
        })}
      </div>
    );
  };

  const renderLanguages = () => hasArray(resume?.languages) && (
    <div className="nordcv-language-list">
      {resume.languages.map((item, index) => (
        <div className="nordcv-language" key={item.id || item.name || index}>
          <span>{item.name}</span><strong>{item.level}</strong>
        </div>
      ))}
    </div>
  );

  const renderInterests = () => hasArray(resume?.interests) && (
    <div className="nordcv-interest-list">
      {resume.interests.map((item, index) => {
        const name = typeof item === "string" ? item : item?.name;
        if (!hasValue(name)) return null;
        return <span className="nordcv-interest" key={item?.id || `${name}-${index}`}>{name}</span>;
      })}
    </div>
  );

  const renderReferences = () => hasArray(resume?.references) && (
    <div className="nordcv-references">
      {resume.references.map((item, index) => (
        <article className="nordcv-reference" key={item.id || `${item.name}-${index}`}>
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
    <section className="nordcv-section" key={label}>
      {sectionTitle(label)}
      {content}
    </section>
  ) : null;

  const customSections = hasArray(resume?.customSections)
    ? resume.customSections.map((item, index) => (
        <section className="nordcv-section" key={item.id || `custom-${index}`}>
          {sectionTitle(item.title || "Additional information")}
          {hasValue(item.description) && <p className="nordcv-custom-description">{item.description}</p>}
        </section>
      ))
    : null;

  const mainSections = [
    section("Profile", hasValue(resume?.profile) && <p className="nordcv-profile">{resume.profile}</p>),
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
      <section className="nordcv-side-section" key="languages">
        {sectionTitle("Languages", true)}{renderLanguages()}
      </section>
    ),
    hasArray(resume?.interests) && (
      <section className="nordcv-side-section" key="interests">
        {sectionTitle("Interests", true)}{renderInterests()}
      </section>
    ),
  ].filter(Boolean);

  return (
    <div
      className="nordcv-paper"
      data-show-dividers={design.showDividers ? "true" : "false"}
      data-show-timeline={design.showTimeline ? "true" : "false"}
      data-show-timeline-dots={design.showTimelineDots ? "true" : "false"}
      data-show-item-dividers={design.showItemDividers ? "true" : "false"}
      style={{
        "--nordcv-sidebar": value("sidebarBackground", "#E5F0ED"),
        "--nordcv-background": value("mainBackground", "#FFFCF6"),
        "--nordcv-header": value("headerBackground", "#CBDEDA"),
        "--nordcv-primary": value("primaryColor", "#397D73"),
        "--nordcv-name": value("nameColor", "#183B36"),
        "--nordcv-heading": value("headingColor", "#24564F"),
        "--nordcv-subheading": value("subheadingColor", "#42645E"),
        "--nordcv-text": value("textColor", "#394B47"),
        "--nordcv-link": value("linkColor", "#397D73"),
        "--nordcv-divider": value("dividerColor", "#D3DFDB"),
        "--nordcv-sidebar-text": value("sidebarTextColor", "#24564F"),
        "--nordcv-font": value("fontFamily", "Arial"),
        "--nordcv-base-size": px("baseFontSize", 10),
        "--nordcv-name-size": px("nameFontSize", 32),
        "--nordcv-job-size": px("jobTitleFontSize", 10),
        "--nordcv-section-size": px("sectionTitleFontSize", 12),
        "--nordcv-heading-size": px("headingFontSize", 11.5),
        "--nordcv-subheading-size": px("subheadingFontSize", 9.5),
        "--nordcv-text-size": px("textFontSize", 9.3),
        "--nordcv-date-size": px("dateFontSize", 8.5),
        "--nordcv-location-size": px("locationFontSize", 8.5),
        "--nordcv-link-size": px("linkFontSize", 8.5),
        "--nordcv-profile-size": px("profileFontSize", 10.5),
        "--nordcv-contact-size": px("contactFontSize", 10),
        "--nordcv-language-size": px("languageFontSize", 10.5),
        "--nordcv-interest-size": px("interestFontSize", 10.5),
        "--nordcv-skill-size": px("skillFontSize", 9.5),
        "--nordcv-skill-percent-size": px("skillPercentageFontSize", 8),
        "--nordcv-section-spacing": px("sectionSpacing", 24),
        "--nordcv-title-spacing": px("sectionTitleSpacing", 14),
        "--nordcv-entry-spacing": px("entrySpacing", 16),
        "--nordcv-divider-width": px("sectionDividerWidth", 40),
        "--nordcv-divider-thickness": px("sectionDividerThickness", 2),
      }}
    >
      <header className="nordcv-header" style={{ textAlign: value("headerAlign", "left") }}>
        <div className="nordcv-header-inner">
          {showPhoto && (
            <div className="nordcv-photo-frame-wrap">
              <div
                className={`nordcv-photo-frame ${photoStyle}`}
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
                  className="nordcv-photo"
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
          <div className="nordcv-heading">
            <div className="nordcv-eyebrow">CURRICULUM VITAE</div>
            <h1>
              {safe(personal.firstName) || "First Name"}{" "}
              <span>{safe(personal.lastName) || "Last Name"}</span>
            </h1>
            {hasValue(personal.jobTitle) && <div className="nordcv-job-title">{personal.jobTitle}</div>}
            <div className="nordcv-header-rule" />
            <div className="nordcv-contact-grid">
              {contactItem("✉", personal.email)}
              {contactItem("☎", personal.phone)}
              {contactItem("⌖", [personal.city, personal.country].filter(hasValue).join(", "))}
              {contactItem("↗", personal.website)}
              {contactItem("⌂", personal.address)}
            </div>
          </div>
        </div>
      </header>

      <div className="nordcv-body">
        <main className="nordcv-main">{mainSections}</main>
        <aside className="nordcv-sidebar">
          <div className="nordcv-sidebar-accent" />
          {sideSections}
          {hasValue(personal.country) && (
            <section className="nordcv-side-section">
              {sectionTitle("Location", true)}
              <p className="nordcv-side-copy">{[personal.city, personal.country].filter(hasValue).join(", ")}</p>
            </section>
          )}
        </aside>
      </div>

      <style>{`
        .nordcv-paper {
          width: 794px;
          min-height: 1123px;
          margin: 0 auto;
          background: var(--nordcv-background);
          color: var(--nordcv-text);
          font-family: var(--nordcv-font);
          font-size: var(--nordcv-base-size);
          line-height: 1.5;
          box-sizing: border-box;
          overflow: hidden;
          box-shadow: 0 12px 38px rgba(15, 23, 42, .14);
          -webkit-print-color-adjust: exact;
          print-color-adjust: exact;
        }
        .nordcv-paper *, .nordcv-paper *::before, .nordcv-paper *::after { box-sizing: border-box; }
        .nordcv-header {
          background: var(--nordcv-header);
          padding: 40px 42px 32px;
          border-bottom: 1px solid var(--nordcv-divider);
        }
        .nordcv-header-inner {
          display: grid;
          grid-template-columns: auto minmax(0, 1fr);
          align-items: center;
          gap: 28px;
        }
        .nordcv-photo-frame-wrap { display: flex; align-items: center; justify-content: center; min-width: 0; }
        .nordcv-photo-frame {
          position: relative;
          flex: 0 0 auto;
          overflow: hidden;
          isolation: isolate;
          display: block;
          background: var(--nordcv-sidebar);
          border-style: solid;
          border-color: var(--nordcv-background);
          -webkit-print-color-adjust: exact;
          print-color-adjust: exact;
        }
        .nordcv-photo-frame.circle { border-radius: 50%; }
        .nordcv-photo-frame.rounded { border-radius: 18px; }
        .nordcv-photo-frame.soft { border-radius: 28px; }
        .nordcv-photo-frame.square { border-radius: 0; }
        .nordcv-photo-frame.pill { border-radius: 999px; }
        .nordcv-photo-frame.top-rounded { border-radius: 28px 28px 0 0; }
        .nordcv-photo-frame.bottom-rounded { border-radius: 0 0 28px 28px; }
        .nordcv-photo {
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
        .nordcv-heading { min-width: 0; }
        .nordcv-eyebrow {
          color: var(--nordcv-primary);
          font-size: 8px;
          font-weight: 700;
          letter-spacing: 3px;
          margin-bottom: 9px;
        }
        .nordcv-heading h1 {
          margin: 0;
          color: var(--nordcv-name);
          font-size: var(--nordcv-name-size);
          line-height: 1.08;
          font-weight: 300;
          letter-spacing: .2px;
          overflow-wrap: anywhere;
        }
        .nordcv-heading h1 span { font-weight: 750; }
        .nordcv-job-title {
          margin-top: 10px;
          color: var(--nordcv-primary);
          font-size: var(--nordcv-job-size);
          font-weight: 700;
          letter-spacing: 1.7px;
          text-transform: uppercase;
          overflow-wrap: anywhere;
        }
        .nordcv-header-rule { width: 46px; height: 3px; background: var(--nordcv-primary); margin: 18px 0 16px; }
        .nordcv-contact-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 9px 18px; }
        .nordcv-contact-item { display: grid; grid-template-columns: 17px minmax(0, 1fr); gap: 7px; align-items: start; min-width: 0; color: var(--nordcv-text); font-size: var(--nordcv-contact-size); line-height: 1.4; }
        .nordcv-contact-icon { color: var(--nordcv-primary); font-weight: 700; text-align: center; }
        .nordcv-contact-value { min-width: 0; overflow-wrap: anywhere; }
        .nordcv-body { display: grid; grid-template-columns: minmax(0, 1fr) 225px; align-items: stretch; }
        .nordcv-main { min-width: 0; padding: 34px 34px 46px 42px; }
        .nordcv-sidebar { min-width: 0; position: relative; padding: 35px 23px 35px; background: var(--nordcv-sidebar); color: var(--nordcv-sidebar-text); }
        .nordcv-sidebar-accent { position: absolute; left: 0; top: 0; width: 4px; height: 100%; background: var(--nordcv-primary); opacity: .7; }
        .nordcv-section { width: 100%; min-width: 0; margin-top: var(--nordcv-section-spacing); page-break-inside: auto; }
        .nordcv-main > .nordcv-section:first-child { margin-top: 0; }
        .nordcv-section-title {
          position: relative;
          margin: 0 0 var(--nordcv-title-spacing);
          padding: 0 0 9px;
          color: var(--nordcv-heading);
          font-size: var(--nordcv-section-size);
          line-height: 1.25;
          font-weight: ${Number(value("sectionTitleWeight", 700))};
          letter-spacing: ${Number(value("sectionTitleLetterSpacing", 1.8))}px;
          text-align: ${value("sectionTitleAlign", "left")};
          text-transform: ${value("uppercaseTitles", true) ? "uppercase" : "none"};
          overflow-wrap: anywhere;
        }
        .nordcv-section-title::after {
          content: "";
          position: absolute;
          left: 0;
          bottom: 0;
          width: var(--nordcv-divider-width);
          height: var(--nordcv-divider-thickness);
          background: var(--nordcv-primary);
        }
        .nordcv-section-title.nordcv-title-plain { padding-bottom: 0; }
        .nordcv-section-title.nordcv-title-plain::after { display: none; }
        .nordcv-section-title.nordcv-title-minimal::after { width: 100%; height: 1px; opacity: .45; }
        .nordcv-section-title--side { color: var(--nordcv-sidebar-text); }
        .nordcv-section-title--side::after { background: var(--nordcv-primary); }
        .nordcv-paper[data-show-dividers="false"] .nordcv-section-title::after { display: none; }
        .nordcv-paper[data-show-dividers="false"] .nordcv-section-title { padding-bottom: 0; }
        .nordcv-profile, .nordcv-custom-description {
          margin: 0;
          color: var(--nordcv-text);
          font-size: var(--nordcv-profile-size);
          line-height: 1.65;
          overflow-wrap: anywhere;
        }
        .nordcv-timeline { display: flex; flex-direction: column; gap: var(--nordcv-entry-spacing); }
        .nordcv-timeline-entry { display: grid; grid-template-columns: 72px minmax(0, 1fr); gap: 15px; min-width: 0; page-break-inside: avoid; }
        .nordcv-date { display: flex; flex-direction: column; gap: 1px; padding-top: 2px; color: var(--nordcv-subheading); font-size: var(--nordcv-date-size); line-height: 1.4; text-transform: uppercase; letter-spacing: .2px; overflow-wrap: anywhere; }
        .nordcv-date-dash { opacity: .65; }
        .nordcv-entry-content { position: relative; min-width: 0; padding-left: 14px; border-left: 1px solid var(--nordcv-divider); }
        .nordcv-entry-content::before { content: ""; position: absolute; left: -4px; top: 5px; width: 7px; height: 7px; border-radius: 50%; background: var(--nordcv-primary); }
        .nordcv-paper[data-show-timeline="false"] .nordcv-entry-content { border-left: 0; padding-left: 0; }
        .nordcv-paper[data-show-timeline="false"] .nordcv-entry-content::before,
        .nordcv-paper[data-show-timeline-dots="false"] .nordcv-entry-content::before { display: none; }
        .nordcv-paper[data-show-timeline="false"] .nordcv-timeline-entry { grid-template-columns: 72px minmax(0, 1fr); }
        .nordcv-entry-content h3, .nordcv-simple-entry h3, .nordcv-reference h3 { margin: 0; color: var(--nordcv-text); font-size: var(--nordcv-heading-size); font-weight: 700; line-height: 1.35; overflow-wrap: anywhere; }
        .nordcv-entry-content strong, .nordcv-simple-entry strong { display: block; margin-top: 3px; color: var(--nordcv-subheading); font-size: var(--nordcv-subheading-size); line-height: 1.4; font-weight: 650; overflow-wrap: anywhere; }
        .nordcv-location { margin-top: 3px; color: var(--nordcv-subheading); font-size: var(--nordcv-location-size); overflow-wrap: anywhere; }
        .nordcv-entry-content p, .nordcv-simple-entry p { margin: 6px 0 0; color: var(--nordcv-text); font-size: var(--nordcv-text-size); line-height: 1.55; overflow-wrap: anywhere; }
        .nordcv-simple-list { display: flex; flex-direction: column; }
        .nordcv-simple-entry { display: grid; grid-template-columns: minmax(0, 1fr) auto; gap: 16px; padding-bottom: 13px; margin-bottom: 13px; border-bottom: 1px solid var(--nordcv-divider); min-width: 0; page-break-inside: avoid; }
        .nordcv-simple-entry:last-child { margin-bottom: 0; }
        .nordcv-paper[data-show-item-dividers="false"] .nordcv-simple-entry { border-bottom: 0; padding-bottom: 0; }
        .nordcv-simple-date { color: var(--nordcv-subheading); font-size: var(--nordcv-date-size); white-space: nowrap; }
        .nordcv-link { display: block; margin-top: 5px; color: var(--nordcv-link); font-size: var(--nordcv-link-size); line-height: 1.4; text-decoration: none; overflow-wrap: anywhere; }
        .nordcv-link:hover { text-decoration: underline; }
        .nordcv-skills { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 14px 22px; }
        .nordcv-skill { min-width: 0; }
        .nordcv-skill-top { display: flex; justify-content: space-between; align-items: center; gap: 8px; margin-bottom: 6px; color: var(--nordcv-text); font-size: var(--nordcv-skill-size); font-weight: 600; }
        .nordcv-skill-top span { min-width: 0; overflow-wrap: anywhere; }
        .nordcv-skill-top strong { color: var(--nordcv-subheading); font-size: var(--nordcv-skill-percent-size); font-weight: 500; }
        .nordcv-skill-bar { width: 100%; height: 5px; background: var(--nordcv-divider); overflow: hidden; border-radius: 20px; }
        .nordcv-skill-bar span { display: block; height: 100%; background: var(--nordcv-primary); border-radius: inherit; }
        .nordcv-skill-dots { display: flex; gap: 5px; }
        .nordcv-skill-dots span { width: 7px; height: 7px; border-radius: 50%; background: var(--nordcv-divider); }
        .nordcv-skill-dots span.active { background: var(--nordcv-primary); }
        .nordcv-side-section { margin: 0 0 26px; }
        .nordcv-side-section:last-child { margin-bottom: 0; }
        .nordcv-language-list { display: flex; flex-direction: column; gap: 10px; }
        .nordcv-language { display: flex; justify-content: space-between; align-items: flex-start; gap: 8px; padding-bottom: 8px; border-bottom: 1px solid color-mix(in srgb, var(--nordcv-sidebar-text) 16%, transparent); color: var(--nordcv-sidebar-text); font-size: var(--nordcv-language-size); }
        .nordcv-language:last-child { border-bottom: 0; padding-bottom: 0; }
        .nordcv-language strong { font-size: calc(var(--nordcv-language-size) - 1px); font-weight: 600; opacity: .75; text-align: right; }
        .nordcv-interest-list { display: flex; flex-wrap: wrap; gap: 7px; }
        .nordcv-interest { max-width: 100%; padding: 5px 8px; border: 1px solid color-mix(in srgb, var(--nordcv-primary) 35%, transparent); border-radius: 999px; color: var(--nordcv-sidebar-text); font-size: var(--nordcv-interest-size); overflow-wrap: anywhere; }
        .nordcv-side-copy { margin: 0; font-size: var(--nordcv-profile-size); line-height: 1.5; overflow-wrap: anywhere; }
        .nordcv-references { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 16px; }
        .nordcv-reference { min-width: 0; padding-left: 11px; border-left: 2px solid var(--nordcv-primary); page-break-inside: avoid; }
        .nordcv-reference strong { display: block; margin-top: 3px; color: var(--nordcv-primary); font-size: var(--nordcv-subheading-size); overflow-wrap: anywhere; }
        .nordcv-reference p { margin: 3px 0 0; color: var(--nordcv-text); font-size: var(--nordcv-text-size); overflow-wrap: anywhere; }
        @page { size: A4; margin: 0; }
        @media print {
          .nordcv-paper { width: 794px; min-height: 1123px; margin: 0; box-shadow: none; }
          .nordcv-header, .nordcv-sidebar { -webkit-print-color-adjust: exact; print-color-adjust: exact; }
          .nordcv-photo-frame { overflow: hidden; }
        }
        @media (max-width: 850px) { .nordcv-paper { width: 100%; min-height: auto; } }
        @media (max-width: 650px) {
          .nordcv-header { padding: 28px 22px 24px; }
          .nordcv-header-inner { grid-template-columns: 1fr; gap: 18px; }
          .nordcv-photo-frame-wrap { justify-content: flex-start; }
          .nordcv-body { grid-template-columns: 1fr; }
          .nordcv-main { padding: 28px 22px; }
          .nordcv-sidebar { padding: 27px 22px; }
          .nordcv-sidebar-accent { width: 100%; height: 3px; }
          .nordcv-contact-grid { grid-template-columns: 1fr; }
          .nordcv-timeline-entry { grid-template-columns: 1fr; gap: 5px; }
          .nordcv-date { flex-direction: row; flex-wrap: wrap; gap: 4px; }
          .nordcv-skills, .nordcv-references { grid-template-columns: 1fr; }
          .nordcv-simple-entry { grid-template-columns: 1fr; gap: 5px; }
          .nordcv-simple-date { white-space: normal; }
        }

        /* Nordic visual identity overrides */

        .nordcv-paper { background: var(--nordcv-background); }
        .nordcv-header { border-bottom: 1px solid var(--nordcv-divider); }
        .nordcv-eyebrow { letter-spacing: 2.5px; }
        .nordcv-sidebar { border-right: 1px solid var(--nordcv-divider); }
        .nordcv-section-title { letter-spacing: 1px; }
        .nordcv-section-title::after { width: 28px; height: 2px; }
        
        .nordcv-photo-frame { box-shadow: none !important; }
        .nordcv-entry-content::before { width: 6px; height: 6px; }
        .nordcv-skill-bar { height: 4px; }
        
            `}</style>
    </div>
  );
}
