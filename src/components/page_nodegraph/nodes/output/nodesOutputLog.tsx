import type { StoredNode } from "@/state";

import { evaluateNode } from "../evaluate/evaluate";

// COMPONENTS
import { Field } from "../fields";

import { colStyling, rowStyling } from "../style";

function NodeOutputLog({ nodeId, node }:{
    nodeId:string,
    node:StoredNode
}) {
    function onPress():void {
        if (!node) return console.log('This node has no associated node resource!');
        if (!node.hasOwnProperty('inputs') || !node.inputs || node.inputs.length <= 0 || !node.inputs[0]) return console.log('This node has no inputs!');
        if (!node.inputs[0].hasOwnProperty('inputNode') || !node.inputs[0].hasOwnProperty('inputIdx')) return console.log('This node has no inputs!');
        if (!node.inputs[0].inputNode || node.inputs[0].inputIdx===null) return console.log('This node has no input link!');

        const valueP = evaluateNode(node.inputs[0].inputNode, node.inputs[0].inputIdx)

        Promise.resolve(valueP)
        .then((value) => {
            return value
        });
    };

    return (
        <div className={colStyling}>
            <div className={rowStyling}>
                <Field nodeId={nodeId} idx={0} inputType={0} field={node.inputs[0]} fn={onPress} useSocket={true}/>
            </div>
        </div>
    )
};

export default NodeOutputLog