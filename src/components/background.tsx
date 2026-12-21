import { useEffect, useRef, useState, type CSSProperties } from "react";

import { useInertia } from "@/scripts/hooks/physics/useInertia";

import GradFlow from "gradflow";
import { Squares2X2Icon } from "@heroicons/react/24/outline";
import { Category, Inventory2, DataObject, Memory, QueryStats } from "@mui/icons-material";

import { useUIStore } from "@/state";

interface DragState {
    pointerId: number;
    mouseX: number;
    mouseY: number;
    elementX: number;
    elementY: number;
};

export function Shapes() {
    const theme = useUIStore(s => s.theme);

    const [shapeColor, setShapeColor] = useState<string>('#0f0d1d');

    useEffect(() => {
        if (theme?.type==='dark') setShapeColor('#c9c9c9')
        else setShapeColor('#010101')
    }, [theme?.type]);

    const Shape = ({ icon, pos={ left:0, right:null, top:0 }, scale, duration=6, offset=0, rotation=0 }:{
        icon:React.JSX.Element,
        pos:{ left:number|null, right:number|null, top:number },
        scale:number,
        duration?:number,
        offset?:number,
        rotation?:number
    }) => {
        const inertia = useInertia({
            stiffness: 100,
            damping: 10,
            bounce: 1.3
        });

        const shapeRef = useRef<HTMLDivElement | null>(null);
        const dragRef = useRef<DragState | null>(null);

        const containerStyle: CSSProperties = {
            position: "absolute",
            left: pos.left ?? 'auto',
            right: pos.right ?? 'auto',
            top: pos.top,
            width: scale,
            height: scale,
            transform: `rotate(${rotation}deg)`,
            pointerEvents: "auto",
            touchAction: "none"
        };

        const animationStyle: CSSProperties = {
            width: "100%",
            height: "100%",
            pointerEvents: "auto",
            animationDuration: `${duration}s`,
            animationDelay: `${-offset}s`
        };

        function handlePointerDown(e:any) {
            if (e.button !== 0 || dragRef.current) return;
            console.log("holding shape!")

            const element = shapeRef.current;
            if (!element) return;

            dragRef.current = {
                pointerId: e.pointerId,
                mouseX: e.clientX,
                mouseY: e.clientY,
                elementX: element.offsetLeft,
                elementY: element.offsetTop
            };

            e.currentTarget.setPointerCapture(e.pointerId);
        };

        function handlePointerMove(e:any) {
            const drag = dragRef.current;
            const element = shapeRef.current;

            if (!drag || !element || drag.pointerId !== e.pointerId) {
                return;
            }

            const deltaX = e.clientX - drag.mouseX;
            const deltaY = e.clientY - drag.mouseY;

            element.style.left = `${drag.elementX + deltaX}px`;
            element.style.top = `${drag.elementY + deltaY}px`;
        };

        function handlePointerUp(e:any) {
            if (dragRef.current?.pointerId !== e.pointerId) return;

            dragRef.current = null;

            if (e.currentTarget.hasPointerCapture(e.pointerId)) {
                e.currentTarget.releasePointerCapture(e.pointerId);
            }
        };

        return (
            <div className='shape-container' 
                style={containerStyle}
                // ref={shapeRef}
                { ...inertia }
                // onPointerDown={(e:any) => handlePointerDown(e)}
                // onPointerMove={(e:any) => handlePointerMove(e)}
                // onPointerUp={(e:any) => handlePointerUp(e)}
                // onPointerCancel={handlePointerUp}
                // onLostPointerCapture={() => {
                //     dragRef.current = null;
                // }}
            >
                <div className={'animated-shape'} style={animationStyle}>
                { icon }
                </div>
            </div>
        )
    };

    return (
        <div className='absolute flex w-full h-full'
            style={{ pointerEvents: "none" }}
        >
            <div className='relative flex w-full h-full'>
                <Shape pos={{ left:35, right:null, top:0 }} scale={350.0} duration={20} rotation={12}
                    icon={<Squares2X2Icon className='flex w-full h-full' style={{color:shapeColor }} />}
                />

                <Shape pos={{ left:35, right:null, top:500 }} scale={150.0} offset={2} duration={13} rotation={-7}
                    icon={<Inventory2 className='flex min-w-full min-h-full' style={{color:shapeColor }} />}
                />

                <Shape pos={{ left:95, right:null, top:750 }} scale={150.0} offset={4} duration={16} rotation={-14}
                    icon={<DataObject className='flex min-w-full min-h-full' style={{color:shapeColor }} />}
                />

                <Shape pos={{ left:null, right:50, top:80 }} scale={230.0} offset={5} duration={18} rotation={8}
                    icon={<Memory className='flex min-w-full min-h-full' style={{color:shapeColor }} />}
                />

                <Shape pos={{ left:null, right:90, top:380 }} scale={150.0} offset={1} duration={16} rotation={8}
                    icon={<QueryStats className='flex min-w-full min-h-full' style={{color:shapeColor }} />}
                />

                <Shape pos={{ left:null, right:100, top:560 }} scale={320.0} offset={6} duration={12} rotation={-9}
                    icon={<Category className='flex min-w-full min-h-full' style={{color:shapeColor }} />}
                />

            </div>
        </div>
    )
};

// @ts-ignore
export function Background({ speed=0.3, smoke=false, dots=false, shapes=false }:{ speed?:number, smoke?:boolean, dots?:boolean, shapes?:boolean }) {
    const theme = useUIStore(s => s.theme);

    return (
        <>
            <GradFlow className="absolute flex w-full h-full transform-gpu "
                config={{
                    color1: theme?.type==='dark'? '#202020' : '#ffffff',
                    color2: theme?.type==='dark'? '#202020' : '#ffffff',
                    color3: theme?.type==='dark'? '#191919' : '#c4c4c4',
                    speed: 0.5,
                    scale: 2,
                    type: 'stripe',
                    noise: theme?.type==='dark' ? 1 : 0.2
                }}
            />

            { /* SMOKE */ }
            {
                smoke &&
                <GradFlow className={"absolute flex w-full h-full transform-gpu " +(theme?.type==='dark'? 'opacity-20' : 'opacity-20')}
                    config={{
                            color1: theme?.type==='dark'? '#000000' : '#ffffff',
                            color2: '#4e48d1',
                            color3: theme?.type==='dark'? '#000000' : '#ffffff',
                            speed: 0.5,
                            scale: 2,
                            type: 'smoke',
                            noise: 0.5
                        }}
                />
            }

            {
                dots &&
                <div className="bg-dots absolute flex w-full h-full transform-gpu" 
                    style={{ pointerEvents:"none" }}
                />
            }
        </>
    )
};