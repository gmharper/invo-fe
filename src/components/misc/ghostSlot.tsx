import { useUIStore } from "@/state";
import { useEffect, useState } from "react";

const { setProperty } = useUIStore.getState();

function GhostSlot() {
    const holdingSlot = useUIStore<{ _id:string, idx:number, item:string|null, pos:{ x:number, y:number } }|null|undefined>(s => s.holdingSlot);

    const ghostSlot = document.getElementById('ghostSlot');

    const [mousePos, setMousePos] = useState<{ x:number, y:number}|null>(null);

    useEffect(() => {
        if (holdingSlot && holdingSlot.hasOwnProperty("pos")) setMousePos(holdingSlot.pos);

        const onPointerMove = (e:any) => {
            setMousePos({ x:e.clientX, y:e.clientY });
        };

        const onPointerUp = (e:any) => {
            setProperty('holdingSlot', null);
        };

        if (holdingSlot) {
            document.addEventListener("pointermove", onPointerMove);
            document.addEventListener("pointerup", onPointerUp);
        }
        else {
            document.removeEventListener("pointermove", onPointerMove);
            document.removeEventListener("pointerup", onPointerUp);
        };

        return (() => {
            document.removeEventListener("pointermove", onPointerMove);
            document.removeEventListener("pointerup", onPointerUp);
        });
    }, [holdingSlot]);

    return (
        <>
        {
            holdingSlot &&
            <div className='fixed w-18 h-18 bg-blue-500 rounded-md'
                style={{ 
                    left: mousePos ? (mousePos.x - 8) : 0,
                    top: mousePos ? (mousePos.y - 8) : 0,
                    pointerEvents: 'none'
                }}
                id={'ghostSlot'}
            >

            </div>
        }
        </>
    )
};

export default GhostSlot;