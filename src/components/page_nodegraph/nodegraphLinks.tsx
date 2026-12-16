import { memo, useCallback, useContext, useEffect, useRef, useState } from "react";
import { 
    useLinksStore, linkRegistry, useCanvasStore,
} from '@/state';

import { CanvasContext } from "./nodegraphMain";
import { createPortal } from "react-dom";
import { Z } from "@/tools";

import { getCenter, drawLine } from "@/scripts/utility/canvas";
import { useDomStore } from "@/state/stores/domStore";


const { registerLink } = useDomStore.getState();

const Link = memo(function Link({ linkId }:{
    linkId:string,
}):React.JSX.Element {
    const { offsetRef, panRef, zoomRef } = useContext(CanvasContext);
    const pathRef = useRef<SVGPathElement>(null);

    const link = useLinksStore(s => s.links.get(linkId));

    const socketFrom:HTMLElement|null = useDomStore(s => {
        if (!s.sockets || !link || !link.socketFrom || !s.sockets.has(link.socketFrom)) return null;
        
        return s.sockets.get(link.socketFrom) as HTMLElement;
    });
    
    const socketTo:HTMLElement|null = useDomStore(s => {
        if (!s.sockets || !link || !link.socketTo || !s.sockets.has(link.socketTo)) return null;
        
        return s.sockets.get(link.socketTo) as HTMLElement;
    });
    
    const linkRef = useCallback((el:SVGPathElement|null) => {
        registerLink(linkId, el);
    }, [linkId]);
    
    const holdingNode:string|null|undefined = useCanvasStore(s => s.holdingNode);
    const [line, setLine] = useState<string|null>(
        drawLine(
            getCenter(socketFrom, offsetRef.current, panRef.current, zoomRef.current),
            getCenter(socketTo, offsetRef.current, panRef.current, zoomRef.current)
        )
    );

    useEffect(() => {
        if (!pathRef.current) return;

        linkRegistry.set(linkId, {
            path: pathRef.current,
            getStart: () => getCenter(socketFrom, offsetRef.current, panRef.current, zoomRef.current),
            getEnd: () => getCenter(socketTo, offsetRef.current, panRef.current, zoomRef.current),
            prevStart: { x: NaN, y: NaN },
            prevEnd: { x: NaN, y: NaN }
        });

        return () => {
            linkRegistry.delete(linkId);
        };
    }, [linkId, registerLink]);

    const drawNewLine = useCallback(() => {
        const newLine = drawLine(
            getCenter(socketFrom, offsetRef.current, panRef.current, zoomRef.current),
            getCenter(socketTo, offsetRef.current, panRef.current, zoomRef.current)
        );

        setLine(newLine);
    }, [drawLine, getCenter, socketFrom, socketTo, offsetRef.current, panRef.current, zoomRef.current]);

    useEffect(() => {
        drawNewLine();
    }, [socketFrom, socketTo]);

    useEffect(() => {
        if (holdingNode) {
            window.addEventListener('pointermove', drawNewLine);
        } else {
            window.removeEventListener('pointermove', drawNewLine);
        };

        return (() => window.removeEventListener('pointermove', drawNewLine));
    }, [holdingNode]);

    if (!socketFrom || !socketTo) return <></>;

    return (
        <path
            style={{
                zIndex: Z['link']
            }}
            ref={linkRef}
            key={linkId}
            d={line}
            stroke="white"
            fill="none"
            strokeWidth={2}
        />
    );
});


const NodegraphLinks = memo(function NodegraphLinks({ selectedWorkflow }:{ 
    selectedWorkflow:string|null,
}) {
    const [root, setRoot] = useState<HTMLElement|null>(null);

    const hydrated = useLinksStore(s => s.hydrated);
    const linkIds:Set<string>|null|undefined = useLinksStore((s) => s.linkIds);

    useEffect(() => {
        setRoot(document.getElementById('automation_canvas'));
    }, []);

    if (!root) return null;

    return createPortal(
        <svg 
            id='automation_canvas_links'
            style={{ 
                position: 'absolute',
                overflow: 'visible',
                width: '100%',
                height: '100%',
                pointerEvents: 'none',
                backgroundColor: 'transparent',
                zIndex: Z['links_layer']
            }}
        >
            { Array.from(linkIds).map((linkId:string) => 
                <Link linkId={linkId} />
            )}
        </svg>,
        root
    );
});

export default NodegraphLinks;