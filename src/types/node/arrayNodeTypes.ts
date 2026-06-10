import { type NodeTemplate, getSocketId } from ".";

export type ArrayNodeTypes = {
    'arrayIndex': NodeTemplate,
    'arrayLength': NodeTemplate,
    'arrayConcat': NodeTemplate,
    'arrayIndexOf': NodeTemplate,
    'arrayLastIndexOf': NodeTemplate
};

export function arrayNodeTypes():ArrayNodeTypes {
    return {
        'arrayIndex': {
            defaultName: 'Index',
            operation: 'array',
            nodeType: 'arrayIndex',
            inputs: [            
                { type:'array', value: [], inputNode:null, inputIdx:null, inputLink:null, socket: getSocketId() }, 
            ],
            outputs: [            
                { name:'Entry', type:'any', value:null, connections: new Set(), evaluate: null, socket: getSocketId() }
            ],
            tooltip: ''
        },

        'arrayLength': {
            defaultName: 'Length',
            operation: 'array',
            nodeType: 'arrayLength',
            inputs: [            
                { type:'array', value: [], inputNode:null, inputIdx:null, inputLink:null, socket: getSocketId() }, 
            ],
            outputs: [            
                { name:'Length', type:'number', value: 0, connections: new Set(), evaluate: null, socket: getSocketId() }
            ],
            tooltip: ''
        },

        'arrayConcat': {
            defaultName: 'Concatenate',
            operation: 'array',
            nodeType: 'arrayConcat',
            inputs: [            
                { type:'array', value: [], inputNode:null, inputIdx:null, inputLink:null, socket: getSocketId() }, 
                { type:'array', value: [], inputNode:null, inputIdx:null, inputLink:null, socket: getSocketId() },      
            ],
            outputs: [            
                { name:'Array', type:'array', value: [], connections: new Set(), evaluate: null, socket: getSocketId() }
            ],
            tooltip: ''
        },

        'arrayIndexOf': {
            defaultName: 'Index of',
            operation: 'array',
            nodeType: 'arrayIndexOf',
            inputs: [            
                { type:'array', value: [], inputNode:null, inputIdx:null, inputLink:null, socket: getSocketId() }, 
            ],
            outputs: [            
                { name:'Number', type:'number', value: 0, connections: new Set(), evaluate: null, socket: getSocketId() }
            ],
            tooltip: ''
        },

        'arrayLastIndexOf': {
            defaultName: 'Last Index of',
            operation: 'array',
            nodeType: 'arrayLastIndexOf',
            inputs: [            
                { type:'array', value: [], inputNode:null, inputIdx:null, inputLink:null, socket: getSocketId() }, 
            ],
            outputs: [            
                { name:'Number', type:'number', value: 0, connections: new Set(), evaluate: null, socket: getSocketId() }
            ],
            tooltip: ''
        }
    };
};