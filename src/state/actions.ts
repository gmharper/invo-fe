import { useNodesStore } from "./stores/nodesStore";
import { useLinksStore } from "./stores/nodeLinksStore";
import { useDomStore } from "./stores/domStore";
import type { Socket } from "@/schema/workflow/nodeSchema";
import { useWorkflowsStore } from "./stores/workflowsStore";
import { useCanvasStore } from "./stores/canvasStore";

const { addNode, deleteNode } = useWorkflowsStore.getState();


// WHEN A WORKFLOW IS CREATED
  // emit workflowCreated signal

// WHEN A WORKFLOW IS DELETED
  // emit workflowDeleted signal


// WHEN A NODE IS CREATED
  // emit nodeCreated signal
  // add node to node registry
  // add sockets to socket registry


// WHEN A NODE IS DELETED
  // emit nodeDeleted signal
  // remove node from node registry
  // remove sockets from socket registry
  // delete connecting links


// WHEN A LINK IS CREATED
  // emit linkCreated signal
  // add link to link registry
  // add linkId to node output connections
  // add linkId to node input connection

// WHEN A LINK IS DELETED
  // emit linkDeleted signal
  // remove link from link registry
  // remove linkId from node output connections
  // remove linkId from node input connection


// NODE DELETED
// useNodesStore.subscribe((state, prev) => {
//   for (const [nodeId, node] of prev.nodes) {
//     if (!state.nodes.has(nodeId)) {
//       // node was deleted
//       const linksStore = useLinksStore.getState();
//       const domStore = useDomStore.getState();
      
//       node.hasOwnProperty('inputs') && node.inputs && node.inputs.map((input:any) => {
//         linksStore.deleteLink(input.connection);
        
//         if (input && input.hasOwnProperty('socket') && input.socket) {
//           domStore.registerSocket(input.socket, null);
//           // need to delete sockets too from linksStore
//         };
//       });
      
//       node.hasOwnProperty('outputs') && node.outputs && node.outputs.map((output:any) => {
//         output.connections.map((connection:string) => {
//           linksStore.deleteLink(connection);
//         });
        
//         if (output && output.hasOwnProperty('socket') && output.socket) {
//           domStore.registerSocket(output.socket, null);
//             // need to delete sockets too from linksStore
//           };
//         });
        
//         domStore.registerNode(nodeId, null);
//       };
//     };
//   });


// LINK CREATED
// useLinksStore.subscribe((state, prev) => {
//   for (const [linkId, link] of state.links) {
//     if (!prev.links.has(linkId)) {
//       // link was created
//       if (!link || !link.socketFrom || !link.socketTo) return;

//       const nodesStore = useNodesStore.getState();

//       const socketFrom:Socket|undefined = nodesStore.sockets.get(link.socketFrom);
//       const socketTo:Socket|undefined = nodesStore.sockets.get(link.socketTo);

//       console.log(socketFrom, socketTo)

//       if (!socketFrom || !socketTo) return;
//       if (!socketFrom.nodeId || !socketTo.nodeId || socketFrom.idx===null || socketTo.idx===null ) return;

//       nodesStore.linkMade(linkId, socketFrom.nodeId, socketFrom.idx, socketTo.nodeId, socketTo.idx);
//     };
//   };
// });

// LINK DELETED
// useLinksStore.subscribe((state, prev) => {
//   for (const [linkId, link] of prev.links) {
//     if (!state.links.has(linkId)) {
//       // link was deleted
//       if (!link || !link.socketFrom || !link.socketTo) return;

//       const nodesStore = useNodesStore.getState();
//       const domStore = useDomStore.getState();

//       const socketFrom:Socket|undefined = nodesStore.sockets.get(link.socketFrom);
//       const socketTo:Socket|undefined = nodesStore.sockets.get(link.socketTo);

//       if (!socketFrom || !socketTo) return;
//       if (!socketFrom.nodeId || !socketTo.nodeId) return;

//       nodesStore.linkRemoved(linkId, socketFrom.nodeId, socketTo.nodeId);

//       domStore.registerLink(linkId, null);
//     };
//   };
// });