import { create } from 'zustand';
import { subscribeWithSelector } from 'zustand/middleware';
import { z } from 'zod';

import { Node as NodeClass, type InputField, type OutputField } from '../classes/ClassNode';

import { nodeCreated, nodeDeleted, nodeUpdatedDebounced, nodeUpdated } from './signals';
import type { StoredLink } from './nodeLinksStore';

const StoredNodeSchema = z.object({
    id: z.string(),
    name: z.string().nullable(),
    operation: z.string(),
    nodeType: z.string(),
    position: z.object({ x:z.number(), y:z.number()}),
    deps: z.set(z.string()),
    inputs: z.array(z.any()),
    outputs: z.array(z.any()),
    dirty: z.boolean()
});
export type StoredNode = z.infer<typeof StoredNodeSchema>;

const NodePartialSchema = z.object({
    name: z.string().nullable(),
    nodeType: z.string(),
    dirty: z.boolean()
});
export type NodePartial = z.infer<typeof NodePartialSchema>;

const StoredSocketSchema = z.object({
    id: z.string(),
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
    nodesPartial: Map<string, NodePartial>,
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

    changeNodeType: (id:string, newType:string) => void,
    setNode: (id:string, node:StoredNode) => void,
    setNodeProperty: <K extends keyof NodeClass>(
        id: string,
        key: K,
        value: NodeClass[K]
    ) => void,
    setValue: (id:string, inputType:number, idx:number, value:unknown) => void,

    getNodes: () => any,
    getNode: (id:string) => NodeClass|undefined,
    getNodeIds: () => Array<string>,

    getPosition: (id:string) => { x:number, y:number },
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
    hydrated: false,

    nodes: new Map(),
    nodesPartial: new Map(),
    nodeIds: new Set(),
    nodePositions: new Map(),
    nodeDependencies: new Map(),

    sockets: new Map(),
    socketIds: new Set(),

    outputs: new Set(),
};

export const useNodesStore = create<NodesState>() (
    subscribeWithSelector(
        (set, get) => {
            try { return {
                ...initialState,
        
                addNode: (id, node, position) => {
                    set(s => {
                        let newId:string = '';
                        if (!id) newId = crypto.randomUUID();
                        else newId = id;

                        let newNode:StoredNode = {
                            id: newId,
                            name: '',
                            operation: '',
                            nodeType: '',
                            position,
                            deps: new Set(),
                            inputs: [],
                            outputs: [],
                            dirty: false
                        };
                        if (node) newNode = node;
    
                        const outputs = new Set(s.outputs);
                        if (newNode.operation==='output') { 
                            outputs.add(newId) 
                        };
        
                        // NEED TO ADD SOCKETS TOO
                        const next = s.nodes;
                        const nodesPartial = new Map(s.nodesPartial);
                        const nodeIds = new Set(s.nodeIds);
                        const nodeDependencies = new Map(s.nodeDependencies);
                        const nodePositions = s.nodePositions;
                        const socketIds = new Set(s.socketIds);
        
                        s.nodes.set(newId, newNode);
                        nodesPartial.set(newId, { name: newNode.name, nodeType: newNode.nodeType, dirty: false });
                        nodeIds.add(newId);
                        nodeDependencies.set(newId, new Set());
                        nodePositions.set(newId, position);

                        node.inputs.forEach((inputField:InputField, idx:number) => {
                            if (!inputField || !inputField.socket) return;

                            const newSocket:StoredSocket = {
                                id: inputField.socket,
                                nodeId: id,
                                idx,
                                inputType: 0,
                                socketType: inputField.type,
                                inputLink: null,
                                outputLinks: new Set()
                            };
                            s.sockets.set(inputField.socket, newSocket);
                            socketIds.add(inputField.socket);
                        });

                        node.outputs.forEach((outputField:OutputField, idx:number) => {
                            if (!outputField || !outputField.socket) return;

                            const newSocket:StoredSocket = {
                                id: outputField.socket,
                                nodeId: id,
                                idx,
                                inputType: 1,
                                socketType: outputField.type,
                                inputLink: null,
                                outputLinks: new Set()
                            };
                            s.sockets.set(outputField.socket, newSocket);
                            socketIds.add(outputField.socket);
                        });

                        nodeCreated.emit(newId, newNode);
    
                        return { nodes: next, nodeIds, nodesPartial, nodePositions, nodeDependencies, outputs, socketIds };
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
                        
                        if (!s.nodes.has(id)) return s;
                        const node:StoredNode|undefined = s.nodes.get(id);

                        const outputs = new Set(s.outputs);
                        if (outputs.has(id)) outputs.delete(id)
                            
                        const newNodeIds = new Set(s.nodeIds);
                        const newSocketIds = new Set(s.socketIds);
                        
                        s.nodes.delete(id);
                        s.nodesPartial.delete(id);
                        newNodeIds.delete(id);
                        s.nodePositions.delete(id);
                        s.nodeDependencies.delete(id);
    
                        if (!node) return s;
    
                        node.inputs.map((inputField:InputField) => {
                            if (inputField && inputField.hasOwnProperty('socket') && inputField.socket) {
                                s.sockets.delete(inputField.socket);
                                newSocketIds.delete(inputField.socket);
                            };
                        });

                        node.outputs.map((outputField:OutputField) => {
                            if (outputField.hasOwnProperty('socket') && outputField.socket) {
                                s.sockets.delete(outputField.socket);
                                newSocketIds.delete(outputField.socket);
                            };
                        });
    
                        nodeDeleted.emit(id, null);
        
                        return { nodeIds: newNodeIds, socketIds: newSocketIds };
                    }),
        
                changeNodeType: (id, newType) =>
                    set(s => {
                        // import valid types from nodeTypes.js
                        const validTypes:Set<string> = new Set([
                            
                        ]);
    
                        if (!id || !newType || !validTypes.has(newType)) return s;

                        const node = s.nodes.get(id);

                        if (!node) return s;

                        nodeUpdated.emit(id, node);
    
                        return s;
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
                            const inputField = { ...node.inputs[idx] };
                            if (!inputField) return s;

                            inputField.value = value;
                            node.inputs[idx] = inputField;
                        }

                        else if (inputType===1) {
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
                
                // setField: () => {},
        
                // setFieldValue: (nodeId, fieldIdx, value) =>
                //     set(s => {
                //         s.nodes[nodeId].fields[fieldIdx].value = value
        
                //         return { nodes: s.nodes }
                //     }),
                
                getNodes: () => get().nodes,
                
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

                        const node:StoredNode = s.nodes.get(id);
                        node.deps = new Set(node.deps);
                        node.deps.delete(dep);

                        nodeUpdated.emit(id, node);

                        return { nodeDependencies: deps };
                    }),
        
                onLinkMade: (link:StoredLink) =>
                    set(s => {
                        const n = s.nodes;

                        if (!n || !link || !link.id) return s;
                        if (!link.nodeFrom || !link.nodeTo) return s;
                        if (link.idxFrom===null || link.idxTo===null) return s;

                        const { id, nodeFrom, nodeTo, idxFrom, idxTo } = link;
                        
                        if (!n.has(nodeFrom) || !n.has(nodeTo)) return s;
                        if (!n.get(nodeFrom) || !n.get(nodeTo)) return s;
    
                        const NodeFrom:StoredNode|undefined = n.get(link.nodeFrom);
                        const NodeTo:StoredNode|undefined = n.get(link.nodeTo);
                        
                        if (!NodeFrom || !NodeFrom.hasOwnProperty('outputs')) return s;
                        if (idxFrom < 0 || idxFrom >= NodeFrom.outputs.length) return s;
        
                        if (!NodeTo || !NodeTo.hasOwnProperty('inputs')) return s;
                        if (idxTo < 0 || idxTo >= NodeTo.inputs.length) return s;
                        
                        // Add link to node fields
                        NodeFrom.outputs[idxFrom].connections = new Set([...NodeFrom.outputs[idxFrom].connections, id]);

                        NodeTo.inputs[idxTo].inputNode = nodeFrom;
                        NodeTo.inputs[idxTo].inputIdx = idxFrom;
                        NodeTo.inputs[idxTo].inputLink = id;
                        
                        // Add dependency
                        s.addDependency(nodeFrom, nodeTo);
                        nodeUpdated.emit(nodeFrom, NodeFrom);
                        nodeUpdated.emit(nodeTo, NodeTo);
                        
                        // Add link to sockets
                        if (!link.socketFrom || !link.socketTo || !s.sockets.has(link.socketFrom) || !s.sockets.has(link.socketTo)) return {};
                        const SocketFrom:StoredSocket|undefined = s.sockets.get(link.socketFrom);
                        const SocketTo:StoredSocket|undefined = s.sockets.get(link.socketTo);

                        if (!SocketFrom || !SocketFrom.hasOwnProperty('outputLinks')) return {};
                        if (!SocketTo || !SocketTo.hasOwnProperty('inputLinks')) return {};

                        SocketFrom.outputLinks?.add(link.id);
                        SocketTo.inputLink = link.id;
        
                        return { };
                    }),
    
                onLinkRemoved: (link:StoredLink) => {
                    set(s => {
                        const n = s.nodes;
    
                        if (!n || !link || !link.id) return s;
                        if (!link.nodeFrom || !link.nodeTo) return s;
                        if (link.idxFrom===null || link.idxTo===null) return s;
                        
                        const { id, nodeFrom, nodeTo, idxFrom, idxTo } = link;
                        
                        if (!n.has(nodeFrom) || !n.get(nodeFrom)) return s;
                        if (!n.get(nodeTo) || !n.get(nodeTo)) return s;
    
                        const NodeFrom:StoredNode|undefined = n.get(nodeFrom);
                        const NodeTo:StoredNode|undefined = n.get(nodeTo);
                        
                        if (!NodeFrom || !NodeFrom.hasOwnProperty('outputs')) return s;
                        if (!NodeTo || !NodeTo.hasOwnProperty('inputs')) return s;

                        // Add link to node fields
                        NodeFrom.outputs[idxFrom].connections.delete(id);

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

                        SocketFrom.outputLinks?.delete(link.id);
                        SocketTo.inputLink = null;
    
                        return {};
                    });
                },
        
                markDirty: (id) =>
                    set(s => {
                        if (!id || !s.nodes.has(id)) return s;

                        const next = s.nodes;
                        const partial = s.nodesPartial;
                        const deps = s.nodeDependencies;
        
                        const queue:Array<string|undefined> = [id];
        
                        while (queue.length) {
                            const current:string|undefined = queue.shift();
        
                            if (!current) continue;
        
                            const node = next.get(current);
                            const nodePartial = partial.get(current);

                            if (!node || !nodePartial) continue;
                            
                            next.set(current, { ...node, dirty: true });
                            partial.set(current, { ...nodePartial, dirty: true });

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
                    set(s=> {
                        return {
                            initialLoad: true,
                            nodes: new Map(data.nodes ?? []),
                            nodesPartial: new Map(data.nodesPartial ?? []),
                            nodeIds: new Set(data.nodeIds ?? []),
                            nodePositions: new Map(data.nodePositions ?? []),
                            nodeDependencies: new Map(data.nodeDependencies ?? []),
                            sockets: new Map(data.sockets ?? []),
                            socketIds: new Set(data.socketIds ?? []),
                            outputs: new Set(data.outputs ?? [])
                        };
                    }),
        
                reset: () => { 
                    set(initialState);
                }
            }} catch (e) {
                console.error("ZUSTAND INITIALIZER ERROR:", e);
                throw e;
            }
        }, 
    )
);
