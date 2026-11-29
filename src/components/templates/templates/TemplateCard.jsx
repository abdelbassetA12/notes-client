
export default function TemplateCard({
    id,
    name,
    description,
    preview,
    active,
    onSelect,
}) {
    return (
        <article
            className={[
                "resume-template-card",
                active ? "resume-template-card--active" : "",
            ]
                .filter(Boolean)
                .join(" ")}
            data-template-id={id}
        >
            <div className="resume-template-card__preview">
                <div className="resume-template-card__preview-inner">
                    {preview}
                </div>

                {active && (
                    <span className="resume-template-card__selected">
                        <span aria-hidden="true">✓</span>
                        Selected
                    </span>
                )}
            </div>

            <div className="resume-template-card__body">
                <div className="resume-template-card__details">
                    <h3 className="resume-template-card__name">
                        {name}
                    </h3>

                    <p className="resume-template-card__description">
                        {description}
                    </p>
                </div>

                <button
                    type="button"
                    className="resume-template-card__button"
                    onClick={onSelect}
                    aria-pressed={active}
                    aria-label={
                        active
                            ? `${name} is the selected template`
                            : `Select ${name} template`
                    }
                >
                    {active ? (
                        <>
                            <span aria-hidden="true">✓</span>
                            <span>Selected</span>
                        </>
                    ) : (
                        <>
                            <span>Use template</span>
                            <span aria-hidden="true">→</span>
                        </>
                    )}
                </button>
            </div>

            <style>{`
                .resume-template-card {
                    min-width: 0;
                    overflow: hidden;
                    display: flex;
                    flex-direction: column;
                    background: #ffffff;
                    border: 1px solid #e5e7eb;
                    border-radius: 15px;
                    box-shadow: 0 2px 7px rgba(15, 23, 42, 0.035);
                    transition:
                        border-color 180ms ease,
                        box-shadow 180ms ease,
                        transform 180ms ease;
                }

                .resume-template-card:hover {
                    border-color: #c7d2fe;
                    box-shadow: 0 8px 25px rgba(15, 23, 42, 0.075);
                    transform: translateY(-2px);
                }

                .resume-template-card--active {
                    border: 2px solid #635bdb;
                    box-shadow: 0 0 0 3px rgba(99, 91, 219, 0.09);
                }

                .resume-template-card--active:hover {
                    border-color: #635bdb;
                }

                .resume-template-card__preview {
                    position: relative;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    min-width: 0;
                    height: 310px;
                    padding: 12px;
                    overflow: hidden;
                    background: #f5f6fa;
                    border-bottom: 1px solid #edf0f5;
                }

                .resume-template-card__preview-inner {
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    width: 100%;
                    height: 100%;
                    min-width: 0;
                    overflow: hidden;
                }

                .resume-template-card__preview-inner > * {
                    flex-shrink: 0;
                    max-width: 100%;
                }

                .resume-template-card__selected {
                    position: absolute;
                    top: 12px;
                    right: 12px;
                    z-index: 2;
                    display: inline-flex;
                    align-items: center;
                    gap: 5px;
                    padding: 7px 10px;
                    color: #ffffff;
                    background: #635bdb;
                    border-radius: 999px;
                    font-size: 11px;
                    font-weight: 700;
                    box-shadow: 0 3px 10px rgba(99, 91, 219, 0.2);
                }

                .resume-template-card__body {
                    display: flex;
                    flex-direction: column;
                    flex: 1;
                    gap: 18px;
                    padding: 17px;
                }

                .resume-template-card__details {
                    min-width: 0;
                }

                .resume-template-card__name {
                    margin: 0;
                    color: #172033;
                    font-size: 16px;
                    line-height: 1.45;
                    font-weight: 750;
                    overflow-wrap: anywhere;
                }

                .resume-template-card__description {
                    min-height: 38px;
                    margin: 5px 0 0;
                    color: #737b8c;
                    font-size: 12px;
                    line-height: 1.65;
                }

                .resume-template-card__button {
                    width: 100%;
                    min-height: 42px;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    gap: 9px;
                    padding: 10px 14px;
                    border: 1px solid #e0e3eb;
                    border-radius: 9px;
                    background: #ffffff;
                    color: #374151;
                    font: inherit;
                    font-size: 13px;
                    font-weight: 700;
                    cursor: pointer;
                    transition:
                        color 160ms ease,
                        background 160ms ease,
                        border-color 160ms ease;
                }

                .resume-template-card__button:hover {
                    border-color: #c7d2fe;
                    background: #f5f3ff;
                    color: #5145cd;
                }

                .resume-template-card--active
                .resume-template-card__button {
                    border-color: #635bdb;
                    background: #635bdb;
                    color: #ffffff;
                }

                .resume-template-card--active
                .resume-template-card__button:hover {
                    background: #5145cd;
                    border-color: #5145cd;
                }

                .resume-template-card__button:focus-visible {
                    outline: 3px solid rgba(99, 91, 219, 0.3);
                    outline-offset: 3px;
                }

                @media (max-width: 600px) {
                    .resume-template-card__preview {
                        height: 330px;
                    }

                    .resume-template-card__body {
                        padding: 16px;
                    }
                }

                @media (prefers-reduced-motion: reduce) {
                    .resume-template-card,
                    .resume-template-card__button {
                        transition: none;
                    }
                }
            `}</style>
        </article>
    );
}
/*
import Button from "../../common/Button";

export default function TemplateCard({

    id,

    name,

    description,

    preview,

    active,

    onSelect

}){

    return(

        <div className={`template-card ${active ? "active" : ""}`}>

            <div className="template-preview">

                {preview}

            </div>

            <div className="template-info">

                <h3>{name}</h3>

                <p>{description}</p>

                <Button onClick={onSelect}>

                    {active ? "✓ Active" : "Use"}

                </Button>

            </div>
            <style>
                {`
                .template-card{
    border:1px solid #ddd;
    border-radius:12px;
    overflow:hidden;
    background:#fff;
    margin-bottom:20px;
}

.template-preview{
    height:220px;
    overflow:hidden;
    background:#f5f5f5;
}

.template-info{
    padding:15px;
}

.template-card.active{
    border:2px solid #2563eb;
}`}
            </style>

        </div>

    );

}*/