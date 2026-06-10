import { Workflow } from "@/classes";

interface pos {
    x:number,
    y:number
};

//// WORKFLOW 1 | Math
const defaultMathNodes = [
    'defaultAdd',
    'defaultSubtract',
    'defaultMultiply',
    'defaultDivide',
    'defaultMin',
    'defaultMax',
    'defaultLThan',
    'defaultGThan',
    'defaultPow',
    'defaultSqrt',
    'defaultInvSqrt',
    'defaultAbs',
    'defaultExp',
    'defaultLog',
    'defaultCeil',
    'defaultFloor',
    'defaultRound',
    'defaultStep',
    'defaultFract',
    'defautMod',
    'defaultConsoleLog',
    'defaultDebugging',
    'defaultDebugNodes',
    'defaultDebugLinks',
    'defaultDebugSockets'
];

const defaultMathNodesPositions = {
    'defaultAdd':           {x:100, y:100},
    'defaultSubtract':      {x:300, y:100},
    'defaultMultiply':      {x:500, y:100},
    'defaultDivide':        {x:700, y:100},
    'defaultPow':           {x:900, y:100},
    'defaultSqrt':          {x:1100, y:100},
    'defaultInvSqrt':       {x:1300, y:100},
    'defaultAbs':           {x:1500, y:100},
    'defaultLog':           {x:1700, y:100},
    'defaultExp':           {x:1900, y:100},
    
    'defaultMin':           {x:100, y:300},
    'defaultMax':           {x:300, y:300},
    'defaultLThan':         {x:500, y:300},
    'defaultGThan':         {x:700, y:300},
    
    'defaultCeil':          {x:100, y:500},
    'defaultFloor':         {x:300, y:500},
    'defaultRound':         {x:500, y:500},
    'defaultStep':          {x:700, y:500},
    'defaultFract':         {x:900, y:500},
    'defaultMod':           {x:1100, y:500},

    'defaultConsoleLog':    {x:1200, y:500},

    'defaultDebugging':     {x:100, y:100},
    'defaultDebugNodes':    {x:200, y:100},
    'defaultDebugLinks':    {x:350, y:100},
    'defaultDebugSockets':  {x:450, y:100}
};

const defaultMathNodesDeps = defaultMathNodes.map((nodeId:string) => [nodeId, new Set<string>()]);

//// WORKFLOW 2 | Inputs & Outputs
const defaultInputsOutputs = [
    'defaultInputWorkflow',
    'defaultInputInventory',
    'defaultInputItem',
    'defaultInputString',
    'defaultInputNumber',
    'defaultInputVector',
    'defaultInputSeed',
    'defaultInputArray',
    'defaultInputTable',
    'defaultInputJson',
    'defaultOutputWorkflow',
    'defaultOutputInventory',
    'defaultOutputItem',
    'defaultOutputNewItem',
    'defaultOutputLog'
];

const defaultInputsOutputsPositions:Record<string, pos> = {
    'defaultInputWorkflow':     { x:-100, y:-100 },
    'defaultInputInventory':    { x:-100, y:0 },
    'defaultInputItem':         { x:-100, y:400 },
    'defaultInputString':       { x:-100, y:800 },
    'defaultInputNumber':       { x:-100, y:900 },
    'defaultInputVector':       { x:-100, y:1000 },
    'defaultInputSeed':         { x:-100, y:1100 },
    'defaultInputArray':        { x:-100, y:1200 },
    'defaultInputTable':        { x:-100, y:1300 },
    'defaultInputJson':         { x:-100, y:1400 },
    'defaultOutputWorkflow':    { x:600, y:600 },
    'defaultOutputInventory':   { x:600, y:700 },
    'defaultOutputItem':        { x:600, y:800 },
    'defaultOutputNewItem':     { x:600, y:900 },
    'defaultOutputLog':         { x:1200, y:500 }
};

const defaultInputsOutputsDeps = defaultInputsOutputs.map((nodeId:string) => [nodeId, new Set<string>([])]);

//// WORKFLOW 3 | Vector Math
const defaultVectorMathNodes = [
    'defaultVectorAdd',
    'defaultVectorSubtract',
    'defaultVectorMultiply',
    'defaultVectorDivide',
    'defaultVectorCrossProduct',
    'defaultVectorDotProduct',
    'defaultVectorDistance',
    'defaultVectorLength',
    'defaultVectorNormalize',
    'defaultOutputLog'
];

const defaultVectorMathPositions:Record<string, pos> = {
    'defaultVectorAdd':             { x:-200, y:-300 },
    'defaultVectorSubtract':        { x:-200, y:0 },
    'defaultVectorMultiply':        { x:-200, y:300 },
    'defaultVectorDivide':          { x:0, y:-300 },
    'defaultVectorCrossProduct':    { x:0, y:0 },
    'defaultVectorDotProduct':      { x:0, y:300 },
    'defaultVectorDistance':        { x:200, y:-300 },
    'defaultVectorLength':          { x:200, y:0 },
    'defaultVectorNormalize':       { x:200, y:300 },
    'defaultOutputLog':             { x:500, y:300 }
};

const UserWorkflows:Record<string,Workflow> = {
    'defaultMath': new Workflow({
        id:'defaultMath',
        name:'Math',
        pan: { x:0, y:0 },
        zoom: 1.0,
        selectedNode: null,
        nodes: new Set(defaultMathNodes),
        nodePositions: new Map(Object.entries(defaultMathNodesPositions)),
        nodeDeps: new Map(),
        links: new Set()
    }),

    'defaultInputsOutputs': new Workflow({
        id:'defaultInputsOutputs',
        name:'Inputs & Outputs',
        pan: { x:0, y:0 },
        zoom: 1.0,
        selectedNode: null,
        nodes: new Set(defaultInputsOutputs),
        nodePositions: new Map(Object.entries(defaultInputsOutputsPositions)),
        nodeDeps: new Map(),
        links: new Set()
    }),

    'defaultVectorMath': new Workflow({
        id:'defaultVectorMath',
        name:'Vector Math',
        pan: { x:0, y:0 },
        zoom: 1.0,
        selectedNode: null,
        nodes: new Set(defaultVectorMathNodes),
        nodePositions: new Map(Object.entries(defaultVectorMathPositions)),
        nodeDeps: new Map(),
        links: new Set()
    })
};


// NEED TO CONVERT WORKFLOWS TO BE SUITABLE FOR USE IN ZUSTAND STORE (because we can't store class instances)
interface StoredWorkflow {
    id: string,
    name: string|null,
    pan: pos,
    zoom: number,
    selectedNode: string|null,
    nodes: Set<string>,
    nodePositions: Map<string, pos>,
    nodeDeps: Map<string, Set<string>>,
    links: Set<string>
};

interface WorkflowPartial {
    name: string|null
};

function convertNode(workflow:Workflow):StoredWorkflow {
    const convertedWorkflow = {
        id: workflow.id,
        name: workflow.name,
        pan: workflow.pan,
        zoom: workflow.zoom,
        selectedNode: workflow.selectedNode,
        nodes: workflow.nodes,
        nodePositions: workflow.nodePositions,
        nodeDeps: workflow.nodeDeps,
        links: workflow.links
    };

    return convertedWorkflow;
};

const ConvertedWorkflows:Map<string, StoredWorkflow> = new Map(
    Object.entries(UserWorkflows).map(([key, workflow]) => 
        [key, convertNode(workflow)]
    )
);

const WorkflowsPartial:Map<string, WorkflowPartial> = new Map(
    Object.entries(UserWorkflows).map(([key, workflow]) =>
        [key, { name: workflow.name}]
    )
);

export { 
    ConvertedWorkflows, WorkflowsPartial, 
    type StoredWorkflow, type WorkflowPartial 
};