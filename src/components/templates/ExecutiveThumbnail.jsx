import ExecutiveTemplate from "./ExecutiveTemplate";

export default function ExecutiveThumbnail({ resume }) {
  return (
    <div
      className="executive-thumbnail"
      style={{
        width: "220px",
        height: "300px",
        overflow: "hidden",
        position: "relative",
        background: "#e5e7eb",
        borderRadius: "10px",
        boxShadow: "0 4px 15px rgba(0,0,0,0.12)",
        flexShrink: 0,
      }}
    >
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "794px",
          minHeight: "1123px",
          transform: "scale(0.20)",
          transformOrigin: "top left",
          pointerEvents: "none",
        }}
      >
        <ExecutiveTemplate resume={resume} />
      </div>
    </div>
  );
}
