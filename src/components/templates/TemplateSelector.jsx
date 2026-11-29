
import { useResume } from "../context/ResumeContext";
import TemplateCard from "./templates/TemplateCard";

import ProThumbnail from "./ProThumbnail";
import ModernSharedThumbnail from "./ModernSharedThumbnail";
import ElegantThumbnail from "./ElegantThumbnail";
import ExecutiveThumbnail from "./ExecutiveThumbnail";
import MinimalThumbnail from "./MinimalThumbnail";
import CreativeThumbnail from "./CreativeThumbnail";
import NordicThumbnail from "./NordicThumbnail";
import CorporateThumbnail from "./CorporateThumbnail";
import PrestigeThumbnail from "./PrestigeThumbnail";
import TechThumbnail from "./TechThumbnail";

export default function TemplateSelector() {
    const {
        resume,
        selectedTemplate,
        setSelectedTemplate,
    } = useResume();

    const templates = [
        {
            id: "pro",
            name: "Pro",
            description: "Professional and versatile",
            thumbnail: ProThumbnail,
        },
        {
            id: "modernShared",
            name: "Modern Shared",
            description: "Modern, balanced and elegant",
            thumbnail: ModernSharedThumbnail,
        },
        {
            id: "elegantTemplate",
            name: "Elegant",
            description: "Refined and sophisticated",
            thumbnail: ElegantThumbnail,
        },
        {
            id: "executive",
            name: "Executive",
            description: "Leadership and executive roles",
            thumbnail: ExecutiveThumbnail,
        },
        {
            id: "minimal",
            name: "Minimal",
            description: "Clean and easy to read",
            thumbnail: MinimalThumbnail,
        },
        {
            id: "creative",
            name: "Creative",
            description: "Expressive and distinctive",
            thumbnail: CreativeThumbnail,
        },
        {
            id: "nordic",
            name: "Nordic",
            description: "Simple Scandinavian style",
            thumbnail: NordicThumbnail,
        },
        {
            id: "corporate",
            name: "Corporate",
            description: "Structured and professional",
            thumbnail: CorporateThumbnail,
        },
        {
            id: "prestige",
            name: "Prestige",
            description: "Premium and sophisticated",
            thumbnail: PrestigeThumbnail,
        },
        {
            id: "tech",
            name: "Tech",
            description: "Designed for technology roles",
            thumbnail: TechThumbnail,
        },
    ];

    return (
        <section className="resume-template-selector">
            <header className="resume-template-selector__header">
                <div>
                    <h2 className="resume-template-selector__title">
                        Choose your template
                    </h2>

                    <p className="resume-template-selector__subtitle">
                        Select a design for your resume. You can customize
                        its appearance later.
                    </p>
                </div>

                <span className="resume-template-selector__count">
                    {templates.length} templates
                </span>
            </header>

            <div className="resume-template-grid">
                {templates.map((template) => {
                    const Thumbnail = template.thumbnail;
                    const active =
                        selectedTemplate === template.id;

                    return (
                        <TemplateCard
                            key={template.id}
                            id={template.id}
                            name={template.name}
                            description={template.description}
                            active={active}
                            onSelect={() =>
                                setSelectedTemplate(template.id)
                            }
                            preview={
                                <Thumbnail resume={resume} />
                            }
                        />
                    );
                })}
            </div>

            <style>{`
                .resume-template-selector {
                    width: 100%;
                    min-width: 0;
                    color: #172033;
                    font-family: Inter, ui-sans-serif, system-ui,
                        -apple-system, BlinkMacSystemFont,
                        "Segoe UI", sans-serif;
                }

                .resume-template-selector,
                .resume-template-selector * {
                    box-sizing: border-box;
                }

                .resume-template-selector__header {
                    display: flex;
                    align-items: flex-end;
                    justify-content: space-between;
                    gap: 16px;
                    margin-bottom: 24px;
                }

                .resume-template-selector__title {
                    margin: 0;
                    color: #111827;
                    font-size: 23px;
                    line-height: 1.35;
                    font-weight: 750;
                    letter-spacing: -0.6px;
                }

                .resume-template-selector__subtitle {
                    max-width: 560px;
                    margin: 7px 0 0;
                    color: #6b7280;
                    font-size: 14px;
                    line-height: 1.7;
                }

                .resume-template-selector__count {
                    flex-shrink: 0;
                    padding: 7px 11px;
                    border: 1px solid #e5e7eb;
                    border-radius: 999px;
                    background: #ffffff;
                    color: #6b7280;
                    font-size: 12px;
                    font-weight: 650;
                    white-space: nowrap;
                }

                .resume-template-grid {
                    display: grid;
                    grid-template-columns:
                        repeat(2, minmax(0, 1fr));
                    align-items: stretch;
                    gap: 22px;
                }

                @media (min-width: 1500px) {
                    .resume-template-grid {
                        grid-template-columns:
                            repeat(4, minmax(0, 1fr));
                        gap: 24px;
                    }
                }

                @media (max-width: 1100px) {
                    .resume-template-grid {
                        grid-template-columns:
                            repeat(2, minmax(0, 1fr));
                        gap: 18px;
                    }
                }

                @media (max-width: 600px) {
                    .resume-template-selector__header {
                        align-items: flex-start;
                        flex-direction: column;
                        gap: 10px;
                        margin-bottom: 18px;
                    }

                    .resume-template-selector__title {
                        font-size: 20px;
                    }

                    .resume-template-grid {
                        grid-template-columns: minmax(0, 1fr);
                        gap: 18px;
                    }
                }
            `}</style>
        </section>
    );
}
/*
import { useResume } from "../context/ResumeContext";

import TemplateCard from "./templates/TemplateCard";

// Existing templates
import ProTemplate from "./ProTemplate";
import ProThumbnail from "./ProThumbnail";

import ModernSharedTemplate from "./ModernSharedTemplate";
import ModernSharedThumbnail from "./ModernSharedThumbnail";

import ElegantTemplate from "./ElegantTemplate";
import ElegantThumbnail from "./ElegantThumbnail";

// New templates
import ExecutiveTemplate from "./ExecutiveTemplate";
import ExecutiveThumbnail from "./ExecutiveThumbnail";

import MinimalTemplate from "./MinimalTemplate";
import MinimalThumbnail from "./MinimalThumbnail";

import CreativeTemplate from "./CreativeTemplate";
import CreativeThumbnail from "./CreativeThumbnail";

import NordicTemplate from "./NordicTemplate";
import NordicThumbnail from "./NordicThumbnail";

import CorporateTemplate from "./CorporateTemplate";
import CorporateThumbnail from "./CorporateThumbnail";

import PrestigeTemplate from "./PrestigeTemplate";
import PrestigeThumbnail from "./PrestigeThumbnail";

import TechTemplate from "./TechTemplate";
import TechThumbnail from "./TechThumbnail";

export default function TemplateSelector() {
    const {
        resume,
        selectedTemplate,
        setSelectedTemplate,
    } = useResume();

    const templates = [
        {
            id: "pro",
            name: "Pro",
            description: "Professional resume",
            component: ProTemplate,
            thumbnail: ProThumbnail,
        },
        {
            id: "modernShared",
            name: "Modern Shared",
            description: "Modern and elegant resume",
            component: ModernSharedTemplate,
            thumbnail: ModernSharedThumbnail,
        },
        {
            id: "elegantTemplate",
            name: "Elegant",
            description: "Elegant and refined resume",
            component: ElegantTemplate,
            thumbnail: ElegantThumbnail,
        },
        {
            id: "executive",
            name: "Executive",
            description: "Executive and leadership resume",
            component: ExecutiveTemplate,
            thumbnail: ExecutiveThumbnail,
        },
        {
            id: "minimal",
            name: "Minimal",
            description: "Clean and minimal resume",
            component: MinimalTemplate,
            thumbnail: MinimalThumbnail,
        },
        {
            id: "creative",
            name: "Creative",
            description: "Creative and expressive resume",
            component: CreativeTemplate,
            thumbnail: CreativeThumbnail,
        },
        {
            id: "nordic",
            name: "Nordic",
            description: "Minimal Nordic-style resume",
            component: NordicTemplate,
            thumbnail: NordicThumbnail,
        },
        {
            id: "corporate",
            name: "Corporate",
            description: "Professional corporate resume",
            component: CorporateTemplate,
            thumbnail: CorporateThumbnail,
        },
        {
            id: "prestige",
            name: "Prestige",
            description: "Premium and sophisticated resume",
            component: PrestigeTemplate,
            thumbnail: PrestigeThumbnail,
        },
        {
            id: "tech",
            name: "Tech",
            description: "Modern technology resume",
            component: TechTemplate,
            thumbnail: TechThumbnail,
        },
    ];
    

    return (
        <div className="template-selector">
            <h2>Templates</h2>

            {templates.map((template) => {
                const Thumbnail = template.thumbnail;

                return (
                    <TemplateCard
                        key={template.id}
                        id={template.id}
                        name={template.name}
                        description={template.description}
                        active={selectedTemplate === template.id}
                        onSelect={() => {
                            setSelectedTemplate(template.id);
                        }}
                        preview={<Thumbnail resume={resume} />}
                    />
                );
            })}

            <style>{`
                .template-selector {
                    display: flex;
                    flex-direction: column;
                    gap: 15px;
                }

                .template-card {
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    border: 1px solid #ddd;
                    border-radius: 12px;
                    padding: 15px;
                    background: white;
                }

                .template-card.active {
                    border: 2px solid #2563eb;
                }

                .template-card h3 {
                    margin: 0;
                }

                .template-card p {
                    margin-top: 6px;
                    color: #666;
                    font-size: 14px;
                }
            `}</style>
        </div>
    );
}
 */