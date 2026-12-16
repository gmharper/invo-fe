import { type NodeTemplate } from ".";
import { getSocketId } from ".";

export type OutputNodeTypes = {
    'outputWorkflow': NodeTemplate,
    'outputGroup': NodeTemplate,
    'outputInventory': NodeTemplate,
    'outputItem': NodeTemplate,
    'outputNewItem': NodeTemplate,
    'outputLog': NodeTemplate,
    'output': NodeTemplate
};

export function outputNodeTypes():OutputNodeTypes {
    return {
        'outputWorkflow': { 
            defaultName: 'Workflow',
            operation: 'output',
            nodeType: 'outputWorkflow',
            inputs: [
                { name:'Output', type:'any', value: null, inputNode:null, inputIdx:null, inputLink:null, socket: getSocketId() }, 
            ],
            outputs: [],
            tooltip: ''
        },

        'outputGroup': {
            defaultName: 'Group',
            operation: 'output',
            nodeType: 'outputGroup',
            inputs: [],
            outputs: [],
            tooltip: ''
        },

        'outputInventory': {
            defaultName: 'Output to Inventory',
            operation: 'output',
            nodeType: 'outputInventory',
            inputs: [
                { name:'Slots', type:'array', value: null, inputNode:null, inputIdx:null, inputLink:null, socket: getSocketId() }, 
            ],
            outputs: [],
            tooltip: ''
        },
        
        'outputItem': {
            defaultName: 'Output to Item',
            operation: 'output',
            nodeType: 'outputItem',
            inputs: [
                { name:'Body', type:'string', value: null, inputNode:null, inputIdx:null, inputLink:null, socket: getSocketId() }, 
                { name:'Table', type:'string', value: null, inputNode:null, inputIdx:null, inputLink:null, socket: getSocketId() }, 
                { name:'Json', type:'string', value: null, inputNode:null, inputIdx:null, inputLink:null, socket: getSocketId() }, 
            ],
            outputs: [],
            tooltip: ''
        },

        'outputNewItem': {
            defaultName: 'Create new Item',
            operation: 'output',
            nodeType: 'outputNewItem',
            inputs: [
                { name:'Name', type:'string', value: null, inputNode:null, inputIdx:null, inputLink:null, socket: getSocketId() }, 
                { name:'Type', type:'string', value: null, inputNode:null, inputIdx:null, inputLink:null, socket: getSocketId() }, 
                { name:'Body', type:'string', value: null, inputNode:null, inputIdx:null, inputLink:null, socket: getSocketId() }, 
                { name:'Table', type:'string', value: null, inputNode:null, inputIdx:null, inputLink:null, socket: getSocketId() }, 
                { name:'Json', type:'string', value: null, inputNode:null, inputIdx:null, inputLink:null, socket: getSocketId() }, 
            ],
            outputs: [],
            tooltip: ''
        },

        'outputLog': {
            defaultName: 'Console Log',
            operation: 'output',
            nodeType: 'outputLog',
            inputs: [
                { name:'Output', type:'any', value: null, inputNode:null, inputIdx:null, inputLink:null, socket: getSocketId() }, 
            ],
            outputs: [],
            tooltip: ''
        },

        'output': {
            defaultName: 'Output',
            operation: 'output',
            nodeType: 'output',
            inputs: [
                { name:'Output', type:'any', value:null, inputNode:null, inputIdx:null, inputLink:null, socket: getSocketId() },
            ],
            outputs: [],
            tooltip: ''
        }
    };
};