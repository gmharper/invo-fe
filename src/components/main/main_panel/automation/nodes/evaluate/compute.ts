import { type StoredNode } from "@/state";

import { computeInput } from "./computeInput";
import { computeConvertor } from "./computeConvertor";
import { computeMath, computeMathCompare, computeMathRound, computeMathTrig } from "./computeMath";
import { computeVectorMath } from "./computeVectorMath";
import { computeString } from "./computeString";
import { computeArray } from "./computeArray";
import { computeTable } from "./computeTable";
import { computeOutput } from "./computeOutput";

export function getCompute(node:StoredNode, outputIdx:number):unknown|null {
    if (!node || outputIdx===null || outputIdx===undefined) return null;

    switch (node.operation) {
        case 'input':
            return computeInput(node, outputIdx)

        case 'convertor':
            return computeConvertor(node, outputIdx)

        case 'math':
            return computeMath(node, outputIdx)
        case 'mathCompute':
            return computeMathCompare(node, outputIdx)
        case 'mathRound':
            return computeMathRound(node, outputIdx)
        case 'mathTrig':
            return computeMathTrig(node, outputIdx)
        case 'vectorMath':
            return computeVectorMath(node, outputIdx)

        case 'string':
            return computeString(node, outputIdx)
        case 'array':
            return computeArray(node, outputIdx)
        case 'table':
            return computeTable(node, outputIdx)

        case 'output':
            return computeOutput(node, outputIdx)
        default:
            return null
    };
};