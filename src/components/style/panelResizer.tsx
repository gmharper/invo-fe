import { useEffect, useRef, useState } from "react";

function PanelResizer({ setPanel }:{
    setPanel:(dx:number) => void
}) {
    const [resizing, setResizing] = useState<boolean>(false);
    const previousMousePos = useRef<number>(0);

    const onResize = (e:any) => {
        e.stopPropagation();

        const dx = e.clientX - previousMousePos.current;
        setPanel(dx);
    };

    useEffect(() => {
        const stopResizing = () => {
            setResizing(false);
        };

        if (resizing) {
            window.addEventListener('pointermove', onResize);
            window.addEventListener('pointerup', stopResizing);
        } else {
            window.removeEventListener('pointermove', onResize);
            window.removeEventListener('pointerUp', stopResizing);
        };

        return (() => {
            window.removeEventListener('pointermove', onResize);
            window.removeEventListener('pointerup', stopResizing);
        });
    }, [resizing]);

    return (
        <div className='flex min-w-2 w-2 min-h-full '
            style={{
                cursor: 'col-resize'
            }}
            onPointerDown={(e:any) => {
                e.stopPropagation();

                previousMousePos.current = e.clientX;
                setResizing(true);
            }}
            onPointerUp={(e:any) => {
                e.stopPropagation();
                setResizing(false);
            }}
        >
        </div>
    )
};

export default PanelResizer;