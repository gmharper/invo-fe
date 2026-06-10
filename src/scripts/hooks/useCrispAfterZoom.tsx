import { useEffect, useState, type RefObject } from "react";
import { createPortal } from "react-dom";

interface overlay {
    left:number,
    top:number,
    width:number,
    height:number
}

export function useCrispAfterZoom(nodeRef:React.RefObject<HTMLElement|null>, zoom:number, delay = 80) {
  const [overlay, setOverlay] = useState<overlay|null>(null);

  useEffect(() => {
    if (!nodeRef.current) return;

    // Debounce zoom
    const timeout = setTimeout(() => {
        if (!nodeRef.current) return;
        const rect = nodeRef.current.getBoundingClientRect();

        // Create an overlay that sits OUTSIDE the transformed parent
        setOverlay({
            left: rect.left,
            top: rect.top,
            width: rect.width,
            height: rect.height,
        });

        // Remove after one frame
        requestAnimationFrame(() => {
            setOverlay(null);
        });
    }, delay);

    return () => clearTimeout(timeout);
  }, [zoom, nodeRef, delay]);

  // Render overlay in a portal OUTSIDE the scaled layer
  return overlay
    ? createPortal(
        <div className='w-full h-full'
          style={{
            position: "fixed",
            left: overlay.left,
            top: overlay.top,
            width: overlay.width,
            height: overlay.height,
            pointerEvents: "none",
            background: "transparent",
            zIndex: 999999,
            // Force its own compositing layer
            willChange: "transform",
            transform: "translateZ(0)",
          }}
        />,
        document.body
      )
    : null;
}