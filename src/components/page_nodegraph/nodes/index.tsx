import { memo } from 'react';
import { type StoredNode } from '@/state';

export type SetNode = (nodeId:string, Node:any) => void

export interface Error {
    msg:string
};

// COMPONENTS
import { NodeFromTemplate } from './createNode.tsx';
import Node from './node.tsx'
import Field from './fields/field.tsx';

import { 
    NodeInputWorkflow, 
    NodeInputInventory,
    NodeInputItem,
    NodeInputString, 
    NodeInputNumber, 
    NodeInputVector, 
    NodeInputPrimitive,
    NodeInputTable, 
    NodeInputJson,
    NodeInputArray,
    NodeInputGroup,
    NodeInputUrl
} from './input';

import { 
    NodeOutputWorkflow, 
    NodeOutputInventory, 
    NodeOutputItem, 
    NodeOutputNewItem, 
    NodeOutputLog, 
    NodeOutputGroup,
    NodeOutput
} from './output';

import NodeGroup from './nodeGroup.tsx';
import { NodeDebugging, NodeDebugLinks, NodeDebugNodes, NodeDebugSockets } from './nodesDebug.tsx';
import { NodeUtility } from './nodesUtility.tsx';
import { NodeInputColor } from './input/nodesInput.tsx';

// Nodes that require unique builds:
    // inputInventory
    // inputItem
    // all debug nodes
    // custom nodes

// If node requires unique build -> point to specific react component
// If not create node using node template or saved node with createNode.tsx

const GetNode = memo(function getNode({ nodeId, node }:{
    nodeId:string,
    node:StoredNode|null|undefined
}):React.JSX.Element {
    if (!nodeId || !node) return <></>

    switch (node.operation) {
        case 'input':
            switch (node.nodeType) {
                // INPUTS
                case 'inputWorkflow':
                    return <NodeInputWorkflow nodeId={nodeId} node={node} />;
                case 'inputInventory':
                    return <NodeInputInventory nodeId={nodeId} node={node} />;
                case 'inputItem':
                    return <NodeInputItem nodeId={nodeId} node={node} />;
                case 'inputString':
                    return <NodeInputString nodeId={nodeId} node={node} />;
                case 'inputNumber':
                    return <NodeInputNumber nodeId={nodeId} node={node} />;
                case 'inputVector':
                    return <NodeInputVector nodeId={nodeId} node={node} />;
                case 'inputSeed':
                    return <></>
                case 'inputPrimitive':
                    return <NodeInputPrimitive nodeId={nodeId} node={node} />
                case 'inputColor':
                    return <NodeInputColor nodeId={nodeId} node={node} />
                case 'inputTable':
                    return <NodeInputTable nodeId={nodeId} node={node} />;
                case 'inputJson':
                    return <NodeInputJson nodeId={nodeId} node={node} />;
                case 'inputGroup':
                    return <NodeInputGroup nodeId={nodeId} node={node} />; 
                case 'inputUrl':
                    return <NodeInputUrl nodeId={nodeId} node={node} />;
            }
            break;

        case 'math':
            return <NodeFromTemplate nodeId={nodeId} node={node} />
        case 'mathCompare':
            return <NodeFromTemplate nodeId={nodeId} node={node} />
        case 'mathRound':
            return <NodeFromTemplate nodeId={nodeId} node={node} />
        case 'mathTrig':
            return <NodeFromTemplate nodeId={nodeId} node={node} />

        case 'vectorMath':
            switch (node.nodeType) {
                default:
                    return <NodeFromTemplate nodeId={nodeId} node={node} />
            }
        
        case 'chat':
            switch (node.nodeType) {
                default:
                    return <NodeFromTemplate nodeId={nodeId} node={node} />
            }

        case 'convertor':
            switch (node.nodeType) {
                default:
                    return <NodeFromTemplate nodeId={nodeId} node={node} />
            }
        case 'string':
            switch (node.nodeType) {
                default:
                    return <NodeFromTemplate nodeId={nodeId} node={node} />
            }
        case 'array':
            switch (node.nodeType) {
                default:
                    return <NodeFromTemplate nodeId={nodeId} node={node} />
            }
        case 'table':
            return <></>
        case 'json':
            return <></>

        case 'output':
            switch (node.nodeType) {
                case 'outputWorkflow':
                    return <NodeOutputWorkflow nodeId={nodeId} node={node} />;
                case 'outputInventory':
                    return <NodeOutputInventory nodeId={nodeId} node={node} />;
                case 'outputItem':
                    return <NodeOutputItem nodeId={nodeId} node={node} />;
                case 'outputNewItem':
                    return <NodeOutputNewItem nodeId={nodeId} node={node} />;
                case 'outputLog':
                    return <NodeOutputLog nodeId={nodeId} node={node} />;
                case 'outputGroup':
                    return <NodeOutputGroup nodeId={nodeId} node={node} />;
                case 'output':
                    return <NodeOutput nodeId={nodeId} node={node} />;
                default:
                    return <NodeFromTemplate nodeId={nodeId} node={node} />;
            }
        case 'utility':
            switch (node.nodeType) {
                default:
                    return <NodeFromTemplate nodeId={nodeId} node={node} />
            }
        case 'debug':
            switch (node.nodeType) {
                case 'debugging':
                    return <NodeDebugging nodeId={nodeId} node={node} />;
                case 'debugNodes':
                    return <NodeDebugNodes nodeId={nodeId} node={node} />;
                case 'debugLinks':
                    return <NodeDebugLinks nodeId={nodeId} node={node} />;
                case 'debugSockets':
                    return <NodeDebugSockets nodeId={nodeId} node={node} />;               
            }
            break;
        case 'group':
            return <NodeGroup nodeId={nodeId} node={node} />
        case 'custom':
            return <NodeFromTemplate nodeId={nodeId} node={node} />
    };

    return <></>;
});

export { 
    Node,
    Field,
    GetNode,
};