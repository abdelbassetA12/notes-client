  
 import ModernSharedTemplate from "./ModernSharedTemplate";
 
 export default function ModernSharedThumbnail({ resume }) {
 
   
 return (
 
     <div
         className="classic-thumbnail"
         style={{
             width: "220px",
             height: "300px",
             overflow: "hidden",
             position: "relative",
             background: "#e5e7eb",
             borderRadius: "10px",
             boxShadow: "0 4px 15px rgba(0,0,0,0.12)",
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
 
             <ModernSharedTemplate resume={resume} />
 
         </div>
 
     </div>
 
 );
  
 
 }
 
