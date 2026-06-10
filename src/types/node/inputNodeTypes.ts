import { type NodeTemplate, getSocketId } from ".";

export type InputNodeTypes = {
    'inputWorkflow': NodeTemplate,
    'inputInventory': NodeTemplate,
    'inputItem': NodeTemplate,
    'inputArray': NodeTemplate,
    'inputString': NodeTemplate,
    'inputNumber': NodeTemplate,
    'inputVector': NodeTemplate,
    'inputSeed': NodeTemplate,
    'inputPrimitive': NodeTemplate,
    'inputColor': NodeTemplate,
    'inputTable': NodeTemplate,
    'inputJson': NodeTemplate
};

export function inputNodeTypes():InputNodeTypes {
    return {
        'inputWorkflow': { 
            defaultName: 'Workflow',
            operation: 'input',
            nodeType: 'inputWorkflow',
            inputs: [],
            outputs: [
                { name:'Input', type:'any', value: null, connections: new Set(), evaluate: null, socket: crypto.randomUUID() }
            ],
            tooltip: ''
        },

        'inputInventory': { 
            defaultName: 'Inventory',
            operation: 'input',
            nodeType: 'inputInventory',
            inputs: [
                { name:'Inventory', type:'string', value: '', inputNode:null, inputIdx:null, inputLink:null, socket: getSocketId() }
            ],
            outputs: [
                { name:'Slots', type:'array', value: '', connections: new Set(), evaluate: null, socket: crypto.randomUUID() }
            ],
            tooltip: ''
        },

        'inputItem':  { 
            defaultName: 'Item',
            operation: 'input',
            nodeType: 'inputItem',
            inputs: [
                { name:'Item', type:'string', value: '', inputNode:null, inputIdx:null, inputLink:null, socket: getSocketId() }
            ],
            outputs: [
                { name:'Body', type:'string', value: '', connections: new Set(), evaluate: null, socket: getSocketId() },
                { name:'Table', type:'array', value: [], connections: new Set(), evaluate: null, socket: getSocketId() },
                { name:'Json', type:'json', value: {}, connections: new Set(), evaluate:null, socket: getSocketId() }
            ],
            tooltip: ''
        },

        'inputArray': {
            defaultName: 'Array',
            operation: 'input',
            nodeType: 'inputArray',
            inputs: [],
            outputs: [
                { name:'Array', type:'array', value: '', connections: new Set(), evaluate: null, socket: getSocketId() }
            ],
            tooltip: ''
        },

        'inputString':  {
            defaultName: 'String',
            operation: 'input',
            nodeType: 'inputString',
            inputs: [],
            outputs: [
                { name:'String', type:'string', value: '', connections: new Set(), evaluate: null, socket: getSocketId() }
            ],
            tooltip: ''
        },

        'inputNumber': {
            defaultName: 'Number',
            operation: 'input',
            nodeType: 'inputNumber',
            inputs: [],
            outputs: [
                { name:'Number', type:'number', value: 0, connections: new Set(), evaluate: null, socket: getSocketId() }
            ],
            tooltip: ''
        },

        'inputVector': {
            defaultName: 'Vector',
            operation: 'input',
            nodeType: 'inputVector',
            inputs: [],
            outputs: [
                { name:'Vector', type:'vector', value: [0, 0, 0], connections: new Set(), evaluate: null, socket: getSocketId() }
            ],
            tooltip: ''
        },

        'inputSeed': {
            defaultName: 'Random Seed',
            operation: 'input',
            nodeType: 'inputSeed',
            inputs: [],
            outputs: [
                { name:'Random Seed', type:'number', value: 0, connections: new Set(), evaluate: null, socket: getSocketId() }
            ],
            tooltip: ''
        },

        'inputPrimitive': {
            defaultName: 'Primitive',
            operation: 'input',
            nodeType: 'inputPrimitive',
            inputs: [],
            outputs: [
                { name:'Primitive', type:'number', value: Math.PI, connections: new Set(), evaluate: null, socket: getSocketId() }
            ]
        },

        'inputColor': {
            defaultName: 'Color',
            operation: 'input',
            nodeType: 'inputColor',
            inputs: [],
            outputs: [
                { name:'Color', type:'color', value: '#000000', connections: new Set(), evaluate: null, socket: getSocketId() }
            ]
        },

        'inputTable': {
            defaultName: 'Table',
            operation: 'input',
            nodeType: 'inputTable',
            inputs: [],
            outputs: [
                { name:'Table', type:'table', value: 0, connections: new Set(), evaluate: null, socket: getSocketId() }
            ],
            tooltip: ''
        },

        'inputJson': {
            defaultName: 'Json',
            operation: 'input',
            nodeType: 'inputJson',
            inputs: [],
            outputs: [
                { name:'Json', type:'json', value: 0, connections: new Set(), evaluate: null, socket: getSocketId() }
            ],
            tooltip: ''
        }
    } as const;
};