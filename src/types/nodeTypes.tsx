import { InputFieldSchema, OutputFieldSchema, type InputField, type OutputField } from "@/classes/ClassNode";
import { StoredNode } from "@/state";
import { z } from "zod";

const nodeSubmenus = {
    'input': {
        id: 'input',
        name:   'Input',
        subnodes: [ 'getInventory', 'getItem', 'inputString', 'inputInteger', 'inputFloat', 'inputFunction' ]
    },
    'output': {
        id: 'output',
        name: 'Output',
        subnodes: [ 'printConsole', 'sendToSlot', 'visualiser' ]
    },
    'maths': {
        id: 'maths',
        name: 'Maths',
        subnodes: [ 'add', 'subtract', 'multiply', 'divide', 'ceiling', 'floor', 'absolute' ]
    },
    'string': {
        id: 'string',
        name: 'String',
        subnodes: [ 'concatenate', 'toUpper', 'toLower', 'capitalize', 'substring' ]
    },
    'array': {
        id: 'array',
        name: 'Array',
        subnodes: [ 'indexArray' ]
    },
    'sql': {
        id: 'sql',
        name: 'SQL',
        subnodes: [ 'whereQuery', 'joinTable' ]
    }
};

// ORDER OF CALCULATION
// WHEN NODE IS CHANGED IT IS MARKED AS DIRTY (dirty = true)
// for that node we run through the fields and find any outputs
// Then we recalculate the outputs based on the changed value
// Then we run through the connections on each output


export { nodeSubmenus };