import { Node } from "@/classes";
import type { InputField, OutputField } from "@/classes/ClassNode";
import type { StoredNode, NodePartial, StoredSocket } from "@/state";

import { 
    inputNodeTypes, 
    mathNodeTypes, 
    vectorMathNodeTypes, 
    outputNodeTypes, 
    debugNodeTypes 
} from "@/types/node";

function getSocketId():string|null {
    return crypto.randomUUID();
    return null;
};

const UserNodes:Record<string,Node> = {
    //// INPUT
    'defaultInputWorkflow': new Node(
        { 
            id: 'defaultInputWorkflow', name: 'Input', operation:'input', nodeType:'inputWorkflow',
            inputs: [],   
            outputs: [
                { name:'Input', type:'any', socket: getSocketId() }
            ],                       
            position: {x:-100, y:-100}    
        }),

    'defaultInputInventory': new Node(
        { 
            id: 'defaultInputInventory', name: 'Inventory', operation:'input', nodeType:'inputInventory',
            inputs: [
                { type:'string', value: 'gmharper_todo', inputNode:null, inputIdx:null, inputLink:null, socket: getSocketId() }, 
            ],   
            outputs: [
                { name:'Name', socket: getSocketId() },
                { name:'Type', socket: getSocketId() },
                { name:'Slots', socket: getSocketId() }
            ],                       
            position: {x:-100, y:0}    
        }),

    'defaultInputItem': new Node(
        { 
            id: 'defaultInputItem', name: 'Item', operation:'input', nodeType:'inputItem',
            inputs: [
                { type:'string', value: 'drag_and_drop', inputNode:null, inputIdx:null, inputLink:null, socket: getSocketId() }, 
            ],   
            outputs: [
                { name:'Name', socket: getSocketId() },
                { name:'Type', socket: getSocketId() },
                { name:'Body', socket: getSocketId() }
            ],                       
            position: {x:-100, y:400}    
        }),

    'defaultInputString': new Node(
        { 
            id: 'defaultInputString', name: 'String', operation:'input', nodeType:'inputString',
            inputs: [],   
            outputs: [
                { type:'string', value: 'Jella', connections: new Set(), evaluate: null, socket: getSocketId() }
            ],                       
            position: {x:-100, y:800}    
        }),

    'defaultInputNumber': new Node(
        { 
            id: 'defaultInputNumber', name: 'Number', operation:'input', nodeType:'inputNumber',
            inputs: [],   
            outputs: [
                { type:'number', value: 427, connections: new Set(), evaluate: null, socket: getSocketId() }
            ],                       
            position: {x:-100, y:900}    
        }),

    'defaultInputVector': new Node(
        { 
            id: 'defaultInputVector', name: 'Vector', operation:'input', nodeType:'inputVector',
            inputs: [],   
            outputs: [
                { type:'vector', value: [0, 0, 0], connections: new Set(), evaluate: null, socket: getSocketId() }
            ],                       
            position: {x:-100, y:1000}    
        }),

    'defaultInputSeed': new Node(
        { 
            id: 'defaultInputSeed', name: 'Random Seed', operation:'input', nodeType:'inputSeed',
            inputs: [],   
            outputs: [
                { type:'number', value: 0, connections: new Set(), evaluate: null, socket: getSocketId() }
            ],                       
            position: {x:-100, y:1100}    
        }),

    'defaultInputArray': new Node(
        { 
            id: 'defaultInputArray', name: 'Array', operation:'input', nodeType:'inputArray',
            inputs: [],   
            outputs: [],                       
            position: {x:-100, y:1200}    
        }),
        
    'defaultInputTable': new Node(
        { 
            id: 'defaultInputTable', name: 'Table', operation:'input', nodeType:'inputTable',
            inputs: [],   
            outputs: [],                       
            position: {x:-100, y:1300}    
        }),

    'defaultInputJson': new Node(
        { 
            id: 'defaultInputJson', name: 'Json', operation:'input', nodeType:'inputJson',
            inputs: [],   
            outputs: [],                       
            position: {x:-100, y:1400}    
        }),

    //// MATH
    'defaultAdd': new Node(
        { 
            id: 'defaultAdd', name: 'Add', operation:'math', nodeType:'mathAdd',
            inputs: [
                { type:'number', value: 0, inputNode:null, inputIdx:null, inputLink:null, socket: getSocketId() }, 
                { type:'number', value: 0, inputNode:null, inputIdx:null, inputLink:null, socket: getSocketId() }
            ],   
            outputs: [
                { type:'number', value: 0, connections: new Set(), evaluate: null, socket: getSocketId() }
            ],                       
            position: {x:100, y:100}    
        }),

    'defaultSubtract': new Node(
        { 
            id: 'defaultSubtract', name: 'Subtract', operation:'math', nodeType:'mathSubtract', 
            inputs: [
                { type:'number', value: 0, inputNode:null, inputIdx:null, inputLink:null, socket: getSocketId() }, 
                { type:'number', value: 0, inputNode:null, inputIdx:null, inputLink:null, socket: getSocketId() }
            ],    
            outputs: [
                { type:'number', value: 0, connections: new Set(), evaluate: null, socket: getSocketId() }
            ],                  
            position: {x:300, y:100}    
        }),

    'defaultMultiply': new Node(
        { 
            id: 'defaultMultiply', name: 'Multiply', operation: 'math', nodeType: 'mathMultiply',
            inputs: [
                { type:'number', value: 0, inputNode:null, inputIdx:null, inputLink:null, socket: getSocketId() }, 
                { type:'number', value: 0, inputNode:null, inputIdx:null, inputLink:null, socket: getSocketId() }
            ],     
            outputs: [
                { type:'number', value: 0, connections: new Set(), evaluate: null, socket: getSocketId() }
            ],          
            position: {x:500, y:100}    
        }),

    'defaultDivide': new Node(
        { 
            id: 'defaultDivide', name: 'Divide', operation:'math', nodeType:'mathDivide',  
            inputs: [
                { type:'number', value: 0, inputNode:null, inputIdx:null, inputLink:null, socket: getSocketId() }, 
                { type:'number', value: 0, inputNode:null, inputIdx:null, inputLink:null, socket: getSocketId() }
            ],   
            outputs: [
                { type:'number', value: 0, connections: new Set(), evaluate: null, socket: getSocketId() }
            ],                         
            position: {x:700, y:100}    
        }),

    'defaultPow': new Node(
        { 
            id: 'defaultPow', name: 'Power', operation:'math', nodeType:'mathPow',
            inputs: [
                { type:'number', value: 0, inputNode:null, inputIdx:null, inputLink:null, socket: getSocketId() }, 
                { type:'number', value: 0, inputNode:null, inputIdx:null, inputLink:null, socket: getSocketId() }
            ],     
            outputs: [
                { type:'number', value: 0, connections: new Set(), evaluate: null, socket: getSocketId() }
            ],                             
            position: {x:900, y:100}    
        }),

    'defaultSqrt': new Node(
        { 
            id: 'defaultSqrt', name: 'Square Root', operation:'math', nodeType:'mathSqrt',    
            inputs: [
                { type:'number', value: 0, inputNode:null, inputIdx:null, inputLink:null, socket: getSocketId() }
            ],          
            outputs: [
                { type:'number', value: 0, connections: new Set(), evaluate: null, socket: getSocketId() }
            ],                
            position: {x:1100, y:100}   
        }),

    'defaultInvSqrt': new Node(
        { id: 'defaultInvSqrt', name: 'Inverse Square Root', operation:'math', nodeType:'mathInvSqrt',      
            inputs: [
                { type:'number', value: 0, inputNode:null, inputIdx:null, inputLink:null, socket: getSocketId() }
            ],      
            outputs: [
                { type:'number', value: 0, connections: new Set(), evaluate: null, socket: getSocketId() }
            ],        
            position: {x:1300, y:100}   
        }),

    'defaultAbs': new Node(
        { 
            id: 'defaultAbs', name: 'Absolute', operation:'math', nodeType:'mathAbs',
            inputs: [
                { type:'number', value: 0, inputNode:null, inputIdx:null, inputLink:null, socket: getSocketId() }
            ],    
            outputs: [
                { type:'number', value: 0, connections: new Set(), evaluate: null, socket: getSocketId() }
            ],                          
            position: {x:1500, y:100},
        }),

    'defaultLog': new Node(
        { 
            id: 'defaultLog', name: 'Logarithm', operation:'math', nodeType:'mathLog',   
            inputs: [
                { type:'number', value: 0, inputNode:null, inputIdx:null, inputLink:null, socket: getSocketId() }, 
                { type:'number', value: 0, inputNode:null, inputIdx:null, inputLink:null, socket: getSocketId() }
            ],   
            outputs: [
                { type:'number', value: 0, connections: new Set(), evaluate: null, socket: getSocketId() }
            ],                             
            position: {x:1700, y:100}   
        }),

    'defaultExp': new Node(
        { 
            id: 'defaultExp', name: 'Exponent', operation:'math', nodeType:'mathExp',   
            inputs: [
                { type:'number', value: 0, inputNode:null, inputIdx:null, inputLink:null, socket: getSocketId() }, 
                { type:'number', value: 0, inputNode:null, inputIdx:null, inputLink:null, socket: getSocketId() }
            ],    
            outputs: [
                { type:'number', value: 0, connections: new Set(), evaluate: null, socket: getSocketId() }
            ],                             
            position: {x:1900, y:100}   
        }),
    
    'defaultMin': new Node(
        { 
            id: 'defaultMin', name: 'Min', operation:'math', nodeType:'mathMin',       
            inputs: [
                { type:'number', value: 0, inputNode:null, inputIdx:null, inputLink:null, socket: getSocketId() }, 
                { type:'number', value: 0, inputNode:null, inputIdx:null, inputLink:null, socket: getSocketId() }
            ],    
            outputs: [
                { type:'number', value: 0, connections: new Set(), evaluate: null, socket: getSocketId() }
            ],                              
            position: {x:100, y:300}    
        }),

    'defaultMax': new Node(
        { 
            id: 'defaultMax', name: 'Max', operation:'math', nodeType:'mathMax',     
            inputs: [
                { type:'number', value: 0, inputNode:null, inputIdx:null, inputLink:null, socket: getSocketId() }, 
                { type:'number', value: 0, inputNode:null, inputIdx:null, inputLink:null, socket: getSocketId() }
            ],     
            outputs: [
                { type:'number', value: 0, connections: new Set(), evaluate: null, socket: getSocketId() }
            ],                                   
            position: {x:300, y:300}    
        }),

    'defaultLThan': new Node(
        { 
            id: 'defaultLThan', name: 'Less Than', operation:'math', nodeType:'mathLThan',    
            inputs: [
                { type:'number', value: 0, inputNode:null, inputIdx:null, inputLink:null, socket: getSocketId() }, 
                { type:'number', value: 0, inputNode:null, inputIdx:null, inputLink:null, socket: getSocketId() }
            ],   
            outputs: [
                { type:'number', value: 0, connections: new Set(), evaluate: null, socket: getSocketId() }
            ],                          
            position: {x:500, y:300}    
        }),

    'defaultGThan': new Node(
        { 
            id: 'defaultGThan', name: 'Greater Than', operation:'math', nodeType:'mathGThan',   
            inputs: [
                { type:'number', value: 0, inputNode:null, inputIdx:null, inputLink:null, socket: getSocketId() }, 
                { type:'number', value: 0, inputNode:null, inputIdx:null, inputLink:null, socket: getSocketId() }
            ],   
            outputs: [
                { type:'number', value: 0, connections: new Set(), evaluate: null, socket: getSocketId() }
            ],                      
            position: {x:700, y:300}    
        }),
    
    'defaultCeil': new Node(
        { 
            id: 'defaultCeil', name: 'Ceiling', operation:'math', nodeType:'mathCeil',      
            inputs: [
                { type:'number', value: 0, inputNode:null, inputIdx:null, inputLink:null, socket: getSocketId() }
            ],                
            outputs: [
                { type:'number', value: 0, connections: new Set(), evaluate: null, socket: getSocketId() }
            ],          
            position: {x:100, y:500}    
        }),

    'defaultFloor': new Node(
        { 
            id: 'defaultFloor', name: 'Floor', operation:'math', nodeType:'mathFloor',     
            inputs: [
                { type:'number', value: 0, inputNode:null, inputIdx:null, inputLink:null, socket: getSocketId() }
            ],          
            outputs: [
                { type:'number', value: 0, connections: new Set(), evaluate: null, socket: getSocketId() }
            ],                     
            position: {x:300, y:500}    
        }),

    'defaultRound': new Node(
        { 
            id: 'defaultRound', name: 'Round', operation:'math', nodeType:'mathRound',      
            inputs: [
                { type:'number', value: 0, inputNode:null, inputIdx:null, inputLink:null, socket: getSocketId() }
            ],       
            outputs: [
                { type:'number', value: 0, connections: new Set(), evaluate: null, socket: getSocketId() }
            ],                           
            position: {x:500, y:500}    
        }),

    'defaultStep': new Node(
        { 
            id: 'defaultStep', name: 'Stepped', operation:'math', nodeType:'mathStep',       
            inputs: [
                { type:'number', value: 0, inputNode:null, inputIdx:null, inputLink:null, socket: getSocketId() }, 
                { type:'number', value: 0, inputNode:null, inputIdx:null, inputLink:null, socket: getSocketId() }
            ],   
            outputs: [
                { type:'number', value: 0, connections: new Set(), evaluate: null, socket: getSocketId() }
            ],                           
            position: {x:700, y:500}    
        }),

    'defaultFract': new Node(
        { 
            id: 'defaultFract', name: 'Fraction', operation:'math', nodeType:'mathFract', 
            inputs: [
                { type:'number', value: 0, inputNode:null, inputIdx:null, inputLink:null, socket: getSocketId() }
            ],               
            outputs: [
                { type:'number', value: 0, connections: new Set(), evaluate: null, socket: getSocketId() }
            ],                   
            position: {x:900, y:500}    
        }),

    'defaultMod': new Node(
        { 
            id: 'defaultMod', name: 'Modulo', operation:'math', nodeType:'mathMod',   
            inputs: [
                { type:'number', value: 0, inputNode:null, inputIdx:null, inputLink:null, socket: getSocketId() },
                { type:'number', value: 0, inputNode:null, inputIdx:null, inputLink:null, socket: getSocketId() }
            ],          
            outputs: [
                { type:'number', value: 0, connections: new Set(), evaluate: null, socket: getSocketId() }
            ],                               
            position: {x:1100, y:500}   
        }),

    //// VECTOR MATH
    'defaultVectorAdd':         new Node(
        {
            id: 'defaultVectorAdd', name: 'Add', operation:'vectorMath', nodeType:'vectorAdd',   
            inputs: [
                { type:'vector', value: [0, 0, 0], inputNode:null, inputIdx:null, inputLink:null, socket: getSocketId() },
                { type:'vector', value: [0, 0, 0], inputNode:null, inputIdx:null, inputLink:null, socket: getSocketId() }
            ],          
            outputs: [
                { type:'vector', value: [0, 0, 0], connections: new Set(), evaluate: null, socket: getSocketId() }
            ],                               
            position: {x:-200, y:-300}   
        }),

    'defaultVectorSubtract':    new Node(
        {
            id: 'defaultVectorSubtract', name: 'Subtract', operation:'vectorMath', nodeType:'vectorSubtract',   
            inputs: [
                { type:'vector', value: [0, 0, 0], inputNode:null, inputIdx:null, inputLink:null, socket: getSocketId() },
                { type:'vector', value: [0, 0, 0], inputNode:null, inputIdx:null, inputLink:null, socket: getSocketId() }
            ],          
            outputs: [
                { type:'vector', value: [0, 0, 0], connections: new Set(), evaluate: null, socket: getSocketId() }
            ],                               
            position: {x:-200, y:0}   
        }),

    'defaultVectorMultiply':    new Node(
        {
            id: 'defaultVectorMultiply', name: 'Multiply', operation:'vectorMath', nodeType:'vectorMultiply',   
            inputs: [
                { type:'vector', value: [0, 0, 0], inputNode:null, inputIdx:null, inputLink:null, socket: getSocketId() },
                { type:'vector', value: [0, 0, 0], inputNode:null, inputIdx:null, inputLink:null, socket: getSocketId() }
            ],          
            outputs: [
                { type:'vector', value: [0, 0, 0], connections: new Set(), evaluate: null, socket: getSocketId() }
            ],                               
            position: {x:-200, y:300}   
        }),

    'defaultVectorDivide':      new Node(
        {
            id: 'defaultVectorDivide', name: 'Divide', operation:'vectorMath', nodeType:'vectorDivide',   
            inputs: [
                { type:'vector', value: [0, 0, 0], inputNode:null, inputIdx:null, inputLink:null, socket: getSocketId() },
                { type:'vector', value: [0, 0, 0], inputNode:null, inputIdx:null, inputLink:null, socket: getSocketId() }
            ],          
            outputs: [
                { type:'vector', value: [0, 0, 0], connections: new Set(), evaluate: null, socket: getSocketId() }
            ],                               
            position: {x:0, y:-300}   
        }),

    'defaultVectorCrossProduct':        new Node(
        {
            id: 'defaultVectorCrossProduct', name: 'Cross Product', operation:'vectorMath', nodeType:'vectorCrossProduct',   
            inputs: [
                { type:'vector', value: [0, 0, 0], inputNode:null, inputIdx:null, inputLink:null, socket: getSocketId() },
                { type:'vector', value: [0, 0, 0], inputNode:null, inputIdx:null, inputLink:null, socket: getSocketId() }
            ],          
            outputs: [
                { type:'vector', value: [0, 0, 0], connections: new Set(), evaluate: null, socket: getSocketId() }
            ],                               
            position: {x:0, y:0}   
        }),

    'defaultVectorDotProduct':          new Node(
        {
            id: 'defaultVectorDotProduct', name: 'Dot Product', operation:'vectorMath', nodeType:'vectorDotProduct',   
            inputs: [
                { type:'vector', value: [0, 0, 0], inputNode:null, inputIdx:null, inputLink:null, socket: getSocketId() },
                { type:'vector', value: [0, 0, 0], inputNode:null, inputIdx:null, inputLink:null, socket: getSocketId() }
            ],          
            outputs: [
                { type:'number', value: 0, connections: new Set(), evaluate: null, socket: getSocketId() }
            ],                               
            position: {x:0, y:300}   
        }),

    'defaultVectorDistance':    new Node(
        {
            id: 'defaultVectorDistance', name: 'Distance', operation:'vectorMath', nodeType:'vectorDistance',   
            inputs: [
                { type:'vector', value: [0, 0, 0], inputNode:null, inputIdx:null, inputLink:null, socket: getSocketId() },
                { type:'vector', value: [0, 0, 0], inputNode:null, inputIdx:null, inputLink:null, socket: getSocketId() }
            ],          
            outputs: [
                { type:'number', value: 0, connections: new Set(), evaluate: null, socket: getSocketId() }
            ],                               
            position: {x:200, y:-300}   
        }),

    'defaultVectorLength':      new Node(
        {
            id: 'defaultVectorLength', name: 'Length', operation:'vectorMath', nodeType:'vectorLength',   
            inputs: [
                { type:'vector', value: [0, 0, 0], inputNode:null, inputIdx:null, inputLink:null, socket: getSocketId() },
            ],          
            outputs: [
                { type:'number', value: 0, connections: new Set(), evaluate: null, socket: getSocketId() }
            ],                               
            position: {x:200, y:0}   
        }),

    'defaultVectorNormalize': new Node(
        {
            id: 'defaultVectorNormalize', name: 'Normalize', operation:'vectorMath', nodeType:'vectorNormalize',   
            inputs: [
                { type:'vector', value: [0, 0, 0], inputNode:null, inputIdx:null, inputLink:null, socket: getSocketId() },
                { type:'vector', value: [0, 0, 0], inputNode:null, inputIdx:null, inputLink:null, socket: getSocketId() }
            ],          
            outputs: [
                { type:'vector', value: [0, 0, 0], connections: new Set(), evaluate: null, socket: getSocketId() }
            ],                               
            position: {x:200, y:300}   
        }),
    
    // STRING
    'defaultStringLength': new Node(
        { 
            id:'defaultStringLength', name:'Length', operation:'string', nodeType:'stringLength',   
            inputs: [
                { type:'string', value: '', inputNode:null, inputIdx:null, inputLink:null, socket: getSocketId() }
            ],     
            outputs: [
                { type:'number', value: 0, connections: new Set(), evaluate: null, socket: getSocketId() }
            ],                   
            position: {x:100, y:700}    
        }), 

    //// OUTPUT
    'defaultOutputWorkflow': new Node(
        { 
            id: 'defaultOutputWorkflow', name: 'Output', operation:'output', nodeType:'outputWorkflow',
            inputs: [
                { name:'Output', type:'any', value:null, inputNode:null, inputIdx:null, inputLink:null, socket: getSocketId() }, 
            ],   
            outputs: [],                       
            position: {x:600, y:600}    
        }),
    
    'defaultOutputInventory':   new Node(
        { id: 'defaultOutputInventory', name: 'Output to Inventory', operation:'output', nodeType:'outputInventory',
            inputs: [
                { name:'Slots', type:'any', value:null, inputNode:null, inputIdx:null, inputLink:null, socket: getSocketId() }, 
            ],
            outputs: [],
            position: {x:600, y:800}
        }
    ),

    'defaultOutputItem':        new Node(
        { id: 'defaultOutputItem', name: 'Output to Item', operation:'output', nodeType:'outputItem',
            inputs: [
                { name:'Body', type:'any', value:null, inputNode:null, inputIdx:null, inputLink:null, socket: getSocketId() }, 
                { name:'Table', type:'any', value:null, inputNode:null, inputIdx:null, inputLink:null, socket: getSocketId() }, 
                { name:'Json', type:'any', value:null, inputNode:null, inputIdx:null, inputLink:null, socket: getSocketId() }, 
            ],
            outputs: [],
            position: {x:600, y:900}
        }
    ),

    'defaultOutputNewItem':     new Node(
        { id: 'defaultOutputNewItem', name: 'Create new Item', operation:'output', nodeType:'outputNewItem',
            inputs: [
                { name:'Name', type:'string', value:null, inputNode:null, inputIdx:null, inputLink:null, socket: getSocketId() },
                { name:'Type', type:'string', value:null, inputNode:null, inputIdx:null, inputLink:null, socket:getSocketId() },
                { name:'Body', type:'any', value:null, inputNode:null, inputIdx:null, inputLink:null, socket: getSocketId() }, 
                { name:'Table', type:'any', value:null, inputNode:null, inputIdx:null, inputLink:null, socket: getSocketId() }, 
                { name:'Json', type:'any', value:null, inputNode:null, inputIdx:null, inputLink:null, socket: getSocketId() }, 
            ],
            outputs: [],
            position: {x:600, y:1000}
        }
    ),

    'defaultOutputLog':           new Node({ id: 'defaultConsoleLog', name: 'Console Log', operation:'output', nodeType:'outputLog',
        inputs: [
            { type:'any', value: 0, inputNode:null, inputIdx:null, inputLink:null, socket: getSocketId() }
        ],
        position: {x:1200, y:500}
    }),
    
    //// DEBUG
    'defaultDebugging':            new Node({ id: 'defaultDebugging', name: 'Debugging', operation:'debug', nodeType:'debugging',   
        inputs: [],
        outputs: [],                          
        position: {x:100, y:100}
    }),

    'defaultDebugNodes':         new Node({ id: 'defaultDebugNodes', name: 'Debug Nodes', operation:'debug', nodeType:'debugNodes',
        inputs: [],
        outputs: [],          
        position: {x:200, y:100}
    }),

    'defaultDebugLinks':          new Node({ id: 'defaultDebugLinks', name: 'Debug Links', operation:'debug', nodeType:'debugLinks',
        inputs: [],
        outputs: [],
        position: {x:350, y:100}
    }),

    'defaultDebugSockets':          new Node({ id: 'defaultDebugSockets', name: 'Debug Sockets', operation:'debug', nodeType:'debugSockets',
        inputs: [],
        outputs: [],
        position: {x:450, y:100}
    })
};

interface pos {
    x:number,
    y:number
};


// NEED TO CONVERT NODES TO BE SUITABLE FOR USE IN ZUSTAND STORE (because we can't store class instances)
function convertNode(node:Node):StoredNode {
    const convertedNode = {
        id: node.id,
        name: node.name,
        operation: node.operation,
        nodeType: node.nodeType,
        position: node.position,
        deps: node.deps ?? new Set(),
        inputs: node.inputs,
        outputs: node.outputs,
        dirty: false
    };

    return convertedNode;
};

const NodeIds = Object.keys(UserNodes).map((value:string) => value);

const ConvertedNodes:Map<string, StoredNode> = new Map(
    Object.entries(UserNodes).map(([key, node]) => 
        [key, convertNode(node)]
    )
);

const NodesPositions:Map<string, pos> = new Map(
    Object.entries(UserNodes).map(([key, node]) =>
        [key, node.position ?? { x:0, y:0 }]
    )
);

const NodesDependencies:Map<string, Set<string>> = new Map(
    Object.entries(UserNodes).map(([key, node]) =>
        [key, node.deps]
    )
);

const NodesPartial:Map<string, NodePartial> = new Map(
    Object.entries(UserNodes).map(([key, node]) =>
        [key, { name: node.name, nodeType: node.nodeType, dirty: false }]
    )
);

const getSockets = () => {
    const sockets:Record<string, StoredSocket> = {};
    const socketIds:Array<string> = [];

    Object.entries(UserNodes).forEach(([key, node]) => {
        const newSocket:StoredSocket = {
            id: '',
            nodeId: null,
            idx: null,
            inputType: null,
            socketType: null,
            inputLink: null,
            outputLinks: new Set()
        };

        if (node.hasOwnProperty('inputs') && node.inputs && node.inputs.length > 0) {
            node.inputs.forEach((inputField:InputField, idx:number) => { 
                if (inputField && inputField.socket) {
                    const newSocket:StoredSocket = {
                        id: '',
                        nodeId: null,
                        idx: null,
                        inputType: null,
                        socketType: null,
                        inputLink: null,
                        outputLinks: new Set()
                    };

                    socketIds.push(inputField.socket);
    
                    newSocket.id = inputField.socket;
                    newSocket.nodeId = node.id;
                    newSocket.idx = idx;
                    newSocket.inputType = 0;
                    newSocket.socketType = inputField.type;

                    sockets[inputField.socket] = newSocket;
                }
            });
        }
        if (node.hasOwnProperty('outputs') && node.outputs && node.outputs.length > 0) {
            node.outputs.forEach((outputField:OutputField, idx:number) => {
                if (outputField && outputField.socket) {
                    const newSocket:StoredSocket = {
                        id: '',
                        nodeId: null,
                        idx: null,
                        inputType: null,
                        socketType: null,
                        inputLink: null,
                        outputLinks: new Set()
                    };
    
                    socketIds.push(outputField.socket);
    
                    newSocket.id = outputField.socket;
                    newSocket.nodeId = node.id;
                    newSocket.idx = idx;
                    newSocket.inputType = 1;
                    newSocket.socketType = outputField.type;
    
                    sockets[outputField.socket] = newSocket;
                }
            });
        };
    });

    return { Sockets: new Map(Object.entries(sockets)), SocketIds: new Set(socketIds) }
};

const { Sockets, SocketIds } = getSockets();

export {
    ConvertedNodes, type StoredNode, type NodePartial,
    NodeIds,
    NodesPartial,
    NodesPositions,
    NodesDependencies,
    Sockets, SocketIds
};