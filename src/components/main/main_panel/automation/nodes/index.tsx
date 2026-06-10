import { memo, useContext, type ActionDispatch } from 'react';
import { Node as NodeClass } from '../../../../../classes/ClassNode.tsx';
import { useNodesStore, type StoredNode } from '@/state';

export type SetNode = (nodeId:string, Node:NodeClass) => void

export interface Error {
    msg:string
};

// COMPONENTS
import { NodeFromTemplate } from './createNode.tsx';
import Draggable from './draggable.tsx';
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
    NodeInputJson 
} from './input';

import { NodeDebugging, NodeDebugLinks, NodeDebugNodes, NodeDebugSockets } from './nodesDebug.tsx';
import { NodeOutputWorkflow, NodeOutputInventory, NodeOutputItem, NodeOutputNewItem, NodeOutputLog } from './output';
import { NodeUtility } from './nodesUtility.tsx';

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
                    return <></>
                case 'inputTable':
                    return <NodeInputTable nodeId={nodeId} node={node} />;
                case 'inputJson':
                    return <NodeInputJson nodeId={nodeId} node={node} />;        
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
                    return <NodeOutputWorkflow nodeId={nodeId} node={node} />
                case 'outputInventory':
                    return <NodeOutputInventory nodeId={nodeId} node={node} />
                case 'outputItem':
                    return <NodeOutputItem nodeId={nodeId} node={node} />
                case 'outputNewItem':
                    return <NodeOutputNewItem nodeId={nodeId} node={node} />
                case 'outputLog':
                    return <NodeOutputLog nodeId={nodeId} node={node} />
                default:
                    return <NodeFromTemplate nodeId={nodeId} node={node} />
            }
        case 'utility':
            switch (node.nodeType) {
                default:
                    return <NodeFromTemplate nodeId={nodeId} node={node} />
            }
        case 'debug':
            switch (node.nodeType) {
                case 'debugging':
                    return <NodeDebugging nodeId={nodeId} />
                case 'debugNodes':
                    return <NodeDebugNodes nodeId={nodeId} />
                case 'debugLinks':
                    return <NodeDebugLinks nodeId={nodeId} />
                case 'debugSockets':
                    return <NodeDebugSockets nodeId={nodeId} />                
            }
            break;
        case 'custom':
            return <></>
    };

    return <></>;
});

export { 
    Draggable,
    Node,
    Field,
    GetNode,
};