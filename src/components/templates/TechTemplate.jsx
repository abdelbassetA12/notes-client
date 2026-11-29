import { useEffect } from "react";
import { useResume, useTemplateDesign } from "../context/ResumeContext";

const TEMPLATE_DEFAULT_DESIGN = {
  sidebarBackground: "#E7EEF3",
  mainBackground: "#FBFDFF",
  headerBackground: "#142B3B",
  primaryColor: "#00A6A6",
  nameColor: "#142B3B",
  headingColor: "#1B3C50",
  subheadingColor: "#557181",
  textColor: "#253B49",
  linkColor: "#00A6A6",
  dividerColor: "#D4E1E8",
  sidebarTextColor: "#1B3C50",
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
  photoBorderColor: "#FBFDFF",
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

export default function TechTemplate({ resume }) {
  const design = useTemplateDesign(
      "tech",
      TEMPLATE_DEFAULT_DESIGN
    );
  /*
  const { design: savedDesign, registerTemplateDefaults } = useResume();

  useEffect(() => {
    registerTemplateDefaults("tech", TEMPLATE_DEFAULT_DESIGN);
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
    <h2 className={`techcv-section-title ${side ? "techcv-section-title--side" : ""} techcv-title-${value("sectionTitleStyle", "accent")}`}>
      <span>{label}</span>
    </h2>
  );

  const contactItem = (icon, content) => {
    if (!hasValue(content)) return null;
    return (
      <div className="techcv-contact-item" key={`${icon}-${content}`}>
        {design.showIcons !== false && <span className="techcv-contact-icon">{icon}</span>}
        <span className="techcv-contact-value">{content}</span>
      </div>
    );
  };

  const renderDate = (start, end, present = false) => {
    if (!hasValue(start) && !hasValue(end) && !present) return null;
    return (
      <div className="techcv-date">
        {hasValue(start) && <span>{start}</span>}
        {hasValue(start) && hasValue(end) && <span className="techcv-date-dash">—</span>}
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
      <div className="techcv-timeline">
        {items.map((item, index) => {
          const fields = getFields(item);
          return (
            <article className="techcv-timeline-entry" key={item.id || `${kind}-${index}`}>
              {renderDate(fields.start, fields.end, kind !== "education")}
              <div className="techcv-entry-content">
                {hasValue(fields.title) && <h3>{fields.title}</h3>}
                {hasValue(fields.subtitle) && <strong>{fields.subtitle}</strong>}
                {hasValue(fields.location) && <div className="techcv-location">{fields.location}</div>}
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
      <div className="techcv-simple-list">
        {items.map((item, index) => {
          const fields = config(item);
          return (
            <article className="techcv-simple-entry" key={item.id || `${kind}-${index}`}>
              <div className="techcv-simple-copy">
                {hasValue(fields.title) && <h3>{fields.title}</h3>}
                {hasValue(fields.subtitle) && <strong>{fields.subtitle}</strong>}
                {hasValue(fields.description) && <p>{fields.description}</p>}
                {hasValue(fields.link) && (
                  <a className="techcv-link" href={fields.link} target="_blank" rel="noreferrer">
                    {fields.link}
                  </a>
                )}
              </div>
              {hasValue(fields.date) && <span className="techcv-simple-date">{fields.date}</span>}
            </article>
          );
        })}
      </div>
    );
  };

  const renderSkills = () => {
    if (!hasArray(resume?.skills)) return null;
    return (
      <div className={`techcv-skills techcv-skills--${value("skillStyle", "bars")}`}>
        {resume.skills.map((skill, index) => {
          const level = levelValue(skill.level);
          return (
            <div className="techcv-skill" key={skill.id || skill.name || index}>
              <div className="techcv-skill-top">
                <span>{skill.name}</span>
                {value("skillStyle", "bars") === "text" && <strong>{level}%</strong>}
              </div>
              {value("skillStyle", "bars") === "dots" ? (
                <div className="techcv-skill-dots">
                  {[20, 40, 60, 80, 100].map((point) => (
                    <span className={level >= point ? "active" : ""} key={point} />
                  ))}
                </div>
              ) : value("skillStyle", "bars") === "text" ? null : (
                <div className="techcv-skill-bar"><span style={{ width: `${level}%` }} /></div>
              )}
            </div>
          );
        })}
      </div>
    );
  };

  const renderLanguages = () => hasArray(resume?.languages) && (
    <div className="techcv-language-list">
      {resume.languages.map((item, index) => (
        <div className="techcv-language" key={item.id || item.name || index}>
          <span>{item.name}</span><strong>{item.level}</strong>
        </div>
      ))}
    </div>
  );

  const renderInterests = () => hasArray(resume?.interests) && (
    <div className="techcv-interest-list">
      {resume.interests.map((item, index) => {
        const name = typeof item === "string" ? item : item?.name;
        if (!hasValue(name)) return null;
        return <span className="techcv-interest" key={item?.id || `${name}-${index}`}>{name}</span>;
      })}
    </div>
  );

  const renderReferences = () => hasArray(resume?.references) && (
    <div className="techcv-references">
      {resume.references.map((item, index) => (
        <article className="techcv-reference" key={item.id || `${item.name}-${index}`}>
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
    <section className="techcv-section" key={label}>
      {sectionTitle(label)}
      {content}
    </section>
  ) : null;

  const customSections = hasArray(resume?.customSections)
    ? resume.customSections.map((item, index) => (
        <section className="techcv-section" key={item.id || `custom-${index}`}>
          {sectionTitle(item.title || "Additional information")}
          {hasValue(item.description) && <p className="techcv-custom-description">{item.description}</p>}
        </section>
      ))
    : null;

  const mainSections = [
    section("Profile", hasValue(resume?.profile) && <p className="techcv-profile">{resume.profile}</p>),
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
      <section className="techcv-side-section" key="languages">
        {sectionTitle("Languages", true)}{renderLanguages()}
      </section>
    ),
    hasArray(resume?.interests) && (
      <section className="techcv-side-section" key="interests">
        {sectionTitle("Interests", true)}{renderInterests()}
      </section>
    ),
  ].filter(Boolean);

  return (
    <div
      className="techcv-paper"
      data-show-dividers={design.showDividers ? "true" : "false"}
      data-show-timeline={design.showTimeline ? "true" : "false"}
      data-show-timeline-dots={design.showTimelineDots ? "true" : "false"}
      data-show-item-dividers={design.showItemDividers ? "true" : "false"}
      style={{
        "--techcv-sidebar": value("sidebarBackground", "#E5F0ED"),
        "--techcv-background": value("mainBackground", "#FFFCF6"),
        "--techcv-header": value("headerBackground", "#CBDEDA"),
        "--techcv-primary": value("primaryColor", "#397D73"),
        "--techcv-name": value("nameColor", "#183B36"),
        "--techcv-heading": value("headingColor", "#24564F"),
        "--techcv-subheading": value("subheadingColor", "#42645E"),
        "--techcv-text": value("textColor", "#394B47"),
        "--techcv-link": value("linkColor", "#397D73"),
        "--techcv-divider": value("dividerColor", "#D3DFDB"),
        "--techcv-sidebar-text": value("sidebarTextColor", "#24564F"),
        "--techcv-font": value("fontFamily", "Arial"),
        "--techcv-base-size": px("baseFontSize", 10),
        "--techcv-name-size": px("nameFontSize", 32),
        "--techcv-job-size": px("jobTitleFontSize", 10),
        "--techcv-section-size": px("sectionTitleFontSize", 12),
        "--techcv-heading-size": px("headingFontSize", 11.5),
        "--techcv-subheading-size": px("subheadingFontSize", 9.5),
        "--techcv-text-size": px("textFontSize", 9.3),
        "--techcv-date-size": px("dateFontSize", 8.5),
        "--techcv-location-size": px("locationFontSize", 8.5),
        "--techcv-link-size": px("linkFontSize", 8.5),
        "--techcv-profile-size": px("profileFontSize", 10.5),
        "--techcv-contact-size": px("contactFontSize", 10),
        "--techcv-language-size": px("languageFontSize", 10.5),
        "--techcv-interest-size": px("interestFontSize", 10.5),
        "--techcv-skill-size": px("skillFontSize", 9.5),
        "--techcv-skill-percent-size": px("skillPercentageFontSize", 8),
        "--techcv-section-spacing": px("sectionSpacing", 24),
        "--techcv-title-spacing": px("sectionTitleSpacing", 14),
        "--techcv-entry-spacing": px("entrySpacing", 16),
        "--techcv-divider-width": px("sectionDividerWidth", 40),
        "--techcv-divider-thickness": px("sectionDividerThickness", 2),
      }}
    >
      <header className="techcv-header" style={{ textAlign: value("headerAlign", "left") }}>
        <div className="techcv-header-inner">
          {showPhoto && (
            <div className="techcv-photo-frame-wrap">
              <div
                className={`techcv-photo-frame ${photoStyle}`}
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
                  className="techcv-photo"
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
          <div className="techcv-heading">
            <div className="techcv-eyebrow">CURRICULUM VITAE</div>
            <h1>
              {safe(personal.firstName) || "First Name"}{" "}
              <span>{safe(personal.lastName) || "Last Name"}</span>
            </h1>
            {hasValue(personal.jobTitle) && <div className="techcv-job-title">{personal.jobTitle}</div>}
            <div className="techcv-header-rule" />
            <div className="techcv-contact-grid">
              {contactItem("✉", personal.email)}
              {contactItem("☎", personal.phone)}
              {contactItem("⌖", [personal.city, personal.country].filter(hasValue).join(", "))}
              {contactItem("↗", personal.website)}
              {contactItem("⌂", personal.address)}
            </div>
          </div>
        </div>
      </header>

      <div className="techcv-body">
        <main className="techcv-main">{mainSections}</main>
        <aside className="techcv-sidebar">
          <div className="techcv-sidebar-accent" />
          {sideSections}
          {hasValue(personal.country) && (
            <section className="techcv-side-section">
              {sectionTitle("Location", true)}
              <p className="techcv-side-copy">{[personal.city, personal.country].filter(hasValue).join(", ")}</p>
            </section>
          )}
        </aside>
      </div>

      <style>{`
        .techcv-paper {
          width: 794px;
          min-height: 1123px;
          margin: 0 auto;
          background: var(--techcv-background);
          color: var(--techcv-text);
          font-family: var(--techcv-font);
          font-size: var(--techcv-base-size);
          line-height: 1.5;
          box-sizing: border-box;
          overflow: hidden;
          box-shadow: 0 12px 38px rgba(15, 23, 42, .14);
          -webkit-print-color-adjust: exact;
          print-color-adjust: exact;
        }
        .techcv-paper *, .techcv-paper *::before, .techcv-paper *::after { box-sizing: border-box; }
        .techcv-header {
          background: var(--techcv-header);
          padding: 40px 42px 32px;
          border-bottom: 1px solid var(--techcv-divider);
        }
        .techcv-header-inner {
          display: grid;
          grid-template-columns: auto minmax(0, 1fr);
          align-items: center;
          gap: 28px;
        }
        .techcv-photo-frame-wrap { display: flex; align-items: center; justify-content: center; min-width: 0; }
        .techcv-photo-frame {
          position: relative;
          flex: 0 0 auto;
          overflow: hidden;
          isolation: isolate;
          display: block;
          background: var(--techcv-sidebar);
          border-style: solid;
          border-color: var(--techcv-background);
          -webkit-print-color-adjust: exact;
          print-color-adjust: exact;
        }
        .techcv-photo-frame.circle { border-radius: 50%; }
        .techcv-photo-frame.rounded { border-radius: 18px; }
        .techcv-photo-frame.soft { border-radius: 28px; }
        .techcv-photo-frame.square { border-radius: 0; }
        .techcv-photo-frame.pill { border-radius: 999px; }
        .techcv-photo-frame.top-rounded { border-radius: 28px 28px 0 0; }
        .techcv-photo-frame.bottom-rounded { border-radius: 0 0 28px 28px; }
        .techcv-photo {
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
        .techcv-heading { min-width: 0; }
        .techcv-eyebrow {
          color: var(--techcv-primary);
          font-size: 8px;
          font-weight: 700;
          letter-spacing: 3px;
          margin-bottom: 9px;
        }
        .techcv-heading h1 {
          margin: 0;
          color: var(--techcv-name);
          font-size: var(--techcv-name-size);
          line-height: 1.08;
          font-weight: 300;
          letter-spacing: .2px;
          overflow-wrap: anywhere;
        }
        .techcv-heading h1 span { font-weight: 750; }
        .techcv-job-title {
          margin-top: 10px;
          color: var(--techcv-primary);
          font-size: var(--techcv-job-size);
          font-weight: 700;
          letter-spacing: 1.7px;
          text-transform: uppercase;
          overflow-wrap: anywhere;
        }
        .techcv-header-rule { width: 46px; height: 3px; background: var(--techcv-primary); margin: 18px 0 16px; }
        .techcv-contact-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 9px 18px; }
        .techcv-contact-item { display: grid; grid-template-columns: 17px minmax(0, 1fr); gap: 7px; align-items: start; min-width: 0; color: var(--techcv-text); font-size: var(--techcv-contact-size); line-height: 1.4; }
        .techcv-contact-icon { color: var(--techcv-primary); font-weight: 700; text-align: center; }
        .techcv-contact-value { min-width: 0; overflow-wrap: anywhere; }
        .techcv-body { display: grid; grid-template-columns: minmax(0, 1fr) 225px; align-items: stretch; }
        .techcv-main { min-width: 0; padding: 34px 34px 46px 42px; }
        .techcv-sidebar { min-width: 0; position: relative; padding: 35px 23px 35px; background: var(--techcv-sidebar); color: var(--techcv-sidebar-text); }
        .techcv-sidebar-accent { position: absolute; left: 0; top: 0; width: 4px; height: 100%; background: var(--techcv-primary); opacity: .7; }
        .techcv-section { width: 100%; min-width: 0; margin-top: var(--techcv-section-spacing); page-break-inside: auto; }
        .techcv-main > .techcv-section:first-child { margin-top: 0; }
        .techcv-section-title {
          position: relative;
          margin: 0 0 var(--techcv-title-spacing);
          padding: 0 0 9px;
          color: var(--techcv-heading);
          font-size: var(--techcv-section-size);
          line-height: 1.25;
          font-weight: ${Number(value("sectionTitleWeight", 700))};
          letter-spacing: ${Number(value("sectionTitleLetterSpacing", 1.8))}px;
          text-align: ${value("sectionTitleAlign", "left")};
          text-transform: ${value("uppercaseTitles", true) ? "uppercase" : "none"};
          overflow-wrap: anywhere;
        }
        .techcv-section-title::after {
          content: "";
          position: absolute;
          left: 0;
          bottom: 0;
          width: var(--techcv-divider-width);
          height: var(--techcv-divider-thickness);
          background: var(--techcv-primary);
        }
        .techcv-section-title.techcv-title-plain { padding-bottom: 0; }
        .techcv-section-title.techcv-title-plain::after { display: none; }
        .techcv-section-title.techcv-title-minimal::after { width: 100%; height: 1px; opacity: .45; }
        .techcv-section-title--side { color: var(--techcv-sidebar-text); }
        .techcv-section-title--side::after { background: var(--techcv-primary); }
        .techcv-paper[data-show-dividers="false"] .techcv-section-title::after { display: none; }
        .techcv-paper[data-show-dividers="false"] .techcv-section-title { padding-bottom: 0; }
        .techcv-profile, .techcv-custom-description {
          margin: 0;
          color: var(--techcv-text);
          font-size: var(--techcv-profile-size);
          line-height: 1.65;
          overflow-wrap: anywhere;
        }
        .techcv-timeline { display: flex; flex-direction: column; gap: var(--techcv-entry-spacing); }
        .techcv-timeline-entry { display: grid; grid-template-columns: 72px minmax(0, 1fr); gap: 15px; min-width: 0; page-break-inside: avoid; }
        .techcv-date { display: flex; flex-direction: column; gap: 1px; padding-top: 2px; color: var(--techcv-subheading); font-size: var(--techcv-date-size); line-height: 1.4; text-transform: uppercase; letter-spacing: .2px; overflow-wrap: anywhere; }
        .techcv-date-dash { opacity: .65; }
        .techcv-entry-content { position: relative; min-width: 0; padding-left: 14px; border-left: 1px solid var(--techcv-divider); }
        .techcv-entry-content::before { content: ""; position: absolute; left: -4px; top: 5px; width: 7px; height: 7px; border-radius: 50%; background: var(--techcv-primary); }
        .techcv-paper[data-show-timeline="false"] .techcv-entry-content { border-left: 0; padding-left: 0; }
        .techcv-paper[data-show-timeline="false"] .techcv-entry-content::before,
        .techcv-paper[data-show-timeline-dots="false"] .techcv-entry-content::before { display: none; }
        .techcv-paper[data-show-timeline="false"] .techcv-timeline-entry { grid-template-columns: 72px minmax(0, 1fr); }
        .techcv-entry-content h3, .techcv-simple-entry h3, .techcv-reference h3 { margin: 0; color: var(--techcv-text); font-size: var(--techcv-heading-size); font-weight: 700; line-height: 1.35; overflow-wrap: anywhere; }
        .techcv-entry-content strong, .techcv-simple-entry strong { display: block; margin-top: 3px; color: var(--techcv-subheading); font-size: var(--techcv-subheading-size); line-height: 1.4; font-weight: 650; overflow-wrap: anywhere; }
        .techcv-location { margin-top: 3px; color: var(--techcv-subheading); font-size: var(--techcv-location-size); overflow-wrap: anywhere; }
        .techcv-entry-content p, .techcv-simple-entry p { margin: 6px 0 0; color: var(--techcv-text); font-size: var(--techcv-text-size); line-height: 1.55; overflow-wrap: anywhere; }
        .techcv-simple-list { display: flex; flex-direction: column; }
        .techcv-simple-entry { display: grid; grid-template-columns: minmax(0, 1fr) auto; gap: 16px; padding-bottom: 13px; margin-bottom: 13px; border-bottom: 1px solid var(--techcv-divider); min-width: 0; page-break-inside: avoid; }
        .techcv-simple-entry:last-child { margin-bottom: 0; }
        .techcv-paper[data-show-item-dividers="false"] .techcv-simple-entry { border-bottom: 0; padding-bottom: 0; }
        .techcv-simple-date { color: var(--techcv-subheading); font-size: var(--techcv-date-size); white-space: nowrap; }
        .techcv-link { display: block; margin-top: 5px; color: var(--techcv-link); font-size: var(--techcv-link-size); line-height: 1.4; text-decoration: none; overflow-wrap: anywhere; }
        .techcv-link:hover { text-decoration: underline; }
        .techcv-skills { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 14px 22px; }
        .techcv-skill { min-width: 0; }
        .techcv-skill-top { display: flex; justify-content: space-between; align-items: center; gap: 8px; margin-bottom: 6px; color: var(--techcv-text); font-size: var(--techcv-skill-size); font-weight: 600; }
        .techcv-skill-top span { min-width: 0; overflow-wrap: anywhere; }
        .techcv-skill-top strong { color: var(--techcv-subheading); font-size: var(--techcv-skill-percent-size); font-weight: 500; }
        .techcv-skill-bar { width: 100%; height: 5px; background: var(--techcv-divider); overflow: hidden; border-radius: 20px; }
        .techcv-skill-bar span { display: block; height: 100%; background: var(--techcv-primary); border-radius: inherit; }
        .techcv-skill-dots { display: flex; gap: 5px; }
        .techcv-skill-dots span { width: 7px; height: 7px; border-radius: 50%; background: var(--techcv-divider); }
        .techcv-skill-dots span.active { background: var(--techcv-primary); }
        .techcv-side-section { margin: 0 0 26px; }
        .techcv-side-section:last-child { margin-bottom: 0; }
        .techcv-language-list { display: flex; flex-direction: column; gap: 10px; }
        .techcv-language { display: flex; justify-content: space-between; align-items: flex-start; gap: 8px; padding-bottom: 8px; border-bottom: 1px solid color-mix(in srgb, var(--techcv-sidebar-text) 16%, transparent); color: var(--techcv-sidebar-text); font-size: var(--techcv-language-size); }
        .techcv-language:last-child { border-bottom: 0; padding-bottom: 0; }
        .techcv-language strong { font-size: calc(var(--techcv-language-size) - 1px); font-weight: 600; opacity: .75; text-align: right; }
        .techcv-interest-list { display: flex; flex-wrap: wrap; gap: 7px; }
        .techcv-interest { max-width: 100%; padding: 5px 8px; border: 1px solid color-mix(in srgb, var(--techcv-primary) 35%, transparent); border-radius: 999px; color: var(--techcv-sidebar-text); font-size: var(--techcv-interest-size); overflow-wrap: anywhere; }
        .techcv-side-copy { margin: 0; font-size: var(--techcv-profile-size); line-height: 1.5; overflow-wrap: anywhere; }
        .techcv-references { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 16px; }
        .techcv-reference { min-width: 0; padding-left: 11px; border-left: 2px solid var(--techcv-primary); page-break-inside: avoid; }
        .techcv-reference strong { display: block; margin-top: 3px; color: var(--techcv-primary); font-size: var(--techcv-subheading-size); overflow-wrap: anywhere; }
        .techcv-reference p { margin: 3px 0 0; color: var(--techcv-text); font-size: var(--techcv-text-size); overflow-wrap: anywhere; }
        @page { size: A4; margin: 0; }
        @media print {
          .techcv-paper { width: 794px; min-height: 1123px; margin: 0; box-shadow: none; }
          .techcv-header, .techcv-sidebar { -webkit-print-color-adjust: exact; print-color-adjust: exact; }
          .techcv-photo-frame { overflow: hidden; }
        }
        @media (max-width: 850px) { .techcv-paper { width: 100%; min-height: auto; } }
        @media (max-width: 650px) {
          .techcv-header { padding: 28px 22px 24px; }
          .techcv-header-inner { grid-template-columns: 1fr; gap: 18px; }
          .techcv-photo-frame-wrap { justify-content: flex-start; }
          .techcv-body { grid-template-columns: 1fr; }
          .techcv-main { padding: 28px 22px; }
          .techcv-sidebar { padding: 27px 22px; }
          .techcv-sidebar-accent { width: 100%; height: 3px; }
          .techcv-contact-grid { grid-template-columns: 1fr; }
          .techcv-timeline-entry { grid-template-columns: 1fr; gap: 5px; }
          .techcv-date { flex-direction: row; flex-wrap: wrap; gap: 4px; }
          .techcv-skills, .techcv-references { grid-template-columns: 1fr; }
          .techcv-simple-entry { grid-template-columns: 1fr; gap: 5px; }
          .techcv-simple-date { white-space: normal; }
        }

        /* Tech visual identity overrides */

        .techcv-header { background: var(--techcv-header); color: #E7F8F8; border-bottom: 4px solid var(--techcv-primary); }
        .techcv-header .techcv-heading h1, .techcv-header .techcv-job-title, .techcv-header .techcv-eyebrow, .techcv-header .techcv-contact-item { color: #E7F8F8; }
        .techcv-header .techcv-header-rule { background: rgba(231,248,248,.35); }
        .techcv-header .techcv-contact-icon { color: #E7F8F8; }
        .techcv-eyebrow { letter-spacing: 2px; }
        .techcv-section-title { font-family: Consolas, monospace; letter-spacing: .4px; }
        .techcv-section-title::before { content: "// "; color: var(--techcv-primary); }
        .techcv-skill-bar { height: 6px; border-radius: 2px; }
        .techcv-interest { border-radius: 4px; }
        .techcv-sidebar { border-right: 2px solid var(--techcv-primary); }
        
            `}</style>
    </div>
  );
}
