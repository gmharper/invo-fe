import { evaluateNode } from "@/components/page_nodegraph/nodes/evaluate/evaluate";
import type { InputField, StoredNode } from "@/schema/workflow/nodeSchema";
import { useNodesStore, useWorkflowsStore } from "@/state";

const { setValue } = useNodesStore.getState();

function runLoop(workflowId:string) {
    if (!workflowId) return;

    const workflow = useWorkflowsStore.getState().workflows.get(workflowId);
    if (!workflow || !workflow.nodes) return;
    const nodeIds = new Set(workflow?.nodes)

    const nodes:Array<StoredNode> = useNodesStore.getState().getNodes(nodeIds);
    const filteredNodes:Array<StoredNode> = nodes.filter((node:StoredNode) => {
        if (node) return (node.operation==='output')
        else return false
    });

    // Evaluate every output node present in the workflow
    filteredNodes.forEach((node:StoredNode) => {
        if (!node || !node._id || !node.inputs || node.inputs.length < 1) return;

        // Evaulate every input field that the output node has
        node.inputs.forEach((input:InputField) => {
            if (!input.inputNode || input.inputIdx===null || input.inputIdx===undefined) return;
            const _id = input.inputNode;
            const idx = input.inputIdx;

            const resultP:any = evaluateNode(_id, idx);
            if (resultP instanceof Promise) { 
                Promise.resolve(resultP).then((result) => {  
                    // @ts-ignore
                    setValue(node._id, 0, 0, result);
                }) 
                // @ts-ignore
            } else setValue(node._id, 0, 0, resultP);

            switch (node.nodeType) {
                case "outputLog": 
                    if (resultP instanceof Promise) {
                        Promise.resolve(resultP).then((result) => {
                            console.log(result)
                        })
                    } else console.log(resultP)
                    break;
                case "output": break;
            };
        });

    })
};

export default runLoop;