import { type NodeTemplate, getSocketId } from ".";

export type ConvertorNodeTypes = {
    'convertorClamp': NodeTemplate,
    'convertorRange': NodeTemplate,
    'convertorToRad': NodeTemplate,
    'convertorToDeg': NodeTemplate,
    'convertorMapRange': NodeTemplate,
    'convertorToString': NodeTemplate,
    'convertorParseJson': NodeTemplate
};

export function convertorNodeTypes():ConvertorNodeTypes {
    return {
        'convertorClamp': {
            defaultName: 'Clamp',
            operation: 'convertor',
            nodeType: 'convertorClamp',
            inputs: [
                { type:'number', value: 0, inputNode:null, inputIdx:null, inputLink:null, socket: getSocketId() },
                { type:'number', value: 0, inputNode:null, inputIdx:null, inputLink:null, socket: getSocketId() },
                { type:'number', value: 0, inputNode:null, inputIdx:null, inputLink:null, socket: getSocketId() },
            ],
            outputs: [
                { type:'number', value: 0, connections: new Set(), evaluate: null, socket: crypto.randomUUID() }
            ],
            tooltip: ''
        },
        'convertorRange': {
            defaultName: 'Range',
            operation: 'convertor',
            nodeType: 'convertorRange',
            inputs: [
                { type:'number', value: 0, inputNode:null, inputIdx:null, inputLink:null, socket: getSocketId() },
                { type:'number', value: 0, inputNode:null, inputIdx:null, inputLink:null, socket: getSocketId() },
                { type:'number', value: 0, inputNode:null, inputIdx:null, inputLink:null, socket: getSocketId() },
            ],
            outputs: [
                { type:'number', value: 0, connections: new Set(), evaluate: null, socket: crypto.randomUUID() }
            ],
            tooltip: ''
        },
        'convertorToRad': {
            defaultName: 'To Radians',
            operation: 'convertor',
            nodeType: 'convertorToRad',
            inputs: [
                { type:'number', value: 0, inputNode:null, inputIdx:null, inputLink:null, socket: getSocketId() },
            ],
            outputs: [
                { type:'number', value: 0, connections: new Set(), evaluate: null, socket: crypto.randomUUID() }
            ],
            tooltip: ''
        },
        'convertorToDeg': {
            defaultName: 'To Degrees',
            operation: 'convertor',
            nodeType: 'convertorToDeg',
            inputs: [
                { type:'number', value: 0, inputNode:null, inputIdx:null, inputLink:null, socket: getSocketId() },
            ],
            outputs: [
                { type:'number', value: 0, connections: new Set(), evaluate: null, socket: crypto.randomUUID() }
            ],
            tooltip: ''
        },
        'convertorMapRange': {
            defaultName: 'Map Range',
            operation: 'convertor',
            nodeType: 'convertorMapRange',
            inputs: [],
            outputs: [
                { type:'number', value: null, connections: new Set(), evaluate: null, socket: crypto.randomUUID() }
            ],
            tooltip: ''
        },
        'convertorToString': {
            defaultName: 'To String',
            operation: 'convertor',
            nodeType: 'convertorToString',
            inputs: [
                { type:'any', value:null, inputNode:null, inputIdx:null, inputLink:null, socket:getSocketId() }
            ],
            outputs: [
                { type:'string', value:"", connections: new Set(), evaluate:null, socket:getSocketId() }
            ],
            tooltip: ''
        },
        'convertorParseJson': {
            defaultName: 'Parse Json',
            operation: 'convertor',
            nodeType: 'convertorParseJson',
            inputs: [
                { type:'string', value:null, inputNode:null, inputLink:null, socket:getSocketId() }
            ],
            outputs: [
                { type:'object', value:null, connections: new Set(), evaluate:null, socket:getSocketId() }
            ],
            tooltip: ''
        }
    };
};