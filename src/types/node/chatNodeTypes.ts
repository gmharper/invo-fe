import { type NodeTemplate, getSocketId } from ".";

export type ChatNodeTypes = {
    'chatPrompt': NodeTemplate,
    'chatJson': NodeTemplate
};

export function chatNodeTypes():ChatNodeTypes {
    return {
        'chatPrompt': {
            defaultName: 'Chat Prompt',
            operation: 'chat',
            nodeType: 'chatPrompt',
            inputs: [            
                { type:'string', value: null, inputNode:null, inputIdx:null, inputLink:null, socket: getSocketId() }, 
            ],
            outputs: [            
                { type:'string', value: null, connections: new Set(), evaluate: null, socket: getSocketId() }
            ],
            tooltip: ''
        },
        'chatJson': {
            defaultName: 'Chat Json',
            operation: 'chat',
            nodeType: 'chatJson',
            inputs: [            
                { type:'object', value: null, inputNode:null, inputIdx:null, inputLink:null, socket: getSocketId() }, 
                { type:'string', value: null, inputNode:null, inputIdx:null, inputLink:null, socket: getSocketId() }
            ],
            outputs: [            
                { type:'string', value: null, connections: new Set(), evaluate: null, socket: getSocketId() }
            ],
            tooltip: ''
        },
    }
}