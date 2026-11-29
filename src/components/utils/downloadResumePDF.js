
import html2canvas from "html2canvas";
import jsPDF from "jspdf";

const PAGE_SIZES = {
    A4: {
        width: 794,
        height: 1123,
        pdfWidth: 210,
        pdfHeight: 297,
    },

    Letter: {
        width: 816,
        height: 1056,
        pdfWidth: 215.9,
        pdfHeight: 279.4,
    },
};

const wait = (ms) =>
    new Promise((resolve) => setTimeout(resolve, ms));

async function waitForImages(root) {
    const images = Array.from(root.querySelectorAll("img"));

    await Promise.all(
        images.map(async (img) => {
            if (img.complete) {
                if (img.naturalWidth > 0) return;
                if (!img.src) return;
            }

            await new Promise((resolve) => {
                const done = () => {
                    img.removeEventListener("load", done);
                    img.removeEventListener("error", done);
                    resolve();
                };

                img.addEventListener("load", done, { once: true });
                img.addEventListener("error", done, { once: true });
            }).catch(() => {});
        })
    );

    await Promise.all(
        images.map(async (img) => {
            try {
                if (typeof img.decode === "function") {
                    await img.decode();
                }
            } catch {
                // Continue if an image cannot be decoded.
            }
        })
    );
}

/**
 * Converts a CSS color supported by the browser into an RGB color.
 * Uses the browser canvas to preserve the rendered color as closely
 * as possible in the sRGB output used by html2canvas.
 */
function convertColorToRGB(colorValue) {
    if (!colorValue || !/color\(/i.test(colorValue)) {
        return colorValue;
    }

    const canvas = document.createElement("canvas");
    canvas.width = 1;
    canvas.height = 1;

    const context = canvas.getContext("2d", {
        willReadFrequently: true,
    });

    if (!context) return colorValue;

    return colorValue.replace(
        /color\([^)]*\)/gi,
        (colorFunction) => {
            try {
                context.clearRect(0, 0, 1, 1);
                context.fillStyle = "#000000";

                // Reject values that the browser itself cannot parse.
                if (
                    window.CSS?.supports &&
                    !window.CSS.supports("color", colorFunction)
                ) {
                    return colorFunction;
                }

                context.fillStyle = colorFunction;
                context.fillRect(0, 0, 1, 1);

                const pixel = context.getImageData(0, 0, 1, 1).data;
                const [r, g, b, a] = pixel;

                if (a === 255) {
                    return `rgb(${r}, ${g}, ${b})`;
                }

                return `rgba(${r}, ${g}, ${b}, ${a / 255})`;
            } catch {
                return colorFunction;
            }
        }
    );
}

/**
 * Sanitize modern color() values in the cloned document only.
 * The actual resume and its design settings are not modified.
 */
function sanitizeCloneColors(clonedDocument) {
    const root = clonedDocument.getElementById("resume-pdf-export");

    if (!root) return;

    const properties = [
        "color",
        "background",
        "background-color",
        "background-image",
        "border-color",
        "border-top-color",
        "border-right-color",
        "border-bottom-color",
        "border-left-color",
        "outline-color",
        "text-decoration-color",
        "column-rule-color",
        "box-shadow",
        "text-shadow",
        "fill",
        "stroke",
        "caret-color",
    ];

    const elements = [
        root,
        ...root.querySelectorAll("*"),
    ];

    elements.forEach((element) => {
        const view = clonedDocument.defaultView;

        if (!view) return;

        const computed = view.getComputedStyle(element);

        properties.forEach((property) => {
            const value = computed.getPropertyValue(property);

            if (!value || !/color\(/i.test(value)) return;

            const converted = convertColorToRGB(value);

            if (converted && converted !== value) {
                element.style.setProperty(
                    property,
                    converted,
                    "important"
                );
            }
        });
    });
}

export async function downloadResumePDF({
    pageSize = "A4",
    fileName = "resume.pdf",
} = {}) {
    const size = PAGE_SIZES[pageSize] || PAGE_SIZES.A4;

    const exportRoot = document.getElementById("resume-pdf-export");

    if (!exportRoot) {
        throw new Error(
            'PDF export renderer not found. Expected element with id "resume-pdf-export".'
        );
    }

    await document.fonts?.ready;
    await wait(150);
    await waitForImages(exportRoot);

    await new Promise((resolve) => requestAnimationFrame(resolve));
    await wait(100);

    const pages = Array.from(
        exportRoot.querySelectorAll(".resume-page")
    );

    if (!pages.length) {
        throw new Error(
            'No resume pages found. Expected elements with class "resume-page" inside "#resume-pdf-export".'
        );
    }

    const pdf = new jsPDF({
        orientation: "portrait",
        unit: "mm",
        format: [size.pdfWidth, size.pdfHeight],
        compress: true,
    });

    for (let index = 0; index < pages.length; index++) {
        const page = pages[index];

        const canvas = await html2canvas(page, {
            scale: 3,

            width: size.width,
            height: size.height,

            windowWidth: size.width,
            windowHeight: size.height,

            useCORS: true,
            allowTaint: false,

            backgroundColor: "#ffffff",

            logging: false,
            imageTimeout: 15000,
            removeContainer: true,

            onclone: (clonedDocument) => {
                sanitizeCloneColors(clonedDocument);
            },
        });

        const imageData = canvas.toDataURL("image/png");

        if (index > 0) {
            pdf.addPage(
                [size.pdfWidth, size.pdfHeight],
                "portrait"
            );
        }

        pdf.addImage(
            imageData,
            "PNG",
            0,
            0,
            size.pdfWidth,
            size.pdfHeight,
            undefined,
            "FAST"
        );

        canvas.width = 0;
        canvas.height = 0;
    }

    pdf.save(fileName);
}
 














/*

import html2canvas from "html2canvas";
import jsPDF from "jspdf";

const PAGE_SIZES = {
    A4: {
        width: 794,
        height: 1123,
        pdfWidth: 210,
        pdfHeight: 297
    },

    Letter: {
        width: 816,
        height: 1056,
        pdfWidth: 215.9,
        pdfHeight: 279.4
    }
};

const wait = (ms) =>
    new Promise(resolve =>
        setTimeout(resolve, ms)
    );

const waitForImages = async (root) => {
    const images = Array.from(
        root.querySelectorAll("img")
    );

    await Promise.all(
        images.map(img => {
            if (img.complete && img.naturalWidth > 0) {
                return Promise.resolve();
            }

            return new Promise(resolve => {
                const done = () => {
                    img.removeEventListener(
                        "load",
                        done
                    );

                    img.removeEventListener(
                        "error",
                        done
                    );

                    resolve();
                };

                img.addEventListener("load", done);
                img.addEventListener("error", done);
            });
        })
    );

    await Promise.all(
        images.map(async img => {
            try {
                if (img.decode) {
                    await img.decode();
                }
            } catch {
                // Image already loaded but decode failed.
            }
        })
    );
};

export async function downloadResumePDF({
    pageSize = "A4",
    fileName = "resume.pdf"
} = {}) {

    const size =
        PAGE_SIZES[pageSize] ||
        PAGE_SIZES.A4;

    const exportRoot =
        document.getElementById(
            "resume-pdf-export"
        );

    if (!exportRoot) {
        throw new Error(
            "PDF export renderer not found."
        );
    }

     
    await wait(150);

    
    await waitForImages(exportRoot);

    
    await new Promise(requestAnimationFrame);
    await wait(100);

    const pages = Array.from(
        exportRoot.querySelectorAll(
            ".resume-page"
        )
    );

    if (!pages.length) {
        throw new Error(
            "No resume pages found."
        );
    }

    const pdf = new jsPDF({
        orientation: "portrait",
        unit: "mm",
        format: [
            size.pdfWidth,
            size.pdfHeight
        ],
        compress: true
    });

    for (
        let index = 0;
        index < pages.length;
        index++
    ) {

        const page = pages[index];

        
        const canvas =
            await html2canvas(page, {
                scale: 3,

                width: size.width,
                height: size.height,

                windowWidth: size.width,
                windowHeight: size.height,

                useCORS: true,
                allowTaint: false,

                backgroundColor: "#ffffff",

                logging: false,

                imageTimeout: 15000,

                removeContainer: true
            });

        const imageData =
            canvas.toDataURL(
                "image/png",
                1.0
            );

        if (index > 0) {
            pdf.addPage(
                [
                    size.pdfWidth,
                    size.pdfHeight
                ],
                "portrait"
            );
        }

        pdf.addImage(
            imageData,
            "PNG",
            0,
            0,
            size.pdfWidth,
            size.pdfHeight,
            undefined,
            "FAST"
        );
    }

    pdf.save(fileName);
}
    */