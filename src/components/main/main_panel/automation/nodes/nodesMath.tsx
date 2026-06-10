// IMPORTS
import { useState, type Dispatch, type SetStateAction } from "react";

// COMPONENTS
import { Tooltip } from "react-tooltip";
import { Field } from './'
import { bodyStyling, colStyling, rowStyling, pStyling,
    NodeTag
} from "./style";

import { ChevronDownIcon, ChevronRightIcon } from "@heroicons/react/24/outline";
import type { StoredNode } from "@/state";

export function NodeMath({ nodeId, node, nodeType }:{
    nodeId:string,
    node:StoredNode,
    nodeType:string
}) {
    const [error, setError] = useState<any | null>(null)

    const [selectedOption, setSelectedOption] = useState<string>(nodeType);

    return (
        <div className={bodyStyling}>
            { !error? getMathComponent(selectedOption, nodeId, node, setError)
                :<></> 
            }
        </div>
    );
};

function getMathComponent(option:string, nodeId:string, node:StoredNode, setError:Dispatch<SetStateAction<any>>) {
    switch (option) {
        case 'mathAdd':
            return <MathAdd nodeId={nodeId} node={node} setError={setError}/>;
        case 'mathSubtract':
            return <MathSubtract nodeId={nodeId} node={node} setError={setError} />;
        case 'mathMultiply':
            return <MathMultiply nodeId={nodeId} node={node} setError={setError} />;
        case 'mathDivide':
            return <MathDivide nodeId={nodeId} node={node} setError={setError} />;
        case 'mathAbs':
            return <MathAbs nodeId={nodeId} node={node} setError={setError} />;
        case 'mathPow':
            return <MathPow nodeId={nodeId} node={node} setError={setError} />;
        case 'mathSqrt':
            return <MathSqrt nodeId={nodeId} node={node} setError={setError} />;
        case 'mathInvSqrt':
            return <MathInvSqrt nodeId={nodeId} node={node} setError={setError} />;
        case 'mathLog':
            return <MathLog nodeId={nodeId} node={node} setError={setError} />;
        case 'mathExp':
            return <MathExp nodeId={nodeId} node={node} setError={setError} />;
        case 'mathMin':
            return <MathMin nodeId={nodeId} node={node} setError={setError} />;
        case 'mathMax':
            return <MathMax nodeId={nodeId} node={node} setError={setError} />;
        case 'mathLThan':
            return <MathLThan nodeId={nodeId} node={node} setError={setError} />;
        case 'mathGThan':
            return <MathGThan nodeId={nodeId} node={node} setError={setError} />;
        case 'mathCeil':
            return <MathCeil nodeId={nodeId} node={node} setError={setError}  />;
        case 'mathFloor':
            return <MathFloor nodeId={nodeId} node={node} setError={setError}  />;
        case 'mathRound':
            return <MathRound nodeId={nodeId} node={node} setError={setError}  />;
        case 'mathStep':
            return <MathStep nodeId={nodeId} node={node} setError={setError}  />;
        case 'mathFract':
            return <MathFract nodeId={nodeId} node={node} setError={setError}  />;
        case 'mathMod':
            return <MathMod nodeId={nodeId} node={node} setError={setError}  />;
    };
};


function MathAdd({ nodeId, node, setError }:{
    nodeId:string,
    node:StoredNode,
    setError:Dispatch<SetStateAction<any>>
}):React.JSX.Element {
    return (
        <div className={colStyling}>
            <Field nodeId={nodeId} idx={0} inputType={0} field={node.inputs[0]} />
            <Field nodeId={nodeId} idx={1} inputType={0} field={node.inputs[1]} />
            <Field nodeId={nodeId} idx={0} inputType={1} field={node.outputs[1]} />
        </div>
    );
};

function MathSubtract({ nodeId, node, setError }:{
    nodeId:string,
    node:StoredNode,
    setError:Dispatch<SetStateAction<any>>
}):React.JSX.Element {
    return (
        <div className={colStyling}>
            <Field nodeId={nodeId} idx={0} inputType={0} field={node.inputs[0]} />
            <Field nodeId={nodeId} idx={1} inputType={0} field={node.inputs[1]} />
            <Field nodeId={nodeId} idx={0} inputType={1} field={node.outputs[1]} />
        </div>
    );
};

function MathMultiply({ nodeId, node, setError }:{
    nodeId:string,
    node:StoredNode,
    setError:Dispatch<SetStateAction<any>>
}):React.JSX.Element {
    return (
        <div className={colStyling}>
            <Field nodeId={nodeId} idx={0} inputType={0} field={node.inputs[0]} />
            <Field nodeId={nodeId} idx={1} inputType={0} field={node.inputs[1]} />
            <Field nodeId={nodeId} idx={0} inputType={1} field={node.outputs[0]} />
        </div>
    );
};

function MathDivide({ nodeId, node, setError }:{
    nodeId:string,
    node:StoredNode,
    setError:Dispatch<SetStateAction<any>>
}):React.JSX.Element {
    return (
        <div className={colStyling}>
            <Field nodeId={nodeId} idx={0} inputType={0} field={node.inputs[0]} />
            <Field nodeId={nodeId} idx={1} inputType={0} field={node.inputs[1]} />
            <Field nodeId={nodeId} idx={0} inputType={1} field={node.outputs[1]} />
        </div>
    );
};

function MathAbs({ nodeId, node, setError }:{
    nodeId:string,
    node:StoredNode,
    setError:Dispatch<SetStateAction<any>>
}):React.JSX.Element {
    return (
        <div className={colStyling}>
            <Field nodeId={nodeId} idx={0} inputType={0} field={node.inputs[0]} />
            <Field nodeId={nodeId} idx={0} inputType={1} field={node.outputs[0]} />
        </div>
    );
};

function MathPow({ nodeId, node, setError }:{
    nodeId:string,
    node:StoredNode,
    setError:Dispatch<SetStateAction<any>>
}):React.JSX.Element {
    return (
        <div className={colStyling}>
            <Field nodeId={nodeId} idx={0} inputType={0} field={node.inputs[0]} />
            <Field nodeId={nodeId} idx={1} inputType={0} field={node.inputs[1]} />
            <Field nodeId={nodeId} idx={0} inputType={1} field={node.outputs[1]} />     
        </div>
    );
};

function MathSqrt({ nodeId, node, setError }:{
    nodeId:string,
    node:StoredNode,
    setError:Dispatch<SetStateAction<any>>
}):React.JSX.Element {
    return (
        <div className={colStyling}>
            <Field nodeId={nodeId} idx={0} inputType={0} field={node.inputs[0]} />
            <Field nodeId={nodeId} idx={0} inputType={1} field={node.outputs[0]} />     
        </div>
    );
};

function MathInvSqrt({ nodeId, node, setError }:{
    nodeId:string,
    node:StoredNode,
    setError:Dispatch<SetStateAction<any>>
}):React.JSX.Element {
    return (
        <div className={colStyling}>
            <Field nodeId={nodeId} idx={0} inputType={0} field={node.inputs[0]} />
            <Field nodeId={nodeId} idx={0} inputType={1} field={node.outputs[0]} />     
        </div>
    );
};

function MathLog({ nodeId, node, setError }:{
    nodeId:string,
    node:StoredNode,
    setError:Dispatch<SetStateAction<any>>
}):React.JSX.Element {
    return (
        <div className={colStyling}>
            <Field nodeId={nodeId} idx={0} inputType={0} field={node.inputs[0]} />
            <Field nodeId={nodeId} idx={1} inputType={0} field={node.inputs[1]} />
            <Field nodeId={nodeId} idx={0} inputType={1} field={node.outputs[1]} />     
        </div>
    );
};

function MathExp({ nodeId, node, setError }:{
    nodeId:string,
    node:StoredNode,
    setError:Dispatch<SetStateAction<any>>
}):React.JSX.Element {
    return (
        <div className={colStyling}>
            <Field nodeId={nodeId} idx={0} inputType={0} field={node.inputs[0]} />
            <Field nodeId={nodeId} idx={0} inputType={1} field={node.outputs[0]} />     
        </div>
    );
};

function MathMin({ nodeId, node, setError }:{
    nodeId:string,
    node:StoredNode,
    setError:Dispatch<SetStateAction<any>>
}):React.JSX.Element {
    return (
        <div className={colStyling}>
            <Field nodeId={nodeId} idx={0} inputType={0} field={node.inputs[0]} />
            <Field nodeId={nodeId} idx={1} inputType={0} field={node.inputs[1]} />
            <Field nodeId={nodeId} idx={0} inputType={1} field={node.outputs[1]} />     
        </div>
    );
};

function MathMax({ nodeId, node, setError }:{
    nodeId:string,
    node:StoredNode,
    setError:Dispatch<SetStateAction<any>>
}):React.JSX.Element {
    return (
        <div className={colStyling}>
            <Field nodeId={nodeId} idx={0} inputType={0} field={node.inputs[0]} />
            <Field nodeId={nodeId} idx={1} inputType={0} field={node.inputs[1]} />
            <Field nodeId={nodeId} idx={0} inputType={1} field={node.outputs[1]} />     
        </div>
    );
};

function MathLThan({ nodeId, node, setError }:{
    nodeId:string,
    node:StoredNode,
    setError:Dispatch<SetStateAction<any>>
}):React.JSX.Element {
    return (
        <div className={colStyling}>
            <Field nodeId={nodeId} idx={0} inputType={0} field={node.inputs[0]} />
            <Field nodeId={nodeId} idx={1} inputType={0} field={node.inputs[1]} />
            <Field nodeId={nodeId} idx={0} inputType={1} field={node.outputs[1]} />     
        </div>
    );
};

function MathGThan({ nodeId, node, setError }:{
    nodeId:string,
    node:StoredNode,
    setError:Dispatch<SetStateAction<any>>
}):React.JSX.Element {
    return (
        <div className={colStyling}>
            <Field nodeId={nodeId} idx={0} inputType={0} field={node.inputs[0]} />
            <Field nodeId={nodeId} idx={1} inputType={0} field={node.inputs[1]} />
            <Field nodeId={nodeId} idx={0} inputType={1} field={node.outputs[1]} />     
        </div>
    );
};

function MathCeil({ nodeId, node, setError }:{
    nodeId:string,
    node:StoredNode,
    setError:Dispatch<SetStateAction<any>>
}):React.JSX.Element {
    return (
        <div className={colStyling}>
            <Field nodeId={nodeId} idx={0} inputType={0} field={node.inputs[0]} />
            <Field nodeId={nodeId} idx={0} inputType={1} field={node.outputs[0]} />     
        </div>
    );
};

function MathFloor({ nodeId, node, setError }:{
    nodeId:string,
    node:StoredNode,
    setError:Dispatch<SetStateAction<any>>
}):React.JSX.Element {
    return (
        <div className={colStyling}>
            <Field nodeId={nodeId} idx={0} inputType={0} field={node.inputs[0]} />
            <Field nodeId={nodeId} idx={0} inputType={1} field={node.outputs[0]} />     
        </div>
    );
};

function MathRound({ nodeId, node, setError }:{
    nodeId:string,
    node:StoredNode,
    setError:Dispatch<SetStateAction<any>>
}):React.JSX.Element {
    return (
        <div className={colStyling}>
            <Field nodeId={nodeId} idx={0} inputType={0} field={node.inputs[0]} />
            <Field nodeId={nodeId} idx={0} inputType={1} field={node.outputs[0]} />     
        </div>
    );
};

function MathStep({ nodeId, node, setError }:{
    nodeId:string,
    node:StoredNode,
    setError:Dispatch<SetStateAction<any>>
}):React.JSX.Element {
    return (
        <div className={colStyling}>
            <Field nodeId={nodeId} idx={0} inputType={0} field={node.inputs[0]} />
            <Field nodeId={nodeId} idx={1} inputType={0} field={node.inputs[1]} />
            <Field nodeId={nodeId} idx={0} inputType={1} field={node.outputs[1]} />     
        </div>
    );
};

function MathFract({ nodeId, node, setError }:{
    nodeId:string,
    node:StoredNode,
    setError:Dispatch<SetStateAction<any>>
}):React.JSX.Element {
    return (
        <div className={colStyling}>
            <Field nodeId={nodeId} idx={0} inputType={0} field={node.inputs[0]} />
            <Field nodeId={nodeId} idx={0} inputType={1} field={node.outputs[0]} />     
        </div>
    );
};

function MathMod({ nodeId, node, setError }:{
    nodeId:string,
    node:StoredNode
    setError:Dispatch<SetStateAction<any>>
}):React.JSX.Element {
    return (
        <div className={colStyling}>
            <Field nodeId={nodeId} idx={0} inputType={0} field={node.inputs[0]} />
            <Field nodeId={nodeId} idx={1} inputType={0} field={node.inputs[1]} />
            <Field nodeId={nodeId} idx={0} inputType={1} field={node.outputs[1]} />     
        </div>
    );
};