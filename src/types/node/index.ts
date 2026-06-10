import { z } from "zod";

import type { StoredNode } from "@/state";
import { InputFieldSchema, OutputFieldSchema } from "@/classes/ClassNode";

import { inputNodeTypes } from "./inputNodeTypes";
import { mathNodeTypes, mathCompareNodeTypes, mathRoundNodeTypes, mathTrigNodeTypes } from "./mathNodeTypes";
import { vectorMathNodeTypes } from "./vectorMathNodeTypes";
import { convertorNodeTypes } from "./convertorNodeTypes";
import { stringNodeTypes } from "./stringNodeTypes";
import { colorNodeTypes } from "./colorNodeTypes";
import { arrayNodeTypes } from "./arrayNodeTypes";
import { tableNodeTypes } from "./tableNodeTypes";
import { jsonNodeTypes } from "./jsonNodeTypes";
import { layoutNodeTypes } from "./layoutNodeTypes";
import { outputNodeTypes } from "./outputNodeTypes";
import { debugNodeTypes } from "./debugNodeTypes";

export const NodeTemplateSchema = z.object({
    defaultName: z.string().optional().default(''),
    operation: z.string(),
    nodeType: z.string(),
    inputs: z.array(InputFieldSchema),
    outputs: z.array(OutputFieldSchema),
    tooltip: z.string().nullable().optional(),
    dirty: z.boolean().default(false).optional()
});
export type NodeTemplate = z.infer<typeof NodeTemplateSchema>

export function getSocketId() {
    return crypto.randomUUID();
    return null;
};

interface pos {
    x:number,
    y:number
};

const allNodeTypes:Record<string, () => Record<string, NodeTemplate>> = {
    'input': inputNodeTypes,

    'math': mathNodeTypes,
    'mathCompare': mathCompareNodeTypes,
    'mathRound': mathRoundNodeTypes,
    'mathTrig': mathTrigNodeTypes,
    'vectorMath': vectorMathNodeTypes,

    'convertor': convertorNodeTypes,

    'string': stringNodeTypes,
    'color': colorNodeTypes,
    'array': arrayNodeTypes,
    'table': tableNodeTypes,
    'json': jsonNodeTypes,

    'output': outputNodeTypes,
    'debug': debugNodeTypes
};

function getNodeTemplate(nodeId:string, operation:string, nodeType:string, position?:pos, name?:string|null):StoredNode|null {
    if (!operation || !Object.keys(allNodeTypes).includes(operation) || !nodeType) return null;

    let newNode:StoredNode = { 
        id: nodeId,
        name: name ?? null,
        operation,
        nodeType,
        position: position ?? { x:0, y:0 },
        deps: new Set(),
        inputs: [],
        outputs: [],
        dirty: false
    };

    const nodeTypes = allNodeTypes[operation]();

    if (!nodeTypes || !Object.keys(nodeTypes).includes(nodeType)) return null;

    const nodeTemplate = nodeTypes[nodeType];

    if (!nodeTemplate) return null;

    newNode = { ...newNode, ...nodeTemplate };
    if (!name) newNode.name = nodeTemplate.defaultName;

    return newNode;
};



export {
    inputNodeTypes,
    mathNodeTypes, mathCompareNodeTypes, mathRoundNodeTypes, mathTrigNodeTypes,
    vectorMathNodeTypes,
    convertorNodeTypes,

    stringNodeTypes,
    colorNodeTypes,
    arrayNodeTypes,
    tableNodeTypes,
    jsonNodeTypes,

    layoutNodeTypes,
    outputNodeTypes,
    debugNodeTypes,

    getNodeTemplate
};