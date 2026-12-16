import { useCallback, useContext, useEffect, useRef, useState } from "react";
import { Z } from "@/tools";
import { createPortal } from "react-dom";

// STATE
import { useDomStore, useLinksStore } from '@/state';

import { CanvasContext } from "./nodegraphMain";

import { getCenter, drawLine } from "@/scripts/utility/canvas";

function ActiveLink() {
    const { offsetRef, panRef, zoomRef } = useContext(CanvasContext);

    const [root, setRoot] = useState<HTMLElement|null>(null);

    const linking = useLinksStore(s => s.linking);
    const linkProps = useLinksStore(s => s.linkProps);

    const linkTo:HTMLElement|null|undefined = useDomStore(s => { 
        if (!linkProps || !linkProps.hasOwnProperty('socketTo') || !linkProps.socketTo) return null;
        if (!s.sockets || !s.sockets.get(linkProps.socketTo)) return null;

        return s.sockets.get(linkProps.socketTo) as HTMLElement;
    });
    
    const [line, setLine] = useState(``)
    
    const startPos = useRef({ x:0, y:0 });
    const endPos = useRef({ x:0, y:0 });

    const setMousePos = useCallback((e:any) => {
        if (!startPos.current) return;

        let newLine:string = ``;

        if (linkTo) { 
            endPos.current = getCenter(linkTo, offsetRef.current, panRef.current, zoomRef.current);
            newLine = drawLine(startPos.current, endPos.current);
        }
        else newLine = drawLine(startPos.current, { x:(e.clientX -offsetRef.current.x -panRef.current.x) / zoomRef.current, y:(e.clientY -offsetRef.current.y -panRef.current.y) / zoomRef.current });

        setLine(newLine);
    }, [linkTo])

    useEffect(() => {
        setLine(``);

        const linkProps = useLinksStore.getState().linkProps
        if (!linkProps.socketFrom) return;
        
        const linkFrom = useDomStore.getState().sockets.get(linkProps.socketFrom);

        if (!linkFrom) return;

        startPos.current = getCenter(linkFrom, offsetRef.current, panRef.current, zoomRef.current);

        if (linking) window.addEventListener('pointermove', setMousePos);
        else window.removeEventListener('pointermove', setMousePos);

        return (() => {
            window.removeEventListener('pointermove', setMousePos);
        });
    }, [linking, setMousePos])

    useEffect(() => {
        setRoot(document.getElementById('automation_canvas'));
    }, []);

    if (!root) return null;

    return createPortal(
        <svg className=''     
            style={{ 
                position: 'absolute',
                overflow: 'visible',
                inset: '0px',
                backgroundColor: 'transparent',
                width: '100%',
                height: '100%',
                pointerEvents: 'none',
                zIndex: Z['active_link']
            }}
        >
            { linking?
                <path
                    d={line}
                    stroke="white"
                    fill="none"
                    strokeWidth={2}
                />
                : <></>
            }        
        </svg>,
        root
    )
};

export default ActiveLink;