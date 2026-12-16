import { type NodeTemplate, getSocketId } from ".";

export type InputNodeTypes = {
    'inputUrl': NodeTemplate,
    'inputGroup': NodeTemplate,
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
        'inputGroup': {
            defaultName: 'Group',
            operation: 'input',
            nodeType: 'inputGroup',
            inputs: [],
            outputs: [],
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
                { name:'Custom Props', type:'array', value: [], connections: new Set(), evaluate: null, socket: getSocketId() },
                { name:'Data', type:'any', value: [], connections: new Set(), evaluate: null, socket: getSocketId() },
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
        },

        'inputUrl': {
            defaultName: 'Url',
            operation: 'input',
            nodeType: 'inputUrl',
            inputs: [
                { name:'Url', type:'string', value:null, inputNode:null, inputIdx:null, inputLink:null, socket:getSocketId() }
            ],
            outputs: [
                { name:'Response', type:'object', value:null, connections: new Set(), evaluate:null, socket:getSocketId() }
            ],
            tooltip: ''
        },
    } as const;
};