import { useContext, useEffect, useState, type Dispatch, type SetStateAction } from "react";

import type { Node as NodeClass } from "../../../../../classes";

import { stringNodeTypes } from "@/types/node";

import { bodyStyling, colStyling, entryStyling, selectedStyling } from '@/components/style/menuStyling';

function StringOption({ id, option='add', selectedOption, setSelectedOption }:{
    nodeId:string,
    option:string,
    selectedOption:string|null,
    setSelectedOption:Dispatch<SetStateAction<string|null>>
}):React.JSX.Element {
    return (
        <div className={selectedStyling(option, selectedOption)}
            onClick={(e:any) => { 
                setSelectedOption(option);
            }}
        >
            <p className='flex w-full h-full whitest text-xs items-center px-1'>{ stringNodeTypes[option].defaultName }</p>
        </div>
    )
};

function StringOptionsMenu({ idx, node, ref, menu, isOpen }:{
    idx:number,
    node:Node,
    ref:any | null,
    menu:any,
    isOpen:boolean
}):React.JSX.Element {
    const [selectedOption, setSelectedOption] = useState<string>(node.nodeType ?? 'length')

    useEffect(() => {
        setSelectedOption(node.nodeType ?? 'length')
    }, [node])

    return (
        <div className={bodyStyling}
            style={{ display: isOpen? 'block' : 'none', ...menu.floatingStyles}}
            {...menu.getFloatingProps()}
            ref={ref}
        >
            { /* STRING METHODS */ }
            <div className={colStyling}>
                { ['length', 'capitalize', 'toLower', 'toUpper', 'substr', 'replace'].map((key:string) =>
                    <StringOption idx={idx} 
                        option={key} 
                        selectedOption={selectedOption} 
                        setSelectedOption={setSelectedOption}/>
                )}
            </div>

            { /* STRING SEARCH */ }
            <div className={colStyling}>
                { ['search', 'includes', 'indexOf', 'lastIndexOf'].map((key:string) =>
                    <StringOption idx={idx} 
                        option={key} 
                        selectedOption={selectedOption} 
                        setSelectedOption={setSelectedOption}/>
                )}
            </div>

            { /*  */ }
            <div className={colStyling}>
                { [].map((key:string) => 
                    <StringOption idx={idx} 
                        option={key} 
                        selectedOption={selectedOption} 
                        setSelectedOption={setSelectedOption}/>
                )}
            </div>
        </div>
    )
};

export default StringOptionsMenu