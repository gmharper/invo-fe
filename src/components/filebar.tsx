import { memo, useEffect, useRef, useState } from "react";

import { 
    FilebarDashboard,
    FilebarInventory, 
    FilebarItem, 
    FilebarAutomation, 
    FilebarNodegraph,
    FilebarScheduler,
    FilebarTools,
    FilebarBrowse,
    FilebarDocumentation,
    FilebarAccount
} from "./filebar/index";

// STATE
import { useUIStore } from "@/state";
const { setProperty } = useUIStore.getState();

const FileBar = memo(function FileBar({ destination }:{ destination:any|null }) {
    const [entries, setEntries] = useState<Array<[string, any]>|null>([]);

    const previousMouse = useRef<number>(0);
    const [resizing, setResizing] = useState<boolean>(false);
    const [width, setWidth] = useState<number>(180);

    const hydrated = useUIStore(s => s.hydrated);
    const search:string|null|undefined = useUIStore(s => s.filebarPanel?.search);

    useEffect(() => {
        let newWidth = width

        const onPointerMove = (e:any) => {
            e.preventDefault();
            const dx = e.clientX - previousMouse.current;

            newWidth = width +dx
            setWidth(newWidth);
        };

        const onPointerUp = (e:any) => {
            document.body.style.cursor = "";
            setProperty('filebarPanel', { width:newWidth });
            setResizing(false);
        };

        if (resizing) {
            window.addEventListener('pointermove', onPointerMove);
            window.addEventListener('pointerup', onPointerUp);
        } else {
            window.removeEventListener('pointermove', onPointerMove);
            window.removeEventListener('pointerup', onPointerUp);
        };

        return (() => {
            window.removeEventListener('pointermove', onPointerMove);
            window.removeEventListener('pointerup', onPointerUp);
        });
    }, [resizing]);

    useEffect(() => {
        if (hydrated) {
            const width = useUIStore.getState().filebarPanel?.width;
    
            setWidth(width ?? 180);
        };
    }, [hydrated]);

    return (
        <div className='relative flex h-full p-1'>
            <div className='bar flex flex-row h-full ring-1 rounded-sm'>
                <div className='flex flex-col h-full'
                    style={{
                        minWidth: 150,
                        width,
                        maxWidth: 500
                    }}
                >
                {
                    destination[1]==='dashboard'? <FilebarDashboard />
                    : destination[1]==='inventory'? <FilebarInventory />
                    : destination[1]==='item'? <FilebarItem />
                    : destination[1]==='automation'? <FilebarAutomation />
                    : destination[1]==='nodegraph'? <FilebarNodegraph />
                    : destination[1]==='scheduler'? <FilebarScheduler />
                    : destination[1]==='tools'? <FilebarTools tool={'api_assistant'} />
                    : destination[1]==='browse'? <FilebarBrowse />
                    : destination[1]==='documentation'? <FilebarDocumentation />
                    : destination[1]==='account'? <FilebarAccount destination={destination} />
                    : <></>
                }
                </div>

                <div className='absolute flex -right-2 w-3 h-full' 
                    style={{ 
                        cursor:'ew-resize', 
                        userSelect: resizing? 'none' : 'auto'
                    }}
                    onDragStart={(e:any) => {
                        e.preventDefault();
                        e.stopPropagation();
                    }}
                    onPointerDown={(e:any) => {
                        document.body.style.cursor = "ew-resize";
                        previousMouse.current = e.clientX;
                        setResizing(true);
                    }}
                    onContextMenu={(e:any) => {
                        e.preventDefault();
                    }}
                />
            </div>

        </div>
    )
});

export default FileBar;