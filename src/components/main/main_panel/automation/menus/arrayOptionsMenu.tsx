import { useContext, useEffect, useState, type Dispatch, type SetStateAction } from "react";

import type { Node } from '../../../../../classes/'

import { arrayNodes } from "../nodes/nodesArray";

import { bodyStyling, colStyling, entryStyling, selectedStyling } from '@/components/style/menuStyling';

function ArrayOption({ nodeId, option='add' }:{
    nodeId:string,
    option:string,
}):React.JSX.Element {
    const selectedOption=''

    return (
        <div className={selectedStyling(option, selectedOption)}
            onClick={(e:any) => { 
                //setSelectedOption(option);
            }}
        >
            <p className='flex w-full h-full whitest text-xs items-center px-1'>{ arrayNodes[option].name }</p>
        </div>
    )
};

function ArrayOptionsMenu({ nodeId, ref, menu, isOpen }:{
    nodeId:string,
    ref:any | null,
    menu:any,
    isOpen:boolean
}):React.JSX.Element {
    return (
        <div className={bodyStyling}
            style={{ display: isOpen? 'block' : 'none', ...menu.floatingStyles}}
            {...menu.getFloatingProps()}
            ref={ref}
        >
            { /*  */ }
            <div className={colStyling}>
                { [].map((key:string) =>
                    <ArrayOption nodeId={nodeId} option={key} />
                )}
            </div>

            { /* ARRAY SEARCH */ }
            <div className={colStyling}>
                { [].map((key:string) =>
                    <ArrayOption nodeId={nodeId} option={key} />
                )}
            </div>

            { /* ARRAY METHODS */ }
            <div className={colStyling}>
                { [].map((key:string) => 
                    <ArrayOption nodeId={nodeId} option={key} />
                )}
            </div>
        </div>
    )
};

export default ArrayOptionsMenu