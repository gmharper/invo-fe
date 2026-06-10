import { type NodeTemplate, getSocketId } from ".";

export type StringNodeTypes = {
    'stringLength': NodeTemplate,
    'stringCapitalize': NodeTemplate,
    'stringToUpper': NodeTemplate,
    'stringToLower': NodeTemplate,
    'stringSubstr': NodeTemplate,
    'stringReplace': NodeTemplate,
    'stringSearch': NodeTemplate,
    'stringIncludes': NodeTemplate,
    'stringIndexOf': NodeTemplate,
    'stringLastIndexOf': NodeTemplate
};

export function stringNodeTypes():StringNodeTypes {
    return {
        'stringLength': { 
            defaultName: 'Length',
            operation: 'string',
            nodeType: 'stringLength',
            inputs: [
                { type:'string', value: '', inputNode:null, inputIdx:null, inputLink:null, socket: getSocketId() }, 
            ],
            outputs: [
                { type:'number', value: 0, connections: new Set(), evaluate: null, socket: getSocketId() }
            ],
            tooltip: ''
        },

        'stringCapitalize': { 
            defaultName: 'Capitalize',
            operation: 'string',
            nodeType: 'stringCapitalize',
            inputs: [
                { type:'string', value: '', inputNode:null, inputIdx:null, inputLink:null, socket: getSocketId() }, 
            ],
            outputs: [
                { type:'string', value: '', connections: new Set(), evaluate: null, socket: getSocketId() }
            ],
            tooltip: ''
        },

        'stringToUpper': { 
            defaultName: 'To Upper',
            operation: 'string',
            nodeType: 'stringToUpper',
            inputs: [
                { type:'string', value: '', inputNode:null, inputIdx:null, inputLink:null, socket: getSocketId() }, 
            ],
            outputs: [
                { type:'string', value: '', connections: new Set(), evaluate: null, socket: getSocketId() }
            ],
            tooltip: ''
        },

        'stringToLower': { 
            defaultName: 'To Lower',
            operation: 'string',
            nodeType: 'stringToLower',
            inputs: [
                { type:'string', value: '', inputNode:null, inputIdx:null, inputLink:null, socket: getSocketId() }, 
            ],
            outputs: [
                { type:'string', value: '', connections: new Set(), evaluate: null, socket: getSocketId() }
            ],
            tooltip: ''
        },

        'stringSubstr': { 
            defaultName: 'Substring',
            operation: 'string',
            nodeType: 'stringSubstr',
            inputs: [
                { type:'string', value: '', inputNode:null, inputIdx:null, inputLink:null, socket: getSocketId() }, 
                { name: 'From', type:'number', value: 0, inputNode:null, inputIdx:null, inputLink:null, socket: getSocketId() }, 
                { name: 'Length', type:'number', value: 1, inputNode:null, inputIdx:null, inputLink:null, socket: getSocketId() }, 
            ],
            outputs: [
                { type:'string', value: '', connections: new Set(), evaluate: null, socket: getSocketId() }
            ],
            tooltip: ''
        },

        'stringReplace': { 
            defaultName: 'Replace',
            operation: 'string',
            nodeType: 'stringReplace',
            inputs: [
                { type:'string', value: '', inputNode:null, inputIdx:null, inputLink:null, socket: getSocketId() }, 
                { type:'string', value: '', inputNode:null, inputIdx:null, inputLink:null, socket: getSocketId() }, 
                { type:'string', value: '', inputNode:null, inputIdx:null, inputLink:null, socket: getSocketId() }, 
            ],
            outputs: [
                { type:'string', value: '', connections: new Set(), evaluate: null, socket: getSocketId() }
            ],
            tooltip: ''
        },

        'stringSearch': { 
            defaultName: 'Search',
            operation: 'string',
            nodeType: 'stringSearch',
            inputs: [
                { type:'string', value: '', inputNode:null, inputIdx:null, inputLink:null, socket: getSocketId() }, 
                { type:'string', value: '', inputNode:null, inputIdx:null, inputLink:null, socket: getSocketId() }, 
            ],
            outputs: [],
            tooltip: ''
        },

        'stringIncludes': { 
            defaultName: 'Includes',
            operation: 'string',
            nodeType: 'stringIncludes',
            inputs: [
                { type:'string', value: '', inputNode:null, inputIdx:null, inputLink:null, socket: getSocketId() }, 
                { type:'string', value: '', inputNode:null, inputIdx:null, inputLink:null, socket: getSocketId() }, 
            ],
            outputs: [
                { type:'boolean', value: false, connections: new Set(), evaluate: null, socket: getSocketId() }
            ],
            tooltip: ''
        },

        'stringIndexOf': { 
            defaultName: 'Index of',
            operation: 'string',
            nodeType: 'stringIndexOf',
            inputs: [
                { type:'string', value: '', inputNode:null, inputIdx:null, inputLink:null, socket: getSocketId() }, 
                { type:'string', value: '', inputNode:null, inputIdx:null, inputLink:null, socket: getSocketId() }, 
            ],
            outputs: [
                { type:'number', value: null, connections: new Set(), evaluate: null, socket: getSocketId() }
            ],
            tooltip: ''
        },

        'stringLastIndexOf': { 
            defaultName: 'Last index of',
            operation: 'string',
            nodeType: 'stringLastIndexOf',
            inputs: [
                { type:'string', value: '', inputNode:null, inputIdx:null, inputLink:null, socket: getSocketId() }, 
            ],
            outputs: [
                { type:'number', value: null, connections: new Set(), evaluate: null, socket: getSocketId() }
            ],
            tooltip: ''
        },
    };
};