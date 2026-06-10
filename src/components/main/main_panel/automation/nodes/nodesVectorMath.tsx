import { useState } from "react";

// COMPONENTS
import { Field } from './'
import { colStyling, rowStyling, pStyling } from "./style";

export function NodeVectorMath({ nodeId, nodeType }:{
    nodeId:string,
    nodeType:string
}):React.JSX.Element {
    const [selectedOption, setSelectedOption] = useState<string|null>(nodeType)

    return (
        <div className={colStyling}>
            { getVectorMathComponent(selectedOption, nodeId) }
        </div>
    );
};

function getVectorMathComponent(option:string|null, nodeId:string|null):React.JSX.Element {
    switch (option) {
        case 'add':
            return <></>
        case 'subtract':
            return <></>
        case 'multiply':
            return <></>
        case 'divide':
            return <></>
        default:
            return <></>
    };
};