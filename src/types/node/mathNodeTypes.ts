import { type NodeTemplate, getSocketId } from ".";

export type MathNodeTypes = {
    'mathAdd': NodeTemplate,
    'mathSubtract': NodeTemplate,
    'mathMultiply': NodeTemplate,
    'mathDivide': NodeTemplate,
    
    'mathPow': NodeTemplate,
    'mathSqrt': NodeTemplate,
    'mathInvSqrt': NodeTemplate,
    'mathAbs': NodeTemplate,
    'mathExp': NodeTemplate,
    'mathLog': NodeTemplate
};

export type MathCompareNodeTypes = {
    'mathMin': NodeTemplate,
    'mathMax': NodeTemplate,
    'mathLThan': NodeTemplate,
    'mathGThan': NodeTemplate,
    'mathCompare': NodeTemplate,
};

export type MathRoundNodeTypes = {
    'mathCeil': NodeTemplate,
    'mathFloor': NodeTemplate,
    'mathRound': NodeTemplate,
    'mathStep': NodeTemplate,
    'mathFract': NodeTemplate,
    'mathMod': NodeTemplate,
    'mathSign': NodeTemplate,
};

export type MathTrigNodeTypes = {
    'mathSin': NodeTemplate,
    'mathCos': NodeTemplate,
    'mathTan': NodeTemplate,
    'mathArcSin': NodeTemplate,
    'mathArcCos': NodeTemplate,
    'mathArcTan': NodeTemplate,
    'mathSinh': NodeTemplate,
    'mathCosh': NodeTemplate,
    'mathTanh': NodeTemplate
};

export function mathNodeTypes():MathNodeTypes {
    return {
        'mathAdd': {
            defaultName: 'Add',
            operation: 'math',
            nodeType: 'mathAdd',
            inputs: [            
                { type:'number', value: 0, inputNode:null, inputIdx:null, inputLink:null, socket: getSocketId() }, 
                { type:'number', value: 0, inputNode:null, inputIdx:null, inputLink:null, socket: getSocketId() }
            ],
            outputs: [            
                { type:'number', value: 0, connections: new Set(), evaluate: null, socket: getSocketId() }
            ],
            tooltip: ''
        },

        'mathSubtract': {
            defaultName: 'Subtract',
            operation: 'math',
            nodeType: 'mathSubtract',
            inputs: [            
                { type:'number', value: 0, inputNode:null, inputIdx:null, inputLink:null, socket: getSocketId() }, 
                { type:'number', value: 0, inputNode:null, inputIdx:null, inputLink:null, socket: getSocketId() }
            ],
            outputs: [
                { type:'number', value: 0, connections: new Set(), evaluate: null, socket: getSocketId() }
            ],
            tooltip: ''
        },

        'mathMultiply': {
            defaultName: 'Multiply',
            operation: 'math',
            nodeType: 'mathMultiply',
            inputs: [
                { type:'number', value: 0, inputNode:null, inputIdx:null, inputLink:null, socket: getSocketId() }, 
                { type:'number', value: 0, inputNode:null, inputIdx:null, inputLink:null, socket: getSocketId() }
            ],
            outputs: [
                { type:'number', value: 0, connections: new Set(), evaluate: null, socket: getSocketId() }
            ],
            tooltip: ''
        },

        'mathDivide': {
            defaultName: 'Divide',
            operation: 'math',
            nodeType: 'mathDivide',
            inputs: [
                { type:'number', value: 0, inputNode:null, inputIdx:null, inputLink:null, socket: getSocketId() }, 
                { type:'number', value: 0, inputNode:null, inputIdx:null, inputLink:null, socket: getSocketId() }
            ],
            outputs: [
                { type:'number', value: 0, connections: new Set(), evaluate: null, socket: getSocketId() }
            ],
            tooltip: ''
        },

        // ADVANCED
        'mathPow': {
            defaultName: 'Power',
            operation: 'math',
            nodeType: 'mathPow',
            inputs: [
                { type:'number', value: 0, inputNode:null, inputIdx:null, inputLink:null, socket: getSocketId() }, 
                { type:'number', value: 0, inputNode:null, inputIdx:null, inputLink:null, socket: getSocketId() }
            ],
            outputs: [
                { type:'number', value: 0, connections: new Set(), evaluate: null, socket: getSocketId() }
            ],
            tooltip: ''
        },

        'mathSqrt': {
            defaultName: 'Square Root',
            operation: 'math',
            nodeType: 'mathSqrt',
            inputs: [
                { type:'number', value: 0, inputNode:null, inputIdx:null, inputLink:null, socket: getSocketId() }
            ],
            outputs: [
                { type:'number', value: 0, connections: new Set(), evaluate: null, socket: getSocketId() }
            ],
            tooltip: ''
        },

        'mathInvSqrt': {
            defaultName: 'Inverse Square Root',
            operation: 'math',
            nodeType: 'mathInvSqrt',
            inputs: [
                { type:'number', value: 0, inputNode:null, inputIdx:null, inputLink:null, socket: getSocketId() }
            ],
            outputs: [
                { type:'number', value: 0, connections: new Set(), evaluate: null, socket: getSocketId() }
            ],
            tooltip: ''
        },

        'mathAbs': {
            defaultName: 'Absolute',
            operation: 'math',
            nodeType: 'mathAbs',
            inputs: [
                { type:'number', value: 0, inputNode:null, inputIdx:null, inputLink:null, socket: getSocketId() }
            ],
            outputs: [
                { type:'number', value: 0, connections: new Set(), evaluate: null, socket: getSocketId() }
            ],
            tooltip: ''
        },

        'mathExp': {
            defaultName: 'Exponential',
            operation: 'math',
            nodeType: 'mathExp',
            inputs: [
                { type:'number', value: 0, inputNode:null, inputIdx:null, inputLink:null, socket: getSocketId() }, 
                { type:'number', value: 0, inputNode:null, inputIdx:null, inputLink:null, socket: getSocketId() }
            ],
            outputs: [
                { type:'number', value: 0, connections: new Set(), evaluate: null, socket: getSocketId() }
            ],
            tooltip: ''
        },

        'mathLog': {
            defaultName: 'Logarithm',
            operation: 'math',
            nodeType: 'mathLog',
            inputs: [
                { type:'number', value: 0, inputNode:null, inputIdx:null, inputLink:null, socket: getSocketId() }, 
                { type:'number', value: 0, inputNode:null, inputIdx:null, inputLink:null, socket: getSocketId() }
            ],
            outputs: [
                { type:'number', value: 0, connections: new Set(), evaluate: null, socket: getSocketId() }
            ],
            tooltip: ''
        }
    };
};


export function mathCompareNodeTypes():MathCompareNodeTypes {
    return {
        'mathMin': {
            defaultName: 'Minimum',
            operation: 'mathCompare',
            nodeType: 'mathMin',
            inputs: [
                { type:'number', value: 0, inputNode:null, inputIdx:null, inputLink:null, socket: getSocketId() }, 
                { type:'number', value: 0, inputNode:null, inputIdx:null, inputLink:null, socket: getSocketId() }
            ],
            outputs: [
                { type:'number', value: 0, connections: new Set(), evaluate: null, socket: getSocketId() }
            ],
            tooltip: ''
        },

        'mathMax': {
            defaultName: 'Maximum',
            operation: 'mathCompare',
            nodeType: 'mathMax',
            inputs: [
                { type:'number', value: 0, inputNode:null, inputIdx:null, inputLink:null, socket: getSocketId() }, 
                { type:'number', value: 0, inputNode:null, inputIdx:null, inputLink:null, socket: getSocketId() }
            ],
            outputs: [
                { type:'number', value: 0, connections: new Set(), evaluate: null, socket: getSocketId() }
            ],
            tooltip: ''
        },

        'mathLThan': {
            defaultName: 'Less than',
            operation: 'mathCompare',
            nodeType: 'mathMax',
            inputs: [
                { type:'number', value: 0, inputNode:null, inputIdx:null, inputLink:null, socket: getSocketId() }, 
                { type:'number', value: 0, inputNode:null, inputIdx:null, inputLink:null, socket: getSocketId() }
            ],
            outputs: [
                { type:'number', value: 0, connections: new Set(), evaluate: null, socket: getSocketId() }
            ],
            tooltip: ''
        },

        'mathGThan': {
            defaultName: 'Greater than',
            operation: 'mathCompare',
            nodeType: 'mathGThan',
            inputs: [
                { type:'number', value: 0, inputNode:null, inputIdx:null, inputLink:null, socket: getSocketId() }, 
                { type:'number', value: 0, inputNode:null, inputIdx:null, inputLink:null, socket: getSocketId() }
            ],
            outputs: [
                { type:'number', value: 0, connections: new Set(), evaluate: null, socket: getSocketId() }
            ],
            tooltip: ''
        },

        'mathCompare': {
            defaultName: 'Compare',
            operation: 'mathCompare',
            nodeType: 'mathCompare',
            inputs: [
                { type:'number', value: 0, inputNode:null, inputIdx:null, inputLink:null, socket: getSocketId() }, 
                { type:'number', value: 0, inputNode:null, inputIdx:null, inputLink:null, socket: getSocketId() },
                { type:'number', value: 0, inputNode:null, inputIdx:null, inputLink:null, socket: getSocketId() }
            ],
            outputs: [
                { type:'number', value: 0, connections: new Set(), evaluate: null, socket: getSocketId() }
            ],
            tooltip: ''
        }        
    };
};

export function mathRoundNodeTypes():MathRoundNodeTypes {
    return {
       'mathCeil': {
            defaultName: 'Ceiling',
            operation: 'mathRound',
            nodeType: 'mathCeil',
            inputs: [
                { type:'number', value: 0, inputNode:null, inputIdx:null, inputLink:null, socket: getSocketId() }
            ],
            outputs: [
                { type:'number', value: 0, connections: new Set(), evaluate: null, socket: getSocketId() }
            ],
            tooltip: ''
        },

        'mathFloor': {
            defaultName: 'Floor',
            operation: 'mathRound',
            nodeType: 'mathFloor',
            inputs: [
                { type:'number', value: 0, inputNode:null, inputIdx:null, inputLink:null, socket: getSocketId() }
            ],
            outputs: [
                { type:'number', value: 0, connections: new Set(), evaluate: null, socket: getSocketId() }
            ],
            tooltip: ''
        },
        
        'mathRound': {
            defaultName: 'Round',
            operation: 'mathRound',
            nodeType: 'mathRound',
            inputs: [
                { type:'number', value: 0, inputNode:null, inputIdx:null, inputLink:null, socket: getSocketId() }
            ],
            outputs: [
                { type:'number', value: 0, connections: new Set(), evaluate: null, socket: getSocketId() }
            ],
            tooltip: ''
        },

        'mathStep': {
            defaultName: 'Stepped',
            operation: 'mathRound',
            nodeType: 'mathStep',
            inputs: [
                { type:'number', value: 0, inputNode:null, inputIdx:null, inputLink:null, socket: getSocketId() }, 
                { type:'number', value: 0, inputNode:null, inputIdx:null, inputLink:null, socket: getSocketId() }
            ],
            outputs: [
                { type:'number', value: 0, connections: new Set(), evaluate: null, socket: getSocketId() }
            ],
            tooltip: ''
        },

        'mathFract': {
            defaultName: 'Fraction',
            operation: 'mathRound',
            nodeType: 'mathFract',
            inputs: [
                { type:'number', value: 0, inputNode:null, inputIdx:null, inputLink:null, socket: getSocketId() }
            ],
            outputs: [
                { type:'number', value: 0, connections: new Set(), evaluate: null, socket: getSocketId() }
            ],
            tooltip: ''
        },

        'mathMod': {
            defaultName: 'Modulo',
            operation: 'mathRound',
            nodeType: 'mathMod',
            inputs: [
                { type:'number', value: 0, inputNode:null, inputIdx:null, inputLink:null, socket: getSocketId() },
                { type:'number', value: 0, inputNode:null, inputIdx:null, inputLink:null, socket: getSocketId() }
            ],
            outputs: [
                { type:'number', value: 0, connections: new Set(), evaluate: null, socket: getSocketId() }
            ],
            tooltip: ''
        },

        'mathSign': {
            defaultName: 'Sign',
            operation: 'mathRound',
            nodeType: 'mathSign',
            inputs: [
                { type:'number', value: 0, inputNode:null, inputIdx:null, inputLink:null, socket: getSocketId() },            ],
            outputs: [
                { type:'number', value: 1, connections: new Set(), evaluate: null, socket: getSocketId() }
            ],
            tooltip: ''        
        }      
    };
};

export function mathTrigNodeTypes():MathTrigNodeTypes {
    return {
        'mathSin': {
            defaultName: 'Sin',
            operation: 'mathTrig',
            nodeType: 'mathSin',
            inputs: [
                { type:'number', value: 0, inputNode:null, inputIdx:null, inputLink:null, socket: getSocketId() },            ],
            outputs: [
                { type:'number', value: 0, connections: new Set(), evaluate: null, socket: getSocketId() }
            ],
            tooltip: ''     
        },

        'mathCos': {
            defaultName: 'Cos',
            operation: 'mathTrig',
            nodeType: 'mathCos',
            inputs: [
                { type:'number', value: 0, inputNode:null, inputIdx:null, inputLink:null, socket: getSocketId() },            ],
            outputs: [
                { type:'number', value: 1, connections: new Set(), evaluate: null, socket: getSocketId() }
            ],
            tooltip: ''     
        },

        'mathTan': {
            defaultName: 'Tan',
            operation: 'mathTrig',
            nodeType: 'mathTan',
            inputs: [
                { type:'number', value: 0, inputNode:null, inputIdx:null, inputLink:null, socket: getSocketId() },            ],
            outputs: [
                { type:'number', value: 0, connections: new Set(), evaluate: null, socket: getSocketId() }
            ],
            tooltip: ''     
        },

        'mathArcSin': {
            defaultName: 'Arc Sin',
            operation: 'mathTrig',
            nodeType: 'mathArcSin',
            inputs: [
                { type:'number', value: 0, inputNode:null, inputIdx:null, inputLink:null, socket: getSocketId() },            ],
            outputs: [
                { type:'number', value: 1, connections: new Set(), evaluate: null, socket: getSocketId() }
            ],
            tooltip: ''     
        },

        'mathArcCos': {
            defaultName: 'Arc Cos',
            operation: 'mathTrig',
            nodeType: 'mathArcCos',
            inputs: [
                { type:'number', value: 0, inputNode:null, inputIdx:null, inputLink:null, socket: getSocketId() },            ],
            outputs: [
                { type:'number', value: 1, connections: new Set(), evaluate: null, socket: getSocketId() }
            ],
            tooltip: ''     
        },

        'mathArcTan': {
            defaultName: 'Arc Tan',
            operation: 'mathTrig',
            nodeType: 'mathArcTan',
            inputs: [
                { type:'number', value: 0, inputNode:null, inputIdx:null, inputLink:null, socket: getSocketId() },            ],
            outputs: [
                { type:'number', value: 1, connections: new Set(), evaluate: null, socket: getSocketId() }
            ],
            tooltip: ''     
        },

        'mathSinh': {
            defaultName: 'Sinh',
            operation: 'mathTrig',
            nodeType: 'mathSinh',
            inputs: [
                { type:'number', value: 0, inputNode:null, inputIdx:null, inputLink:null, socket: getSocketId() },            ],
            outputs: [
                { type:'number', value: 1, connections: new Set(), evaluate: null, socket: getSocketId() }
            ],
            tooltip: ''     
        },

        'mathCosh': {
            defaultName: 'Cosh',
            operation: 'mathTrig',
            nodeType: 'mathCosh',
            inputs: [
                { type:'number', value: 0, inputNode:null, inputIdx:null, inputLink:null, socket: getSocketId() },            ],
            outputs: [
                { type:'number', value: 1, connections: new Set(), evaluate: null, socket: getSocketId() }
            ],
            tooltip: ''     
        },

        'mathTanh': {
            defaultName: 'Tanh',
            operation: 'mathTrig',
            nodeType: 'mathTanh',
            inputs: [
                { type:'number', value: 0, inputNode:null, inputIdx:null, inputLink:null, socket: getSocketId() },            ],
            outputs: [
                { type:'number', value: 1, connections: new Set(), evaluate: null, socket: getSocketId() }
            ],
            tooltip: ''     
        }        
    };
};