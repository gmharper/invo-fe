import { type NodeTemplate, getSocketId } from ".";

export type VectorMathNodeTypes = {
    'vectorAdd': NodeTemplate,
    'vectorSubtract': NodeTemplate,
    'vectorMultiply': NodeTemplate,
    'vectorDivide': NodeTemplate,
    'vectorCrossProduct': NodeTemplate,
    'vectorDotProduct': NodeTemplate,
    'vectorDistance': NodeTemplate,
    'vectorLength': NodeTemplate,
    'vectorNormalize': NodeTemplate,
};

export function vectorMathNodeTypes():VectorMathNodeTypes {
    return {
        'vectorAdd': {
            defaultName: 'Add',
            operation: 'vectorMath',
            nodeType: 'vectorAdd',
            inputs: [            
                { type:'vector', value: [0, 0, 0], inputNode:null, inputIdx:null, inputLink:null, socket: getSocketId() }, 
                { type:'vector', value: [0, 0, 0], inputNode:null, inputIdx:null, inputLink:null, socket: getSocketId() }
            ],
            outputs: [            
                { name:'Vector', type:'vector', value: [0, 0, 0], connections: new Set(), evaluate: null, socket: getSocketId() }
            ],
            tooltip: 'a + b'
        },

        'vectorSubtract': {
            defaultName: 'Subtract',
            operation: 'vectorMath',
            nodeType: 'vectorSubtract',
            inputs: [            
                { type:'vector', value: [0, 0, 0], inputNode:null, inputIdx:null, inputLink:null, socket: getSocketId() }, 
                { type:'vector', value: [0, 0, 0], inputNode:null, inputIdx:null, inputLink:null, socket: getSocketId() }
            ],
            outputs: [            
                { name:'Vector', type:'vector', value: [0, 0, 0], connections: new Set(), evaluate: null, socket: getSocketId() }
            ],
            tooltip: 'a - b'
        },

        'vectorMultiply': {
            defaultName: 'Multiply',
            operation: 'vectorMath',
            nodeType: 'vectorMultiply',
            inputs: [            
                { type:'vector', value: [0, 0, 0], inputNode:null, inputIdx:null, inputLink:null, socket: getSocketId() }, 
                { type:'vector', value: [0, 0, 0], inputNode:null, inputIdx:null, inputLink:null, socket: getSocketId() }
            ],
            outputs: [            
                { name:'Vector', type:'vector', value: [0, 0, 0], connections: new Set(), evaluate: null, socket: getSocketId() }
            ],
            tooltip: 'a * b'
        },

        'vectorDivide': {
            defaultName: 'Divide',
            operation: 'vectorMath',
            nodeType: 'vectorDivide',
            inputs: [            
                { type:'vector', value: [0, 0, 0], inputNode:null, inputIdx:null, inputLink:null, socket: getSocketId() }, 
                { type:'vector', value: [0, 0, 0], inputNode:null, inputIdx:null, inputLink:null, socket: getSocketId() }
            ],
            outputs: [            
                { name:'Vector', type:'vector', value: [0, 0, 0], connections: new Set(), evaluate: null, socket: getSocketId() }
            ],
            tooltip: 'a / b'
        },

        'vectorCrossProduct': {
            defaultName: 'Cross Product',
            operation: 'vectorMath',
            nodeType: 'vectorCrossProduct',
            inputs: [            
                { type:'vector', value: [0, 0, 0], inputNode:null, inputIdx:null, inputLink:null, socket: getSocketId() }, 
                { type:'vector', value: [0, 0, 0], inputNode:null, inputIdx:null, inputLink:null, socket: getSocketId() }
            ],
            outputs: [            
                { name:'Vector', type:'vector', value: [0, 0, 0], connections: new Set(), evaluate: null, socket: getSocketId() }
            ],
            tooltip: 'the cross product of a & b'  
        },

        'vectorDotProduct': {
            defaultName: 'Dot Product',
            operation: 'vectorMath',
            nodeType: 'vectorDotProduct',
            inputs: [            
                { type:'vector', value: [0, 0, 0], inputNode:null, inputIdx:null, inputLink:null, socket: getSocketId() }, 
                { type:'vector', value: [0, 0, 0], inputNode:null, inputIdx:null, inputLink:null, socket: getSocketId() }
            ],
            outputs: [            
                { name:'Vector', type:'number', value: 0, connections: new Set(), evaluate: null, socket: getSocketId() }
            ],
            tooltip: 'the dot product of a & b'  
        },

        'vectorDistance': {
            defaultName: 'Distance',
            operation: 'vectorMath',
            nodeType: 'vectorDistance',
            inputs: [            
                { type:'vector', value: [0, 0, 0], inputNode:null, inputIdx:null, inputLink:null, socket: getSocketId() }, 
                { type:'vector', value: [0, 0, 0], inputNode:null, inputIdx:null, inputLink:null, socket: getSocketId() }
            ],
            outputs: [            
                { type:'number', value: 0, connections: new Set(), evaluate: null, socket: getSocketId() }
            ],
            tooltip: 'distance between a & b'  
        },

        'vectorLength': {
            defaultName: 'Length',
            operation: 'vectorMath',
            nodeType: 'vectorLength',
            inputs: [            
                { type:'vector', value: [0, 0, 0], inputNode:null, inputIdx:null, inputLink:null, socket: getSocketId() }, 
            ],
            outputs: [            
                { type:'number', value: 0, connections: new Set(), evaluate: null, socket: getSocketId() }
            ],
            tooltip: 'length of a'  
        },

        'vectorNormalize': {
            defaultName: 'Normalize',
            operation: 'vectorMath',
            nodeType: 'vectorNormalize',
            inputs: [            
                { type:'vector', value: [0, 0, 0], inputNode:null, inputIdx:null, inputLink:null, socket: getSocketId() }, 
                { type:'vector', value: [0, 0, 0], inputNode:null, inputIdx:null, inputLink:null, socket: getSocketId() }
            ],
            outputs: [            
                { type:'vector', value: [0, 0, 0], connections: new Set(), evaluate: null, socket: getSocketId() }
            ],
            tooltip: ''  
        }

    };
};