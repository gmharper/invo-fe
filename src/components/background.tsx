import { useEffect, useState } from "react";

import GradFlow from "gradflow";
import { Squares2X2Icon } from "@heroicons/react/24/outline";
import { Category, Inventory2, DataObject, Memory, QueryStats } from "@mui/icons-material";

import { useUIStore } from "@/state";

export function Shapes() {
    const theme = useUIStore(s => s.theme);

    const [shapeColor, setShapeColor] = useState<string>('#0f0d1d');

    useEffect(() => {
        if (theme?.type==='dark') setShapeColor('#c9c9c9')
        else setShapeColor('#010101')
    }, [theme?.type]);

    return (
        <div className='absolute flex w-full h-[1000px]'
            style={{ backgroundColor:"transparent" }}
        >
            <div className='flex w-full h-full'>
                <Squares2X2Icon className='absolute top-0 -left-35 w-[550px] h-[550px] origin-center rotate-12 opacity-100 3xl:opacity-100'
                    style={{ color:shapeColor }}
                />

                <Inventory2 className='absolute top-8/15 left-13 min-w-[150px] min-h-[150px] -rotate-7'
                    style={{ color:shapeColor }}
                />

                <DataObject className='absolute bottom-0 left-15 min-w-[300px] min-h-[300px] -rotate-14'
                    style={{ color:shapeColor }}
                />

                <Memory className='absolute top-20 -right-0 min-w-[300px] min-h-[300px] rotate-8 opacity-0 md:opacity-100'
                    style={{ color:shapeColor }}
                />

                <QueryStats className='absolute top-7/19 right-13 min-w-[200px] min-h-[200px]'
                    style={{ color:shapeColor }}
                />

                <Category className='absolute bottom-15 right-8 min-w-100 min-h-100 -rotate-9 opacity-0 md:opacity-100' 
                    style={{ color:shapeColor }}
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