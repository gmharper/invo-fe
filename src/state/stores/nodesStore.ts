import { create } from 'zustand';
import { subscribeWithSelector } from 'zustand/middleware';
import { z } from 'zod';

import { type StoredNode, InputFieldSchema, OutputFieldSchema, type InputField, type OutputField } from '../../schema/workflow/nodeSchema';

import { nodeCreated, nodeDeleted, nodeUpdatedDebounced, nodeUpdated } from '../signals';
import type { StoredLink } from '../stores/nodeLinksStore';

import { allNodeTypes } from '@/types/node';
import { generateId } from '@/schema/generateId';

const StoredSocketSchema = z.object({
    _id: z.string(),
    nodeId: z.string().nullable(),
    idx: z.number().min(0).nullable(),
    inputType: z.number().nullable(),
    socketType: z.string().nullable(),
    inputLink: z.string().nullable().optional(),
    outputLinks: z.set(z.string()).optional()
});
export type StoredSocket = z.infer<typeof StoredSocketSchema>;

export interface NodesState {
    initialLoad: boolean,
    hydrated: boolean,

    nodes: Map<string, StoredNode>, // contains sets: (sockets) && interfaces: (InputField, OutputField)
    nodeIds: Set<string>,
    nodePositions: Map<string, {x:number, y:number}>,
    nodeDependencies: Map<string, Set<string>>, // set need to be persisted

    sockets: Map<string, StoredSocket>, // Socket is an interface
    socketIds: Set<string>,

    outputs: Set<string>,

    addNode: (id:string, node:StoredNode, position:{ x:number, y:number }) => string,
    setSocket: (socketId:string, socket:StoredSocket) => void,
    registerSocket: (nodeId:string, socketId:string, socket:StoredSocket|null) => void,
    deleteNode: (id:string) => void,

    changeNodeType: (id:string, operation:string, newType:string) => void,
    setNode: (id:string, node:StoredNode) => void,
    setNodeProperty:(
        id: string,
        key: K,
        value: any[K]
    ) => void,
    setValue: (id:string, inputType:number, idx:number, value:unknown) => void,
    addField: (type:string, id:string, field:InputField|OutputField) => void,
    removeField: (type:string, id:string, idx:number) => void,
    moveField: (type:string, id:string, from:number, to:number) => void,

    getNodes: (nodeIds:Set<string>) => Array<StoredNode>,
    getNode: (id:string) => any|undefined,
    getNodeIds: () => Array<string>,

    getPosition: (id:string) => { x:number, y:number }|undefined,
    setPosition: (id:string, position:{ x:number, y:number }) => void,

    onLinkMade: (link:StoredLink) => void,
    onLinkRemoved: (link:StoredLink) => void,

    markDirty: (id:string) => void,
    addDependency: (id:string, dep:string) => void,
    removeDependency: (id:string, dep:string) => void,

    hydrateFromData: (data:any) => void,
    reset: () => void
};

const initialState = {
    initialLoad: false,

    nodes: new Map(),
    nodeIds: new Set([]),
    nodePositions: new Map(),
    nodeDependencies: new Map(),

    sockets: new Map(),
    socketIds: new Set([]),

    outputs: new Set([]),
};

export const useNodesStore = create<NodesState>() (
    subscribeWithSelector(
        (set, get) => ({
            ...initialState,
            hydrated: false,
    
            addNode: (id, node, position) => {
                set(s => {
                    let newId:string = '';
                    if (!id) newId = generateId();
                    else newId = id;

                    let newNode:StoredNode = {
                        _id: newId,
                        name: '',
                        operation: '',
                        nodeType: '',
                        position,
                        deps: new Set(),
                        inputs: [],
                        outputs: [],
                        dirty: false,
                        expanded: true
                    };
                    if (node) newNode = node;

                    const outputs = new Set(s.outputs);
                    if (newNode.operation==='output') { 
                        outputs.add(newId) 
                    };
    
                    // NEED TO ADD SOCKETS TOO
                    const next = s.nodes;
                    const nodeIds = new Set(s.nodeIds);
                    const nodeDependencies = new Map(s.nodeDependencies);
                    const nodePositions = s.nodePositions;
                    const socketIds = new Set(s.socketIds);
    
                    s.nodes.set(newId, newNode);
                    nodeIds.add(newId);
                    nodeDependencies.set(newId, new Set());
                    nodePositions.set(newId, position);

                    node.inputs?.forEach((inputField:InputField, idx:number) => {
                        if (!inputField || !inputField.socket) return;

                        const newSocket:StoredSocket = {
                            _id: inputField.socket,
                            nodeId: id,
                            idx,
                            inputType: 0,
                            socketType: inputField.type ?? 'any',
                            inputLink: null,
                            outputLinks: new Set()
                        };
                        s.sockets.set(inputField.socket, newSocket);
                        socketIds.add(inputField.socket);
                    });

                    node.outputs?.forEach((outputField:OutputField, idx:number) => {
                        if (!outputField || !outputField.socket) return;

                        const newSocket:StoredSocket = {
                            _id: outputField.socket,
                            nodeId: id,
                            idx,
                            inputType: 1,
                            socketType: outputField.type ?? 'any',
                            inputLink: null,
                            outputLinks: new Set()
                        };
                        s.sockets.set(outputField.socket, newSocket);
                        socketIds.add(outputField.socket);
                    });

                    nodeCreated.emit(newId, newNode);

                    return { nodes: next, nodeIds, nodePositions, nodeDependencies, outputs, socketIds };
                });

                return id;
            },

            registerSocket: (nodeId, socketId, socket) => 
                set(s => {
                    if (!nodeId || !socketId || !socket) return s;
                    if (!s.nodes || !s.nodes.has(nodeId)) return s;
                    if (!s.nodes.get(nodeId) || !s.nodes.get(nodeId)?.hasOwnProperty('sockets')) return s;

                    const socketIds = new Set(s.socketIds);

                    s.sockets.set(socketId, socket);
                    socketIds.add(socketId);

                    return { socketIds };
                }),

            setSocket: (socketId, socket) =>
                set(s => {
                    if (!socketId || !socket || !s.socketIds.has(socketId)) return s;

                    s.sockets.set(socketId, socket);

                    return { };
                }),
            
            deleteNode: (id) =>
                set(s => {
                    if (!id || !s.nodeIds.has(id)) return s;

                    const next = new Map(s.nodes);
                    const nodeIds = new Set(s.nodeIds);
                    const socketIds = new Set(s.socketIds);
                    const nodePositions = new Map(s.nodePositions);
                    const nodeDependencies = new Map(s.nodeDependencies);
                    
                    if (!s.nodes.has(id)) return s;
                    const node:StoredNode|undefined = s.nodes.get(id);

                    const outputs = new Set(s.outputs);
                    if (outputs.has(id)) outputs.delete(id)
                        
                    next.delete(id);
                    nodeIds.delete(id);
                    nodePositions.delete(id);
                    nodeDependencies.delete(id);

                    if (!node) return s;

                    node.inputs?.map((inputField:InputField) => {
                        if (inputField && inputField.hasOwnProperty('socket') && inputField.socket) {
                            s.sockets.delete(inputField.socket);
                            socketIds.delete(inputField.socket);
                        };
                    });

                    node.outputs?.map((outputField:OutputField) => {
                        if (outputField.hasOwnProperty('socket') && outputField.socket) {
                            s.sockets.delete(outputField.socket);
                            socketIds.delete(outputField.socket);
                        };
                    });

                    nodeDeleted.emit(id, null);
    
                    return { nodes:next, nodeIds, socketIds, nodePositions, nodeDependencies };
                }),
    
            changeNodeType: (id, operation, newType) =>
                set(s => {
                    if (!id || !operation || !newType) return s;
                    

                    if (!Object.keys(allNodeTypes).includes(operation)) return s;
                    const nodeTypes = allNodeTypes[operation]();
                    if (!Object.keys(nodeTypes).includes(newType)) return s;

                    const next = new Map(s.nodes);
                    if (!next) return s;

                    const node = { ...next.get(id) };
                    if (!node) return s;

                    node.operation = operation;
                    node.nodeType = newType;

                    next.set(id, node);

                    nodeUpdated.emit(id, node);

                    return { nodes: next };
                }),
    
            setNode: (id, node) =>
                set(s => {
                    const next = new Map(s.nodes);
                    const old = next.get(id);
                    if (!old) return {};
    
                    next.set(id, { ...old, ...node });

                    return { nodes: next };
                }),
    
            setNodeProperty: (id, key, value) =>
                set(s => {
                    if (!id || !key) return s;

                    const next = new Map(s.nodes);
                    const node = next.get(id);
    
                    if (!node) throw new Error(`Node ${id} not found`)
    
                    const updated = {
                        ...node,
                        [key]: value
                    };
    
                    next.set(id, updated);
                    nodeUpdated.emit(id, node);

                    return { nodes: next };
                }),
    
            setValue: (id, inputType, idx, value) => 
                set(s => {
                    if (!id || inputType===null || idx===null) return s;

                    const next = new Map(s.nodes);

                    if (!next.has(id) || !next.get(id)) return s;

                    const node:StoredNode = { ...next.get(id) };
                    if (!node) throw new Error(`Node ${id} not found`);

                    if (inputType===0) { 
                        if (!node.inputs) return s;
                        const inputField = { ...node.inputs[idx] };
                        if (!inputField) return s;

                        inputField.value = value;
                        node.inputs[idx] = inputField;
                    }

                    else if (inputType===1) {
                        if (!node.outputs) return s;
                        const outputField = { ...node.outputs[idx] };
                        if (!outputField) return s;

                        outputField.value = value;
                        node.outputs[idx] = outputField;
                    };

                    next.set(id, node);
    
                    s.markDirty(id);
                    nodeUpdatedDebounced.emit(id, node);

                    return { nodes: next };
                }),
            
            addField: (type, id, field) =>
                set(s => {
                    if (!id || !type) return s;
                    const next = new Map(s.nodes);
                    if (!next || !next.has(id)) return s;

                    const node = { ...next.get(id) };
                    if (!node) return s;

                    if (type==='input') {
                        const parsedField = InputFieldSchema.parse(field);

                        node?.inputs?.push(parsedField);
                    } else if (type==='output') {
                        const parsedField = OutputFieldSchema.parse(field);

                        node?.outputs?.push(parsedField);
                    };

                    next.set(id, node);
                    nodeUpdated.emit(id, node);

                    return { nodes: next };
                }),

            removeField: (type, id, idx) =>
                set(s => {
                    if (!id || !type) return s;
                    const next = new Map(s.nodes);
                    if (!next || !next.has(id)) return s;

                    const node = { ...next.get(id) };
                    if (!node) return s;
                    
                    if (type==='input') {
                        node.inputs = node.inputs?.filter((_value:any, i:number) => i !== idx);
                    } else if (type==='output') {
                        node.outputs = node.outputs?.filter((_value:any, i:number) => i !== idx)
                    };

                    next.set(id, node);
                    nodeUpdated.emit(id, node);

                    return { nodes: next };
                }),

            moveField: (type, id, from, to) =>
                set(s => {
                    if (!id || !type || from < 0 || to < 0) return s;
                    const next = new Map(s.nodes);
                    if (!id || !type || !next || !next.has(id)) return s;

                    const node = { ...next.get(id) };
                    if (!node) return s;

                    if (type==='input') {
                        if (!node.inputs || node.inputs.length < 2 || from >= node.inputs.length || to >= node.inputs.length) return s;

                        const fieldTo = { ...node.inputs[to] };
                        node.inputs[to] = { ...node.inputs[from] };
                        node.inputs[from] = fieldTo
                    } else if (type==='output') {
                        if (!node.outputs || node.outputs.length < 2 || from >= node.outputs.length || to >= node.outputs.length) return s;
                        
                        const fieldTo = { ...node.outputs[to] };
                        node.outputs[to] = { ...node.outputs[from] };
                        node.outputs[from] = fieldTo;
                    };

                    next.set(id, node);
                    nodeUpdated.emit(id, node);

                    return { nodes: next };
                }),
            
            // setField: () => {},
    
            // setFieldValue: (nodeId, fieldIdx, value) =>
            //     set(s => {
            //         s.nodes[nodeId].fields[fieldIdx].value = value
    
            //         return { nodes: s.nodes }
            //     }),
            
            getNodes: (nodeIds) => {
                if (!nodeIds) return []

                const nodes = get().nodes;
                if (!nodes) return []

                const newNodes:Array<StoredNode> = [...nodes].map(([_id, node]:[_id:string, node:StoredNode]) => {
                    if (node && nodeIds.has(_id)) return node;
                })

                return newNodes;
            },

            getNode: (id) => get().nodes.get(id),
            
            getNodeIds: () => Object.keys(get().nodes),
            
            // POSITION
            getPosition: (id) => get().nodePositions.get(id),
    
            setPosition: (id, position) => 
                set(s => {
                    if (!id || !s.nodes.has(id) || !s.nodes.get(id) || !position) return s;

                    const next = new Map(s.nodePositions);
                    const node = s.nodes.get(id);

                    if (!node) return s;

                    next.set(id, position);
                    node.position = position;
                    
                    nodeUpdatedDebounced.emit(id, node, { delay: 100 });

                    return { nodePositions: next };
                }),
    
            addDependency: (id, dep) =>
                set(s => {
                    if (!id || !dep) return s;
                    if (!s.nodes.has(id) || !s.nodes.get(id)) return s;

                    const deps = s.nodeDependencies;
                    const setForNode = new Set(deps.get(id)) ?? new Set();
    
                    setForNode.add(dep);
                    deps.set(id, setForNode);

                    const node:StoredNode = s.nodes.get(id);
                    node.deps = new Set(node.deps);
                    node.deps.add(dep);

                    if (node.dirty) s.markDirty(dep);

                    nodeUpdated.emit(id, node);

                    return { nodeDependencies: deps };
                }),

            removeDependency: (id, dep) =>
                set( s => {
                    if (!id || !dep) return s;
                    if (!s.nodes.has(id) || !s.nodes.get(id)) return s;

                    const deps = s.nodeDependencies;
                    const setForNode = new Set(deps.get(id)) ?? new Set();
    
                    setForNode.delete(dep);
                    deps.set(id, setForNode);

                    const node = s.nodes.get(id);
                    if (!node) return s;
                    node.deps = new Set(node.deps);
                    node.deps.delete(dep);

                    nodeUpdated.emit(id, node);

                    return { nodeDependencies: deps };
                }),
    
            onLinkMade: (link:StoredLink) =>
                set(s => {
                    const next = new Map(s.nodes);
                    const newSockets = new Map(s.sockets);
                    const n = s.nodes;

                    if (!n || !link || !link._id) return s;
                    if (!link.nodeFrom || !link.nodeTo) return s;
                    if (link.idxFrom===null || link.idxTo===null) return s;

                    const { _id, nodeFrom, nodeTo, idxFrom, idxTo } = link;
                    
                    if (!next.has(nodeFrom) || !next.has(nodeTo)) return s;
                    const NodeFrom:StoredNode|undefined = { ...next.get(link.nodeFrom) };
                    const NodeTo:StoredNode|undefined = { ...next.get(link.nodeTo) };
                    
                    if (!NodeFrom || !NodeFrom.hasOwnProperty('outputs') || !NodeFrom.outputs) return s;
                    if (idxFrom < 0 || idxFrom >= NodeFrom.outputs.length) return s;
    
                    if (!NodeTo || !NodeTo.hasOwnProperty('inputs') || !NodeTo.inputs) return s;
                    if (idxTo < 0 || idxTo >= NodeTo.inputs.length) return s;
                    
                    // Add link to node fields
                    NodeFrom.outputs[idxFrom].connections = new Set([...NodeFrom.outputs[idxFrom].connections, _id]);

                    NodeTo.inputs[idxTo].inputNode = nodeFrom;
                    NodeTo.inputs[idxTo].inputIdx = idxFrom;
                    NodeTo.inputs[idxTo].inputLink = _id;
                    
                    // Add link to sockets
                    if (!link.socketFrom || !link.socketTo || !s.sockets.has(link.socketFrom) || !s.sockets.has(link.socketTo)) return {};
                    const SocketFrom:StoredSocket|undefined = { ...s.sockets.get(link.socketFrom) };
                    const SocketTo:StoredSocket|undefined = { ...s.sockets.get(link.socketTo) };
                    
                    if (!SocketFrom || !SocketFrom.hasOwnProperty('outputLinks')) return {};
                    if (!SocketTo || !SocketTo.hasOwnProperty('inputLinks')) return {};
                    
                    SocketFrom.outputLinks?.add(link._id);
                    SocketTo.inputLink = link._id;
                    
                    next.set(nodeFrom, NodeFrom);
                    next.set(nodeTo, NodeTo);
                    newSockets.set(link.socketFrom, SocketFrom);
                    newSockets.set(link.socketTo, SocketTo);
                    
                    // Add dependency
                    s.addDependency(nodeFrom, nodeTo);
                    nodeUpdated.emit(nodeFrom, NodeFrom);
                    nodeUpdated.emit(nodeTo, NodeTo);

                    return { nodes:next, sockets:newSockets };
                }),

            onLinkRemoved: (link:StoredLink) => {
                set(s => {
                    const n = s.nodes;

                    if (!n || !link || !link._id) return s;
                    if (!link.nodeFrom || !link.nodeTo) return s;
                    if (link.idxFrom===null || link.idxTo===null) return s;
                    
                    const { _id, nodeFrom, nodeTo, idxFrom, idxTo } = link;
                    
                    if (!n.has(nodeFrom) || !n.get(nodeFrom)) return s;
                    if (!n.get(nodeTo) || !n.get(nodeTo)) return s;

                    const NodeFrom:StoredNode|undefined = n.get(nodeFrom);
                    const NodeTo:StoredNode|undefined = n.get(nodeTo);
                    
                    if (!NodeFrom || !NodeFrom.hasOwnProperty('outputs') || !NodeFrom.outputs) return s;
                    if (!NodeTo || !NodeTo.hasOwnProperty('inputs') || !NodeTo.inputs) return s;

                    // Add link to node fields
                    NodeFrom.outputs[idxFrom].connections.delete(_id);

                    NodeTo.inputs[idxTo].inputNode = null;
                    NodeTo.inputs[idxTo].inputIdx = null;
                    NodeTo.inputs[idxTo].inputLink = null;

                    s.removeDependency(nodeFrom, nodeTo);
                    nodeUpdated.emit(nodeFrom, { ...NodeFrom });
                    nodeUpdated.emit(nodeTo, { ...NodeTo });

                    // Add link to sockets
                    if (!link.socketFrom || !link.socketTo || !s.sockets.has(link.socketFrom) || !s.sockets.has(link.socketTo)) return {};
                    const SocketFrom:StoredSocket|undefined = s.sockets.get(link.socketFrom);
                    const SocketTo:StoredSocket|undefined = s.sockets.get(link.socketTo);

                    if (!SocketFrom || !SocketFrom.hasOwnProperty('outputLinks')) return {};
                    if (!SocketTo || !SocketTo.hasOwnProperty('inputLinks')) return {};

                    SocketFrom.outputLinks?.delete(link._id);
                    SocketTo.inputLink = null;

                    return {};
                });
            },
    
            markDirty: (id) =>
                set(s => {
                    if (!id || !s.nodes.has(id)) return s;

                    const next = s.nodes;
                    const deps = s.nodeDependencies;
    
                    const queue:Array<string|undefined> = [id];
    
                    while (queue.length) {
                        const current:string|undefined = queue.shift();
    
                        if (!current) continue;
    
                        const node = next.get(current);

                        if (!node) continue;
                        
                        next.set(current, { ...node, dirty: true });

                        nodeUpdated.emit(current, { ...node, dirty: true });
                        
                        const dependents = deps.get(current);
                        if (!dependents) continue;
    
                        for (const child of dependents) queue.push(child);
                    };
    
                    return {};
                }),

            compute: (id) =>
                set(s => {
                    if (!id || !s.nodes.has(id)) return s;

                    const next = s.nodes;
                    if (!next || !next.get(id)) return s;
                    next.get(id).dirty = false;

                    return {};
                }),

            hydrateFromData: (data:any) => 
                {
                    return {
                        initialLoad: true,
                        hydrated: true,
                        nodes: new Map(data.nodes ?? []),
                        nodeIds: new Set(data.nodeIds ?? []),
                        nodePositions: new Map(data.nodePositions ?? []),
                        nodeDependencies: new Map(data.nodeDependencies ?? []),
                        sockets: new Map(data.sockets ?? []),
                        socketIds: new Set(data.socketIds ?? []),
                        outputs: new Set(data.outputs ?? []),
                    };
                },
    
            reset: () => { 
                set(initialState);
            }
        }), 
    )
);
