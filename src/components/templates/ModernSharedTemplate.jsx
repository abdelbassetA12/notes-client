

import { useEffect } from "react";
import { useResume } from "../context/ResumeContext";

const TEMPLATE_DEFAULT_DESIGN = {
    sidebarBackground: '#FCE7EC',
    mainBackground: '#FFF9F7',
    headerBackground: '#FFF0F3',
    primaryColor: '#D94862',
    nameColor: '#7A263A',
    headingColor: '#8F3047',
    subheadingColor: '#A13E54',
    textColor: '#704E56',
    linkColor: '#D94862',
    dividerColor: '#F0C9D2',
    sidebarTextColor: '#7A263A',
    fontFamily: 'Arial',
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
    pageSize: 'A4',
    layout: 'single',
    showDividers: true,
    uppercaseTitles: true,
    sectionTitleAlign: 'left',
    sectionTitleStyle: 'accent',
    sectionTitleWeight: 700,
    sectionTitleLetterSpacing: 1.8,
    sectionDividerWidth: 40,
    sectionDividerThickness: 2,
    sectionSpacing: 29,
    sectionTitleSpacing: 19,
    entrySpacing: 20,
    showTimeline: true,
    showTimelineDots: true,
    showItemDividers: true,
    headerAlign: 'left',
    skillStyle: 'bars',
    showPhoto: true,
    photoStyle: 'circle',
    photoSize: 145,
    photoBorderWidth: 3,
    photoBorderStyle: 'solid',
    photoBorderColor: '#ffffff',
    photoObjectFit: 'cover',
    photoScale: 100,
    photoRotation: 0,
    photoOpacity: 100,
    photoShadow: 'none',
    photoMargin: 25,
    showIcons: true,
    photoPositionX: 0,
    photoPositionY: 0,
};

export default function ModernSharedTemplate({ resume }) {

    const { design: savedDesign, registerTemplateDefaults } = useResume();

    // Register this template's own defaults so shared controls can read them automatically.
    useEffect(() => {
        registerTemplateDefaults("modern", TEMPLATE_DEFAULT_DESIGN);
    }, [registerTemplateDefaults]);

    const design = { ...TEMPLATE_DEFAULT_DESIGN, ...(savedDesign || {}) };

    /* =========================================================
       SAFE HELPERS
    ========================================================= */

    const safe = (value) => value ?? "";

    // Keep this template in its light rose palette even if old saved design
    // settings contain black or very dark colors. Other template controls remain intact.
    const lightPaletteColor = (value, fallback) => {
        if (typeof value !== "string") return fallback;
        const hex = value.trim().match(/^#([0-9a-f]{3}|[0-9a-f]{6})$/i);
        if (!hex) return value;
        let h = hex[1];
        if (h.length === 3) h = h.split("").map((c) => c + c).join("");
        const rgb = [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16));
        const luminance = (0.2126 * rgb[0] + 0.7152 * rgb[1] + 0.0722 * rgb[2]) / 255;
        return luminance < 0.38 ? fallback : value;
    };

    const hasValue = (value) =>
        value !== undefined &&
        value !== null &&
        String(value).trim() !== "";

    const hasArray = (value) =>
        Array.isArray(value) &&
        value.length > 0;

    const personal =
        resume?.personal || {};

    /* =========================================================
       COLORS
    ========================================================= */

    const sidebarBackground =
        lightPaletteColor(design?.sidebarBackground, "#FCE7EC");

    const mainBackground =
        lightPaletteColor(design?.mainBackground || design?.backgroundColor, "#FFF9F7");

    const headerBackground =
        lightPaletteColor(design?.headerBackground, "#FFF0F3");

    const primaryColor =
        lightPaletteColor(design?.primaryColor, "#D94862");

    const nameColor =
        lightPaletteColor(design?.nameColor, "#7A263A");

    const headingColor =
        lightPaletteColor(design?.headingColor, "#8F3047");

    const subheadingColor =
        lightPaletteColor(design?.subheadingColor, "#A13E54");

    const textColor =
        lightPaletteColor(design?.textColor, "#704E56");

    const linkColor =
        lightPaletteColor(design?.linkColor, primaryColor);

    const dividerColor =
        lightPaletteColor(design?.dividerColor, "#F0C9D2");

    // A rose-burgundy foreground stays readable on the light rose sidebar.
    const sidebarText = "#7A263A";

    /* =========================================================
       TYPOGRAPHY
    ========================================================= */

    const font =
        design?.fontFamily ||
        "Arial";

    const baseFontSize =
        Number(design?.baseFontSize) || 10;

    const nameFontSize =
        Number(design?.nameFontSize) || 32;

    const jobTitleFontSize =
        Number(design?.jobTitleFontSize) || 10;

    const sectionTitleFontSize =
        Number(design?.sectionTitleFontSize) || 12;

    const headingFontSize =
        Number(design?.headingFontSize) || 11.5;

    const subheadingFontSize =
        Number(design?.subheadingFontSize) || 9.5;

    const textFontSize =
        Number(design?.textFontSize) || 9.3;

    const dateFontSize =
        Number(design?.dateFontSize) || 8.5;

    const locationFontSize =
        Number(design?.locationFontSize) || 8.5;

    const linkFontSize =
        Number(design?.linkFontSize) || 8.5;

    const profileFontSize =
        Number(design?.profileFontSize) || 10.5;

    const contactFontSize =
        Number(design?.contactFontSize) || 10;

    const languageFontSize =
        Number(design?.languageFontSize) || 10.5;

    const interestFontSize =
        Number(design?.interestFontSize) || 10.5;

    const skillFontSize =
        Number(design?.skillFontSize) || 9.5;

    const skillPercentageFontSize =
        Number(design?.skillPercentageFontSize) || 8;


        /* =========================================================
   PHOTO SETTINGS
========================================================= */

const showPhoto =
    design?.showPhoto !== false;

const photoStyle =
    design?.photoStyle || "circle";

const photoSize =
    Number(design?.photoSize) || 145;

const photoBorderWidth =
    Number(design?.photoBorderWidth) || 0;

const photoBorderStyle =
    design?.photoBorderStyle || "solid";

const photoBorderColor =
    lightPaletteColor(design?.photoBorderColor, "#FFFFFF");

 const photoPositionX = Number(
  design?.photoPositionX ?? 0
);

const photoPositionY = Number(
  design?.photoPositionY ?? 0
);

const photoScale =
    Number(design?.photoScale) || 100;

const photoRotation =
    Number(design?.photoRotation) || 0;

const photoOpacity =
    Number(design?.photoOpacity) || 100;

const photoShadow =
    design?.photoShadow || "none";

const photoMargin =
    Number(design?.photoMargin) || 25;

    /* =========================================================
       SECTION TITLE
    ========================================================= */
    const sectionTitle = (
    textValue,
    dark = false
) => (

    <h2
        className={`
            qvmt-section-title
            ${dark ? "qvmt-section-title--dark" : ""}
            ${
                design?.sectionTitleStyle === "minimal"
                    ? "qvmt-section-title--minimal"
                    : ""
            }
            ${
                design?.sectionTitleStyle === "plain"
                    ? "qvmt-section-title--plain"
                    : ""
            }
        `}
        style={{
            textAlign:
                design?.sectionTitleAlign || "left",

            textTransform:
                design?.uppercaseTitles
                    ? "uppercase"
                    : "none",

            fontWeight:
                design?.sectionTitleWeight ?? 700,

            letterSpacing:
                `${design?.sectionTitleLetterSpacing ?? 1.8}px`
        }}
    >
        <span>
            {textValue}
        </span>
    </h2>
);
    /*
    const sectionTitle = (
        textValue,
        dark = false
    ) => (

        <h2
            className={`qvmt-section-title ${
                dark
                    ? "qvmt-section-title--dark"
                    : ""
            }`}
            style={{
                textAlign:
                    design?.sectionTitleAlign ||
                    "left",

                textTransform:
                    design?.uppercaseTitles
                        ? "uppercase"
                        : "none"
            }}
        >
            <span>
                {textValue}
            </span>
        </h2>
    );*/

    /* =========================================================
       CONTACT
    ========================================================= */

    const contactItem = (
        icon,
        value
    ) => {

        if (!hasValue(value)) {
            return null;
        }

        return (

            <div className="qvmt-contact-item">

                {design?.showIcons && (

                    <span className="qvmt-contact-icon">
                        {icon}
                    </span>

                )}

                <span className="qvmt-contact-value">
                    {value}
                </span>

            </div>
        );
    };

    /* =========================================================
       DATE
    ========================================================= */

    const renderDate = (
        start,
        end,
        present = false
    ) => {

        return (

            <div
                className={`qvmt-date ${
                    !hasValue(start) &&
                    !hasValue(end)
                        ? "qvmt-date--empty"
                        : ""
                }`}
            >

                {hasValue(start) && (

                    <span>
                        {start}
                    </span>

                )}

                {hasValue(start) &&
                    hasValue(end) && (

                    <span className="qvmt-date-dash">
                        —
                    </span>

                )}

                {hasValue(end) ? (

                    <span>
                        {end}
                    </span>

                ) : (

                    present && (
                        <span>
                            Present
                        </span>
                    )

                )}

            </div>
        );
    };

    /* =========================================================
       SKILL LEVEL
    ========================================================= */

    const skillLevel = (level) => {

        const number =
            Number(level);

        if (Number.isNaN(number)) {
            return 0;
        }

        return Math.min(
            100,
            Math.max(0, number)
        );
    };

    /* =========================================================
       RETURN
    ========================================================= */

    return (

        <div
            className="qvmt-paper"
            data-show-dividers={
        design?.showDividers ? "true" : "false"
    }
    data-show-timeline={
    design?.showTimeline ? "true" : "false"
}

data-show-timeline-dots={
    design?.showTimelineDots ? "true" : "false"
}

data-show-item-dividers={
    design?.showItemDividers ? "true" : "false"
}

            style={{

                "--qvmt-sidebar-background":
                    sidebarBackground,

                "--qvmt-background":
                    mainBackground,

                "--qvmt-header-background":
                    headerBackground,

                "--qvmt-primary":
                    primaryColor,

                "--qvmt-name":
                    nameColor,

                "--qvmt-heading":
                    headingColor,

                "--qvmt-subheading":
                    subheadingColor,

                "--qvmt-text":
                    textColor,

                "--qvmt-link":
                    linkColor,

                "--qvmt-divider":
                    dividerColor,

                "--qvmt-font":
                    font,

                "--qvmt-base-size":
                    `${baseFontSize}px`,

                "--qvmt-name-size":
                    `${nameFontSize}px`,

                "--qvmt-job-size":
                    `${jobTitleFontSize}px`,

                "--qvmt-section-size":
                    `${sectionTitleFontSize}px`,

                "--qvmt-heading-size":
                    `${headingFontSize}px`,

                "--qvmt-subheading-size":
                    `${subheadingFontSize}px`,

                "--qvmt-text-size":
                    `${textFontSize}px`,

                "--qvmt-date-size":
                    `${dateFontSize}px`,

                "--qvmt-location-size":
                    `${locationFontSize}px`,

                "--qvmt-link-size":
                    `${linkFontSize}px`,

                "--qvmt-profile-size":
                    `${profileFontSize}px`,

                "--qvmt-contact-size":
                    `${contactFontSize}px`,

                "--qvmt-language-size":
                    `${languageFontSize}px`,

                "--qvmt-interest-size":
                    `${interestFontSize}px`,

                "--qvmt-skill-size":
                    `${skillFontSize}px`,

                "--qvmt-skill-percent-size":
                    `${skillPercentageFontSize}px`,

                "--qvmt-secondary":
                    textColor,

                "--qvmt-border":
                    dividerColor,

                "--qvmt-surface":
                    mainBackground,

                "--qvmt-sidebar-text":
                    sidebarText,

                "--qvmt-section-spacing":
    `${design?.sectionSpacing ?? 29}px`,

"--qvmt-section-title-spacing":
    `${design?.sectionTitleSpacing ?? 19}px`,

"--qvmt-entry-spacing":
    `${design?.entrySpacing ?? 20}px`,

"--qvmt-divider-width":
    `${design?.sectionDividerWidth ?? 40}px`,

"--qvmt-divider-thickness":
    `${design?.sectionDividerThickness ?? 2}px`
            }}
        >

            {/* =================================================
                SIDEBAR
            ================================================= */}

            <aside className="qvmt-sidebar">

                {/* PHOTO */}
               {/*
               <div className="qvmt-photo-wrap">
                     <img
                            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTy0kRPah-wj6NkcDY28AaLSbo9_skjIS9uOPjiqUzx9w&s=10"    
                            alt=""
                            className={`qvmt-photo ${
                                design?.photoStyle ||
                                "circle"
                            }`}

                             
                        />

                   

                </div>
                */}
                    {showPhoto && (
  <div className="qvmt-photo-wrap">
    <div
      className={`qvmt-photo-frame qvmt-photo-shape-${photoStyle}`}
      style={{
        width: `${photoSize}px`,
        height: `${photoSize}px`,
        borderWidth: `${photoBorderWidth}px`,
        borderStyle: photoBorderStyle,
        borderColor: photoBorderColor,
        boxShadow:
          photoShadow === "none"
            ? "none"
            : photoShadow,
        margin: `${photoMargin}px auto`,
      }}
    >
      <img
  src={
    personal.photo ||
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTy0kRPah-wj6NkcDY28AaLSbo9_skjIS9uOPjiqUzx9w&s=10"
  }
  alt="Profile"
  className="qvmt-photo"
  style={{
    width: "auto",
    height: "auto",
    maxWidth: "none",
    maxHeight: "none",

    position: "absolute",

    left: `calc(50% + ${photoPositionX}%)`,
    top: `calc(50% + ${photoPositionY}%)`,

    transform: `
      translate(-50%, -50%)
      scale(${photoScale / 100})
      rotate(${photoRotation}deg)
    `,

    opacity: photoOpacity / 100,
  }}
/>
    </div>
  </div>
)}
       


        


                
            

                <div className="qvmt-sidebar-body">

                    {/* PROFILE */}

                    {hasValue(
                        resume?.profile
                    ) && (

                        <section
                            className="qvmt-side-section"
                        >

                            {sectionTitle(
                                "Profile",
                                true
                            )}

                            <p className="qvmt-profile">
                                {resume.profile}
                            </p>

                        </section>

                    )}


                    {/* CONTACT */}

                    <section
                        className="qvmt-side-section"
                    >

                        {sectionTitle(
                            "Contact",
                            true
                        )}

                        <div className="qvmt-contact">

                            {contactItem(
                                "✉",
                                personal.email
                            )}

                            {contactItem(
                                "☎",
                                personal.phone
                            )}

                            {contactItem(
                                "⌖",
                                personal.city
                            )}

                            {contactItem(
                                "↗",
                                personal.website
                            )}

                        </div>

                    </section>


                    {/* LANGUAGES */}

                    {hasArray(
                        resume?.languages
                    ) && (

                        <section
                            className="qvmt-side-section"
                        >

                            {sectionTitle(
                                "Languages",
                                true
                            )}

                            <div className="qvmt-languages">

                                {resume.languages.map(
                                    language => (

                                        <div
                                            className="qvmt-language"
                                            key={
                                                language.id ||
                                                language.name
                                            }
                                        >

                                            <span>
                                                {
                                                    language.name
                                                }
                                            </span>

                                            <strong>
                                                {
                                                    language.level
                                                }
                                            </strong>

                                        </div>
                                    )
                                )}

                            </div>

                        </section>

                    )}


                    {/* INTERESTS */}

                    {hasArray(
                        resume?.interests
                    ) && (

                        <section
                            className="qvmt-side-section"
                        >

                            {sectionTitle(
                                "Interests",
                                true
                            )}

                            <div className="qvmt-interests">

                                {resume.interests
                                    .map(
                                        item =>
                                            item?.name
                                    )
                                    .filter(Boolean)
                                    .map(
                                        (
                                            interest,
                                            index
                                        ) => (

                                            <div
                                                className="qvmt-interest"
                                                key={
                                                    `${interest}-${index}`
                                                }
                                            >

                                                <span className="qvmt-interest-dot" />

                                                <span>
                                                    {interest}
                                                </span>

                                            </div>
                                        )
                                    )}

                            </div>

                        </section>
                    )}

                </div>

            </aside>


            {/* =================================================
                MAIN
            ================================================= */}

            <main className="qvmt-main">

                {/* HEADER */}

                <header
                    className="qvmt-header"
                    style={{
                        textAlign:
                            design?.headerAlign ||
                            "left"
                    }}
                >

                    <div className="qvmt-name">

                        <h1>

                            {safe(
                                personal.firstName
                            ) || "First Name"}

                            {" "}

                            <span>

                                {safe(
                                    personal.lastName
                                ) || "Last Name"}

                            </span>

                        </h1>

                        {hasValue(
                            personal.jobTitle
                        ) && (

                            <div className="qvmt-job-title">
                                {
                                    personal.jobTitle
                                }
                            </div>

                        )}

                    </div>

                </header>


                {/* =================================================
                    EDUCATION
                ================================================= */}

                {hasArray(
                    resume?.education
                ) && (

                    <section className="qvmt-section">

                        {sectionTitle(
                            "Education"
                        )}

                        <div className="qvmt-timeline">

                            {resume.education.map(
                                education => (

                                    <article
                                        className="qvmt-entry"
                                        key={
                                            education.id
                                        }
                                    >

                                        {renderDate(
                                            education.startDate,
                                            education.endDate,
                                            false
                                        )}

                                        <div className="qvmt-entry-content">

                                            {hasValue(
                                                education.degree
                                            ) && (

                                                <h3>
                                                    {
                                                        education.degree
                                                    }
                                                </h3>

                                            )}

                                            {hasValue(
                                                education.school
                                            ) && (

                                                <strong>
                                                    {
                                                        education.school
                                                    }
                                                </strong>

                                            )}

                                            {hasValue(
                                                education.city
                                            ) && (

                                                <div className="qvmt-location">
                                                    {
                                                        education.city
                                                    }
                                                </div>

                                            )}

                                            {hasValue(
                                                education.description
                                            ) && (

                                                <p>
                                                    {
                                                        education.description
                                                    }
                                                </p>

                                            )}

                                        </div>

                                    </article>
                                )
                            )}

                        </div>

                    </section>
                )}


                {/* =================================================
                    EXPERIENCE
                ================================================= */}

                {hasArray(
                    resume?.experience
                ) && (

                    <section className="qvmt-section">

                        {sectionTitle(
                            "Experience"
                        )}

                        <div className="qvmt-timeline">

                            {resume.experience.map(
                                exp => (

                                    <article
                                        className="qvmt-entry"
                                        key={exp.id}
                                    >

                                        {renderDate(
                                            exp.startDate,
                                            exp.endDate,
                                            true
                                        )}

                                        <div className="qvmt-entry-content">

                                            {hasValue(
                                                exp.position
                                            ) && (

                                                <h3>
                                                    {
                                                        exp.position
                                                    }
                                                </h3>

                                            )}

                                            {hasValue(
                                                exp.company
                                            ) && (

                                                <strong>
                                                    {
                                                        exp.company
                                                    }
                                                </strong>

                                            )}

                                            {hasValue(
                                                exp.city
                                            ) && (

                                                <div className="qvmt-location">
                                                    {
                                                        exp.city
                                                    }
                                                </div>

                                            )}

                                            {hasValue(
                                                exp.description
                                            ) && (

                                                <p>
                                                    {
                                                        exp.description
                                                    }
                                                </p>

                                            )}

                                        </div>

                                    </article>
                                )
                            )}

                        </div>

                    </section>
                )}


                {/* =================================================
                    SKILLS
                ================================================= */}

                {hasArray(
                    resume?.skills
                ) && (

                    <section className="qvmt-section">

                        {sectionTitle(
                            "Skills"
                        )}

                        <div className="qvmt-skills">

                            {resume.skills.map(
                                skill => {

                                    const level =
                                        skillLevel(
                                            skill.level
                                        );

                                    return (

                                        <div
                                            className="qvmt-skill"
                                            key={
                                                skill.id ||
                                                skill.name
                                            }
                                        >

                                            <div className="qvmt-skill-top">

                                                <span>
                                                    {
                                                        skill.name
                                                    }
                                                </span>

                                                {design?.skillStyle ===
                                                    "text" && (

                                                    <strong>
                                                        {level}%
                                                    </strong>

                                                )}

                                            </div>

                                            {design?.skillStyle ===
                                                "dots" ? (

                                                <div className="qvmt-skill-dots">

                                                    {[
                                                        20,
                                                        40,
                                                        60,
                                                        80,
                                                        100
                                                    ].map(
                                                        value => (

                                                            <span
                                                                key={
                                                                    value
                                                                }
                                                                className={
                                                                    level >= value
                                                                        ? "qvmt-skill-dot-active"
                                                                        : ""
                                                                }
                                                            />

                                                        )
                                                    )}

                                                </div>

                                            ) : (

                                                <div className="qvmt-skill-bar">

                                                    <span
                                                        style={{
                                                            width:
                                                                `${level}%`
                                                        }}
                                                    />

                                                </div>

                                            )}

                                        </div>
                                    );
                                }
                            )}

                        </div>

                    </section>
                )}


                {/* =================================================
                    PROJECTS
                ================================================= */}

                {hasArray(
                    resume?.projects
                ) && (

                    <section className="qvmt-section">

                        {sectionTitle(
                            "Projects"
                        )}

                        {resume.projects.map(
                            project => (

                                <article
                                    className="qvmt-simple-entry"
                                    key={project.id}
                                >

                                    <div>

                                        {hasValue(
                                            project.name
                                        ) && (

                                            <h3>
                                                {
                                                    project.name
                                                }
                                            </h3>

                                        )}

                                        {hasValue(
                                            project.role
                                        ) && (

                                            <strong>
                                                {
                                                    project.role
                                                }
                                            </strong>

                                        )}

                                        {hasValue(
                                            project.description
                                        ) && (

                                            <p>
                                                {
                                                    project.description
                                                }
                                            </p>

                                        )}

                                        {hasValue(
                                            project.link
                                        ) && (

                                            <a
                                                href={
                                                    project.link
                                                }
                                                target="_blank"
                                                rel="noreferrer"
                                                className="qvmt-link"
                                            >
                                                {
                                                    project.link
                                                }
                                            </a>

                                        )}

                                    </div>

                                    {renderDate(
                                        project.startDate,
                                        project.endDate,
                                        false
                                    )}

                                </article>
                            )
                        )}

                    </section>
                )}


                {/* =================================================
                    CERTIFICATES
                ================================================= */}

                {hasArray(
                    resume?.certificates
                ) && (

                    <section className="qvmt-section">

                        {sectionTitle(
                            "Certificates"
                        )}

                        {resume.certificates.map(
                            item => (

                                <article
                                    className="qvmt-simple-entry"
                                    key={item.id}
                                >

                                    <div>

                                        <h3>
                                            {
                                                item.name
                                            }
                                        </h3>

                                        {hasValue(
                                            item.issuer
                                        ) && (

                                            <strong>
                                                {
                                                    item.issuer
                                                }
                                            </strong>

                                        )}

                                        {hasValue(
                                            item.link
                                        ) && (

                                            <a
                                                href={
                                                    item.link
                                                }
                                                target="_blank"
                                                rel="noreferrer"
                                                className="qvmt-link"
                                            >
                                                {
                                                    item.link
                                                }
                                            </a>

                                        )}

                                    </div>

                                    {hasValue(
                                        item.date
                                    ) && (

                                        <span className="qvmt-simple-date">
                                            {
                                                item.date
                                            }
                                        </span>

                                    )}

                                </article>
                            )
                        )}

                    </section>
                )}


                {/* =================================================
                    COURSES
                ================================================= */}

                {hasArray(
                    resume?.courses
                ) && (

                    <section className="qvmt-section">

                        {sectionTitle(
                            "Courses"
                        )}

                        {resume.courses.map(
                            item => (

                                <article
                                    className="qvmt-simple-entry"
                                    key={item.id}
                                >

                                    <div>

                                        <h3>
                                            {
                                                item.name
                                            }
                                        </h3>

                                        {hasValue(
                                            item.provider
                                        ) && (

                                            <strong>
                                                {
                                                    item.provider
                                                }
                                            </strong>

                                        )}

                                        {hasValue(
                                            item.link
                                        ) && (

                                            <a
                                                href={
                                                    item.link
                                                }
                                                target="_blank"
                                                rel="noreferrer"
                                                className="qvmt-link"
                                            >
                                                {
                                                    item.link
                                                }
                                            </a>

                                        )}

                                    </div>

                                    {hasValue(
                                        item.date
                                    ) && (

                                        <span className="qvmt-simple-date">
                                            {
                                                item.date
                                            }
                                        </span>

                                    )}

                                </article>
                            )
                        )}

                    </section>
                )}


                {/* =================================================
                    VOLUNTEER
                ================================================= */}

                {hasArray(
                    resume?.volunteer
                ) && (

                    <section className="qvmt-section">

                        {sectionTitle(
                            "Volunteer Experience"
                        )}

                        <div className="qvmt-timeline">

                            {resume.volunteer.map(
                                item => (

                                    <article
                                        className="qvmt-entry"
                                        key={item.id}
                                    >

                                        {renderDate(
                                            item.startDate,
                                            item.endDate,
                                            true
                                        )}

                                        <div className="qvmt-entry-content">

                                            <h3>
                                                {
                                                    item.role
                                                }
                                            </h3>

                                            {hasValue(
                                                item.organization
                                            ) && (

                                                <strong>
                                                    {
                                                        item.organization
                                                    }
                                                </strong>

                                            )}

                                            {hasValue(
                                                item.city
                                            ) && (

                                                <div className="qvmt-location">
                                                    {
                                                        item.city
                                                    }
                                                </div>

                                            )}

                                            {hasValue(
                                                item.description
                                            ) && (

                                                <p>
                                                    {
                                                        item.description
                                                    }
                                                </p>

                                            )}

                                        </div>

                                    </article>
                                )
                            )}

                        </div>

                    </section>
                )}


                {/* =================================================
                    AWARDS
                ================================================= */}

                {hasArray(
                    resume?.awards
                ) && (

                    <section className="qvmt-section">

                        {sectionTitle(
                            "Awards"
                        )}

                        {resume.awards.map(
                            item => (

                                <article
                                    className="qvmt-simple-entry"
                                    key={item.id}
                                >

                                    <div>

                                        <h3>
                                            {
                                                item.title
                                            }
                                        </h3>

                                        {hasValue(
                                            item.issuer
                                        ) && (

                                            <strong>
                                                {
                                                    item.issuer
                                                }
                                            </strong>

                                        )}

                                        {hasValue(
                                            item.description
                                        ) && (

                                            <p>
                                                {
                                                    item.description
                                                }
                                            </p>

                                        )}

                                    </div>

                                    {hasValue(
                                        item.date
                                    ) && (

                                        <span className="qvmt-simple-date">
                                            {
                                                item.date
                                            }
                                        </span>

                                    )}

                                </article>
                            )
                        )}

                    </section>
                )}


                {/* =================================================
                    PUBLICATIONS
                ================================================= */}

                {hasArray(
                    resume?.publications
                ) && (

                    <section className="qvmt-section">

                        {sectionTitle(
                            "Publications"
                        )}

                        {resume.publications.map(
                            item => (

                                <article
                                    className="qvmt-simple-entry"
                                    key={item.id}
                                >

                                    <div>

                                        <h3>
                                            {
                                                item.title
                                            }
                                        </h3>

                                        {hasValue(
                                            item.publisher
                                        ) && (

                                            <strong>
                                                {
                                                    item.publisher
                                                }
                                            </strong>

                                        )}

                                        {hasValue(
                                            item.description
                                        ) && (

                                            <p>
                                                {
                                                    item.description
                                                }
                                            </p>

                                        )}

                                        {hasValue(
                                            item.link
                                        ) && (

                                            <a
                                                href={
                                                    item.link
                                                }
                                                target="_blank"
                                                rel="noreferrer"
                                                className="qvmt-link"
                                            >
                                                {
                                                    item.link
                                                }
                                            </a>

                                        )}

                                    </div>

                                    {hasValue(
                                        item.date
                                    ) && (

                                        <span className="qvmt-simple-date">
                                            {
                                                item.date
                                            }
                                        </span>

                                    )}

                                </article>
                            )
                        )}

                    </section>
                )}


                {/* =================================================
                    ORGANIZATIONS
                ================================================= */}

                {hasArray(
                    resume?.organizations
                ) && (

                    <section className="qvmt-section">

                        {sectionTitle(
                            "Organizations"
                        )}

                        <div className="qvmt-timeline">

                            {resume.organizations.map(
                                item => (

                                    <article
                                        className="qvmt-entry"
                                        key={item.id}
                                    >

                                        {renderDate(
                                            item.startDate,
                                            item.endDate,
                                            true
                                        )}

                                        <div className="qvmt-entry-content">

                                            <h3>
                                                {
                                                    item.organization
                                                }
                                            </h3>

                                            {hasValue(
                                                item.role
                                            ) && (

                                                <strong>
                                                    {
                                                        item.role
                                                    }
                                                </strong>

                                            )}

                                            {hasValue(
                                                item.description
                                            ) && (

                                                <p>
                                                    {
                                                        item.description
                                                    }
                                                </p>

                                            )}

                                        </div>

                                    </article>
                                )
                            )}

                        </div>

                    </section>
                )}


                {/* =================================================
                    REFERENCES
                ================================================= */}

                {hasArray(
                    resume?.references
                ) && (

                    <section className="qvmt-section">

                        {sectionTitle(
                            "References"
                        )}

                        <div className="qvmt-references">

                            {resume.references.map(
                                item => (

                                    <article
                                        className="qvmt-reference"
                                        key={item.id}
                                    >

                                        <h3>
                                            {
                                                item.name
                                            }
                                        </h3>

                                        {hasValue(
                                            item.position
                                        ) && (

                                            <strong>
                                                {
                                                    item.position
                                                }
                                            </strong>

                                        )}

                                        {hasValue(
                                            item.company
                                        ) && (

                                            <p>
                                                {
                                                    item.company
                                                }
                                            </p>

                                        )}

                                        {hasValue(
                                            item.email
                                        ) && (

                                            <p>
                                                {
                                                    item.email
                                                }
                                            </p>

                                        )}

                                        {hasValue(
                                            item.phone
                                        ) && (

                                            <p>
                                                {
                                                    item.phone
                                                }
                                            </p>

                                        )}

                                    </article>
                                )
                            )}

                        </div>

                    </section>
                )}


                {/* =================================================
                    CUSTOM SECTIONS
                ================================================= */}

                {hasArray(
                    resume?.customSections
                ) &&
                    resume.customSections.map(
                        section => (

                            <section
                                className="qvmt-section"
                                key={section.id}
                            >

                                {sectionTitle(
                                    section.title
                                )}

                                {hasValue(
                                    section.description
                                ) && (

                                    <p className="qvmt-custom-description">
                                        {
                                            section.description
                                        }
                                    </p>

                                )}

                            </section>

                        )
                    )}

            </main>


            {/* =====================================================
                STYLES
            ===================================================== */}

            <style>{`

                /* =================================================
                   PAPER
                ================================================= */

                .qvmt-paper {

                    width: 794px;
                    min-height: 1123px;

                    margin: 0 auto;

                    display: grid;

                    grid-template-columns:
                        250px minmax(0, 1fr);

                    background:
                        var(--qvmt-background);

                    color:
                        var(--qvmt-text);

                    font-family:
                        var(--qvmt-font);

                    font-size:
                        var(--qvmt-base-size);

                    line-height: 1.48;

                    box-sizing:
                        border-box;

                    overflow:
                        hidden;

                    box-shadow:
                        0 12px 38px
                        rgba(143,48,71,.12);

                    -webkit-print-color-adjust:
                        exact;

                    print-color-adjust:
                        exact;
                }


                /* =================================================
                   SIDEBAR
                ================================================= */

                .qvmt-sidebar {

                    background:
                        var(--qvmt-sidebar-background);

                    color:
                        var(--qvmt-sidebar-text);

                    min-height:
                        1123px;
                }


               





                /* ================================
   PROFILE PHOTO SYSTEM
   ================================ */

.qvmt-photo-wrap {
  width: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
  box-sizing: border-box;
  background: var(--qvmt-sidebar-background);
}


/* =================================
   FIXED PHOTO FRAME
   ================================= */

.qvmt-photo-frame {
  position: relative;

  flex: 0 0 auto;

  display: flex;
  justify-content: center;
  align-items: center;

  box-sizing: border-box;

  /*
    مهم جداً:
    الـ Frame هو الذي يقوم بالقص.
    وليس الصورة.
  */
  overflow: hidden;

  background: var(--qvmt-sidebar-background);

  /*
    منع أي تأثير على بقية الـ sidebar
  */
  isolation: isolate;

  -webkit-print-color-adjust: exact;
  print-color-adjust: exact;
}


/* =================================
   PHOTO ITSELF
   ================================= */

.qvmt-photo-frame .qvmt-photo {
  display: block;

  /*
    لا يوجد object-fit
    لا يوجد object-position
  */

  width: auto;
  height: auto;

  max-width: none;
  max-height: none;

  flex: 0 0 auto;

  box-sizing: border-box;

  /*
    الصورة تبقى بحجمها الطبيعي.
    الـ Frame هو الذي يحدد الجزء الظاهر.
  */
  object-fit: initial;
  object-position: initial;

  transform-origin: center center;

  transition:
    transform 0.2s ease,
    opacity 0.2s ease;

  -webkit-print-color-adjust: exact;
  print-color-adjust: exact;
}


/* =================================
   FRAME SHAPES
   ================================= */

.qvmt-photo-frame.qvmt-photo-shape-circle {
  border-radius: 50%;
}

.qvmt-photo-frame.qvmt-photo-shape-rounded {
  border-radius: 18px;
}

.qvmt-photo-frame.qvmt-photo-shape-soft {
  border-radius: 28px;
}

.qvmt-photo-frame.qvmt-photo-shape-square {
  border-radius: 0;
}

.qvmt-photo-frame.qvmt-photo-shape-pill {
  border-radius: 999px;
}

.qvmt-photo-frame.qvmt-photo-shape-top-rounded {
  border-radius: 28px 28px 0 0;
}

.qvmt-photo-frame.qvmt-photo-shape-bottom-rounded {
  border-radius: 0 0 28px 28px;
}


/* =================================
   PRINT / PDF
   ================================= */

@media print {

  .qvmt-photo-wrap {
    overflow: visible;
  }

  .qvmt-photo-frame {
    overflow: hidden;

    -webkit-print-color-adjust: exact;
    print-color-adjust: exact;
  }

  .qvmt-photo-frame .qvmt-photo {
    max-width: none;
    max-height: none;

    object-fit: initial;
    object-position: initial;

    -webkit-print-color-adjust: exact;
    print-color-adjust: exact;
  }
}

           
        
 
 







   


                .qvmt-sidebar-body {

                    padding:
                        28px 22px 32px;
                }


                .qvmt-side-section {

                    margin:
                        0 0 28px;
                }


                .qvmt-side-section:last-child {

                    margin-bottom:
                        0;
                }


                /* =================================================
                   SECTION TITLES
                ================================================= */

               


                .qvmt-section-title {

    position: relative;

    margin: 0 0 var(--qvmt-section-title-spacing);

    padding: 0 0 9px;

    color: var(--qvmt-heading);

    font-size: var(--qvmt-section-size);

    line-height: 1.2;

    font-weight: 700;

    letter-spacing: 1.8px;

    overflow-wrap: anywhere;
}

.qvmt-section-title::after {

    content: "";

    position: absolute;

    left: 0;

    bottom: 0;

    width: var(--qvmt-divider-width);

    height: var(--qvmt-divider-thickness);

    background: var(--qvmt-primary);

    transition:
        width .2s ease,
        height .2s ease;
}


.qvmt-section-title--plain {
    padding-bottom: 0;
}

.qvmt-section-title--plain::after {
    display: none;
}

.qvmt-section-title--minimal::after {
    width: 100%;
    height: 1px;
    opacity: .45;
}

.qvmt-section-title--minimal {
    padding-bottom: 7px;
}

.qvmt-paper[data-show-dividers="false"]
.qvmt-section-title::after {
    display: none;
}

.qvmt-paper[data-show-dividers="false"]
.qvmt-section-title {
    padding-bottom: 0;
}

.qvmt-paper[data-show-timeline="false"]
.qvmt-entry-content {
    border-left: none;
    padding-left: 0;
}

.qvmt-paper[data-show-timeline="false"]
.qvmt-entry-content::before {
    display: none;
}

.qvmt-paper[data-show-timeline="false"]
.qvmt-entry {
    grid-template-columns: 70px minmax(0, 1fr);
}

.qvmt-paper[data-show-timeline="true"]
.qvmt-entry-content::before {
    display: block;
}

.qvmt-paper[data-show-timeline-dots="false"]
.qvmt-entry-content::before {
    display: none;
}
.qvmt-paper[data-show-item-dividers="false"]
.qvmt-simple-entry {
    border-bottom: none;
    padding-bottom: 0;
}

                .qvmt-section-title--dark {

                    color:
                        var(--qvmt-sidebar-text);

                    font-size:
                        var(--qvmt-section-size);

                    letter-spacing:
                        1.7px;
                }


                .qvmt-section-title--dark::after {

                    background:
                        rgba(255,255,255,.9);

                    width:
                        30px;
                }


                /* =================================================
                   PROFILE
                ================================================= */

                .qvmt-profile {

                    margin:
                        0;
                     color: #704E56;
                   

                    font-size:
                        var(--qvmt-profile-size);

                    line-height:
                        1.6;

                    text-align:
                        left;

                    overflow-wrap:
                        anywhere;
                }


                /* =================================================
                   CONTACT
                ================================================= */

                .qvmt-contact {

                    display:
                        flex;

                    flex-direction:
                        column;

                    gap:
                        12px;
                }


                .qvmt-contact-item {

                    display:
                        grid;

                    grid-template-columns:
                        20px minmax(0,1fr);

                    align-items:
                        start;

                    gap:
                        7px;

                    color: #704E56;

                    font-size:
                        var(--qvmt-contact-size);

                    line-height:
                        1.45;
                }


                .qvmt-contact-icon {

                    width:
                        18px;

                    height:
                        18px;

                    display:
                        flex;

                    align-items:
                        center;

                    justify-content:
                        center;

                    color:
                        #ffffff;
                        

                    font-size:
                        var(--qvmt-contact-size);

                    font-weight:
                        700;
                }


                .qvmt-contact-value {

                    min-width:
                        0;

                    overflow-wrap:
                        anywhere;
                }


                /* =================================================
                   LANGUAGES
                ================================================= */

                .qvmt-languages {

                    display:
                        flex;

                    flex-direction:
                        column;

                    gap:
                        9px;
                }


                .qvmt-language {

                    display:
                        flex;

                    justify-content:
                        space-between;

                    align-items:
                        center;

                    gap:
                        10px;

                    color: #704E56;

                    font-size:
                        var(--qvmt-language-size);

                    border-bottom:
                        1px solid
                        rgba(255,255,255,.14);

                    padding-bottom:
                        7px;
                }


                .qvmt-language:last-child {

                    border-bottom:
                        none;

                    padding-bottom:
                        0;
                }


                .qvmt-language strong {

                    font-size:
                        calc(var(--qvmt-language-size) - 1px);

                    font-weight:
                        600;

                    color: #704E56;

                    text-transform:
                        uppercase;

                    letter-spacing:
                        .5px;
                }


                /* =================================================
                   INTERESTS
                ================================================= */

                .qvmt-interests {

                    display:
                        flex;

                    flex-direction:
                        column;

                    gap:
                        9px;
                }


                .qvmt-interest {

                    display:
                        flex;

                    align-items:
                        flex-start;

                    gap:
                        8px;

                    color: #704E56;

                    font-size:
                        var(--qvmt-interest-size);

                    line-height:
                        1.4;
                }


                .qvmt-interest-dot {

                    width:
                        5px;

                    height:
                        5px;

                    margin-top:
                        6px;

                    flex:
                        0 0 5px;

                    border-radius:
                        50%;

                    background:
                        #ffffff;
                }


                /* =================================================
                   MAIN
                ================================================= */

                .qvmt-main {

                    min-width:
                        0;

                    width:
                        100%;

                    padding:
                        45px 38px 50px;

                    box-sizing:
                        border-box;

                    background:
                        var(--qvmt-background);
                }


                /* =================================================
                   HEADER
                ================================================= */

                .qvmt-header {

                    width:
                        100%;

                    padding:
                        0 0 27px;

                    margin-bottom:
                        3px;

                    border-bottom:
                        1px solid
                        var(--qvmt-divider);

                    background:
                        var(--qvmt-header-background);
                }


                .qvmt-name {

                    min-width:
                        0;

                    width:
                        100%;
                }


                .qvmt-name h1 {

                    margin:
                        0;

                    color:
                        var(--qvmt-name);

                    font-size:
                        var(--qvmt-name-size);

                    line-height:
                        1.08;

                    font-weight:
                        300;

                    letter-spacing:
                        1px;

                    overflow-wrap:
                        anywhere;
                }


                .qvmt-name h1 span {

                    font-weight:
                        700;
                }


                .qvmt-job-title {

                    margin-top:
                        9px;

                    color:
                        var(--qvmt-primary);

                    font-size:
                        var(--qvmt-job-size);

                    line-height:
                        1.35;

                    font-weight:
                        600;

                    text-transform:
                        uppercase;

                    letter-spacing:
                        2px;

                    overflow-wrap:
                        anywhere;
                }


                /* =================================================
                   SECTIONS
                ================================================= */

                .qvmt-section {

                    width:
                        100%;

                    min-width:
                        0;

                    
                        margin-top: var(--qvmt-section-spacing);

                    page-break-inside:
                        avoid;
                }


              

                .qvmt-section >
.qvmt-section-title {

    margin-bottom:
        var(--qvmt-section-title-spacing);
}


                /* =================================================
                   TIMELINE
                ================================================= */

               
                .qvmt-timeline {

    width: 100%;

    min-width: 0;

    display: flex;

    flex-direction: column;

    gap: var(--qvmt-entry-spacing);
}


                .qvmt-entry {

                    display:
                        grid;

                    width:
                        100%;

                    min-width:
                        0;

                    grid-template-columns:
                        70px minmax(0,1fr);

                    gap:
                        17px;

                    page-break-inside:
                        avoid;
                }


                .qvmt-date {

                    padding-top:
                        2px;

                    color:
                        var(--qvmt-secondary);

                    font-size:
                        var(--qvmt-date-size);

                    line-height:
                        1.35;

                    text-transform:
                        uppercase;

                    letter-spacing:
                        .3px;

                    display:
                        flex;

                    flex-direction:
                        column;

                    gap:
                        1px;

                    min-width:
                        0;

                    overflow-wrap:
                        anywhere;
                }


                .qvmt-date--empty {

                    min-height:
                        1px;
                }


                .qvmt-date-dash {

                    color:
                        var(--qvmt-secondary);

                    opacity:
                        .7;
                }


                .qvmt-entry-content {

                    width:
                        100%;

                    min-width:
                        0;

                    position:
                        relative;

                    padding-left:
                        15px;

                    border-left:
                        1px solid
                        var(--qvmt-border);
                }


                .qvmt-entry-content::before {

                    content:
                        "";

                    position:
                        absolute;

                    left:
                        -4px;

                    top:
                        5px;

                    width:
                        7px;

                    height:
                        7px;

                    border-radius:
                        50%;

                    background:
                        var(--qvmt-primary);
                }


                .qvmt-entry-content h3 {

                    margin:
                        0;

                    color:
                        var(--qvmt-text);

                    font-size:
                        var(--qvmt-heading-size);

                    line-height:
                        1.35;

                    font-weight:
                        700;

                    overflow-wrap:
                        anywhere;
                }


                .qvmt-entry-content strong {

                    display:
                        block;

                    margin-top:
                        3px;

                    color:
                        var(--qvmt-subheading);

                    font-size:
                        var(--qvmt-subheading-size);

                    line-height:
                        1.35;

                    font-weight:
                        600;

                    overflow-wrap:
                        anywhere;
                }


                .qvmt-location {

                    margin-top:
                        2px;

                    color:
                        var(--qvmt-secondary);

                    font-size:
                        var(--qvmt-location-size);

                    line-height:
                        1.35;

                    overflow-wrap:
                        anywhere;
                }


                .qvmt-entry-content p,
                .qvmt-simple-entry p,
                .qvmt-custom-description {

                    margin:
                        6px 0 0;

                    color:
                        var(--qvmt-secondary);

                    font-size:
                        var(--qvmt-text-size);

                    line-height:
                        1.55;

                    overflow-wrap:
                        anywhere;
                }


                /* =================================================
                   SKILLS
                ================================================= */

                .qvmt-skills {

                    display:
                        grid;

                    grid-template-columns:
                        repeat(2,minmax(0,1fr));

                    column-gap:
                        25px;

                    row-gap:
                        15px;
                }


                .qvmt-skill {

                    min-width:
                        0;
                }


                .qvmt-skill-top {

                    display:
                        flex;

                    justify-content:
                        space-between;

                    align-items:
                        center;

                    gap:
                        10px;

                    margin-bottom:
                        6px;

                    color:
                        var(--qvmt-text);

                    font-size:
                        var(--qvmt-skill-size);

                    font-weight:
                        600;
                }


                .qvmt-skill-top span {

                    min-width:
                        0;

                    overflow-wrap:
                        anywhere;
                }


                .qvmt-skill-top strong {

                    color:
                        var(--qvmt-secondary);

                    font-size:
                        var(--qvmt-skill-percent-size);

                    font-weight:
                        500;
                }


                .qvmt-skill-bar {

                    width:
                        100%;

                    height:
                        5px;

                    background:
                        var(--qvmt-surface);

                    overflow:
                        hidden;

                    border-radius:
                        20px;
                }


                .qvmt-skill-bar span {

                    display:
                        block;

                    height:
                        100%;

                    background:
                        var(--qvmt-primary);

                    border-radius:
                        inherit;

                    transition:
                        width .25s ease;
                }


                .qvmt-skill-dots {

                    display:
                        flex;

                    gap:
                        5px;
                }


                .qvmt-skill-dots span {

                    width:
                        7px;

                    height:
                        7px;

                    border-radius:
                        50%;

                    background:
                        var(--qvmt-surface);
                }


                .qvmt-skill-dots span.qvmt-skill-dot-active {

                    background:
                        var(--qvmt-primary);
                }


                /* =================================================
                   SIMPLE ENTRIES
                ================================================= */

                

                .qvmt-simple-entry {

    display: grid;

    grid-template-columns:
        minmax(0,1fr) auto;

    gap: 20px;

    padding-bottom: 14px;

    margin-bottom: 14px;

    border-bottom:
        1px solid
        var(--qvmt-border);

    page-break-inside: avoid;
}


                .qvmt-simple-entry:last-child {

                    margin-bottom:
                        0;
                }


                .qvmt-simple-entry h3 {

                    margin:
                        0;

                    color:
                        var(--qvmt-text);

                    font-size:
                        var(--qvmt-heading-size);

                    line-height:
                        1.35;

                    overflow-wrap:
                        anywhere;
                }


                .qvmt-simple-entry strong {

                    display:
                        block;

                    margin-top:
                        3px;

                    color:
                        var(--qvmt-subheading);

                    font-size:
                        var(--qvmt-subheading-size);

                    line-height:
                        1.35;

                    overflow-wrap:
                        anywhere;
                }


                .qvmt-simple-date {

                    color:
                        var(--qvmt-secondary);

                    font-size:
                        var(--qvmt-date-size);

                    white-space:
                        nowrap;
                }


                /* =================================================
                   LINKS
                ================================================= */

                .qvmt-link {

                    display:
                        block;

                    margin-top:
                        5px;

                    color:
                        var(--qvmt-link);

                    font-size:
                        var(--qvmt-link-size);

                    line-height:
                        1.35;

                    text-decoration:
                        none;

                    overflow-wrap:
                        anywhere;
                }


                .qvmt-link:hover {

                    text-decoration:
                        underline;
                }


                /* =================================================
                   REFERENCES
                ================================================= */

                .qvmt-references {

                    display:
                        grid;

                    grid-template-columns:
                        repeat(2,minmax(0,1fr));

                    gap:
                        20px;
                }


                .qvmt-reference {

                    padding-left:
                        12px;

                    border-left:
                        2px solid
                        var(--qvmt-primary);

                    page-break-inside:
                        avoid;

                    min-width:
                        0;
                }


                .qvmt-reference h3 {

                    margin:
                        0;

                    font-size:
                        var(--qvmt-heading-size);

                    color:
                        var(--qvmt-text);

                    overflow-wrap:
                        anywhere;
                }


                .qvmt-reference strong {

                    display:
                        block;

                    margin-top:
                        3px;

                    color:
                        var(--qvmt-primary);

                    font-size:
                        var(--qvmt-subheading-size);
                }


                .qvmt-reference p {

                    margin:
                        2px 0;

                    color:
                        var(--qvmt-secondary);

                    font-size:
                        var(--qvmt-text-size);

                    overflow-wrap:
                        anywhere;
                }


                /* =================================================
                   PRINT
                ================================================= */

                @page {

                    size:
                        A4;

                    margin:
                        0;
                }


                @media print {

                    .qvmt-paper {

                        width:
                            794px;

                        min-height:
                            1123px;

                        margin:
                            0;

                        box-shadow:
                            none;
                    }

                    .qvmt-sidebar {

                        min-height:
                            1123px;
                    }
                }


                /* =================================================
                   RESPONSIVE
                ================================================= */

                @media (max-width: 850px) {

                    .qvmt-paper {

                        width:
                            100%;

                        min-height:
                            auto;
                    }
                }


                @media (max-width: 650px) {

                    .qvmt-paper {

                        display:
                            block;
                    }


                    .qvmt-sidebar {

                        min-height:
                            auto;
                    }


                    .qvmt-main {

                        padding:
                            34px 25px;
                    }


                    .qvmt-entry {

                        grid-template-columns:
                            1fr;

                        gap:
                            5px;
                    }


                    .qvmt-date {

                        flex-direction:
                            row;

                        gap:
                            4px;
                    }


                    .qvmt-skills,
                    .qvmt-references {

                        grid-template-columns:
                            1fr;
                    }


                    .qvmt-simple-entry {

                        grid-template-columns:
                            1fr;

                        gap:
                            6px;
                    }
                }



                /* =================================================
                   NEW VISUAL IDENTITY — LIGHT ROSE / IVORY / SOFT CRIMSON
                   Uses the existing design variables so editor controls
                   continue to work as before.
                ================================================= */
                .qvmt-paper {
                    background: var(--qvmt-background);
                    border-radius: 3px;
                    box-shadow: 0 22px 60px rgba(143, 48, 71, .14);
                    color: var(--qvmt-text);
                }

                .qvmt-sidebar {
                    background: linear-gradient(155deg,
                        var(--qvmt-sidebar-background) 0%,
                        color-mix(in srgb, var(--qvmt-sidebar-background) 88%, #F4B9C7) 100%);
                    color: var(--qvmt-sidebar-text);
                    position: relative;
                    isolation: isolate;
                }

                .qvmt-sidebar::before {
                    content: "";
                    position: absolute;
                    z-index: -1;
                    width: 240px;
                    height: 240px;
                    top: -100px;
                    left: -110px;
                    border: 1px solid rgba(184, 50, 80, .14);
                    border-radius: 50%;
                    box-shadow: 0 0 0 24px rgba(184, 50, 80, .035),
                                0 0 0 48px rgba(184, 50, 80, .025);
                    pointer-events: none;
                }

                .qvmt-photo-wrap,
                .qvmt-photo-frame {
                    background: transparent;
                }

                .qvmt-photo-frame {
                    border: 4px solid rgba(255, 255, 255, .95);
                    box-shadow: 0 8px 24px rgba(143, 48, 71, .16);
                }

                .qvmt-sidebar-body {
                    padding-top: 24px;
                }

                .qvmt-sidebar .qvmt-section-title,
                .qvmt-section-title--dark {
                    color: var(--qvmt-sidebar-text);
                }

                .qvmt-section-title {
                    color: var(--qvmt-heading);
                    display: flex;
                    align-items: center;
                    gap: 11px;
                    letter-spacing: 1.45px;
                }

                .qvmt-section-title::after {
                    content: "";
                    flex: 1;
                    width: auto;
                    max-width: 62px;
                    height: var(--qvmt-divider-thickness);
                    margin-left: 2px;
                    background: var(--qvmt-primary);
                    border-radius: 99px;
                    opacity: .95;
                }

                .qvmt-section-title--plain::after,
                .qvmt-section-title--minimal::after {
                    display: block;
                }

                .qvmt-header {
                    background: linear-gradient(135deg,
                        var(--qvmt-header-background),
                        color-mix(in srgb, var(--qvmt-background) 72%, #ffffff));
                    border-bottom: 1px solid var(--qvmt-border);
                    position: relative;
                }

                .qvmt-header::after {
                    content: "";
                    display: block;
                    position: absolute;
                    bottom: -1px;
                    left: 0;
                    width: 78px;
                    height: 3px;
                    border-radius: 4px 4px 0 0;
                    background: var(--qvmt-primary);
                }

                .qvmt-main {
                    background: var(--qvmt-background);
                }

                .qvmt-entry-content {
                    border-left-color: color-mix(in srgb, var(--qvmt-border) 75%, var(--qvmt-primary));
                }

                .qvmt-entry-content::before {
                    width: 9px;
                    height: 9px;
                    left: -5px;
                    border: 2px solid var(--qvmt-background);
                    box-shadow: 0 0 0 1px var(--qvmt-primary);
                }

                .qvmt-skill-bar {
                    background: color-mix(in srgb, var(--qvmt-primary) 12%, var(--qvmt-background));
                    border-radius: 99px;
                    overflow: hidden;
                }

                .qvmt-skill-bar > span {
                    background: linear-gradient(90deg, var(--qvmt-primary), #F08A9C);
                    border-radius: inherit;
                }

                .qvmt-skill-dots span {
                    border: 1px solid color-mix(in srgb, var(--qvmt-primary) 45%, var(--qvmt-border));
                    background: color-mix(in srgb, var(--qvmt-background) 80%, #ffffff);
                }

                .qvmt-skill-dots span.qvmt-skill-dot-active {
                    background: var(--qvmt-primary);
                    border-color: var(--qvmt-primary);
                }

                .qvmt-contact-icon {
                    background: rgba(255, 255, 255, .68);
                    color: #B83250;
                    border: 1px solid rgba(217, 72, 98, .18);
                    border-radius: 10px;
                }

                .qvmt-sidebar a,
                .qvmt-sidebar .qvmt-contact-value {
                    overflow-wrap: anywhere;
                }

                .qvmt-sidebar .qvmt-divider,
                .qvmt-sidebar hr {
                    border-color: rgba(184, 50, 80, .18);
                }

                @media print {
                    .qvmt-paper {
                        border-radius: 0;
                        box-shadow: none;
                    }
                }

            `}</style>

        </div>
    );
}
 
 