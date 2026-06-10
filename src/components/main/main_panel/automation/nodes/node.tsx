// IMPORTS
import { memo, useCallback, useRef, useState, type Dispatch, type RefObject, type SetStateAction } from "react";

import { useCanvasStore, useMenusStore, useNodesStore, type StoredNode } from '@/state/';
import { Z } from '@/tools/';

// COMPONENTS
import { GetNode } from ".";
import { NodeTag } from "./style";
import { FloatingPortal } from "@floating-ui/react";
import { Tooltip } from "react-tooltip";
import { BlockToast } from "@/components/style/toast";

// TYPES
import { useDomStore } from "@/state/domStore";
import type { InputField, OutputField } from "@/classes/ClassNode";

// STYLING

const { openMenu } = useMenusStore.getState();
const { setSelectedNode } = useCanvasStore.getState();
const { registerNode } = useDomStore.getState();

const Node = memo(function Node({ nodeId }:{
    nodeId:string,
}):React.JSX.Element {
    const [toastOpen, setToastOpen] = useState<boolean>(false);

    const isSelected:boolean = useCanvasStore(s => s.selectedNode===nodeId);

    const node:StoredNode|null|undefined = useNodesStore(s => s.nodes.get(nodeId));

    const nodeRef = useCallback((el:HTMLElement|null) => {
        registerNode(nodeId, el)
    }, [nodeId, registerNode]);

    return (
        <>
            <div className={'node relative flex flex-col min-w-40 w-full h-full rounded-md hover:ring-3 hover:ring-white ' 
                +(node?.dirty? 'bg-red-500 ' : 'bg-zinc-800 ')
                +((isSelected)? 'ring-3 ring-white ' : ' ')
            }
                style={{ 
                    pointerEvents: 'auto',
                    zIndex: Z['node'],
                }}
                key={nodeId}
                ref={nodeRef}
                onPointerDown={(e:any) => {
                    e.stopPropagation()
                    e.preventDefault()
                }}
                onPointerUp={(e:any) => {
                    e.stopPropagation()
                }}
                onPointerOver={(e) => {
                    e.stopPropagation()

                    setToastOpen(true);
                    //const target = e.target as HTMLElement
                    //if (target.closest('.socket')) return
                }}
                onPointerOut={(e) => {
                    e.stopPropagation();

                    setToastOpen(false);
                }}
                onContextMenu={(e:any) => {
                    e.stopPropagation()
                    e.preventDefault()
                    setSelectedNode(nodeId)  
                    
                    const ref = document.getElementById('mouse_reference');
                    if (!ref) return console.log('no ref!');
                    
                    ref.style.top = `${e.clientY}px`
                    ref.style.left = `${e.clientX}px`
                    openMenu('nodeContext', ref)
                }}     
            >
                <NodeTag nodeId={nodeId}/>
                <div className='p-1'>
                    <GetNode nodeId={nodeId} node={node} />
                </div>
            </div>
            
            <Tooltip id='node_tooltip' place='bottom' />
            <NodeToast open={toastOpen} setOpen={setToastOpen} nodeId={nodeId} node={node} />
        </>
    )
});

function NodeToast({ open, setOpen, nodeId, node }:{
    open:boolean,
    setOpen:Dispatch<SetStateAction<boolean>>,
    nodeId:string,
    node:StoredNode|null|undefined
}):React.JSX.Element {
    let rowStyle = 'flex flex-row gap-x-1 ';
    let pStyle = 'white text-xs truncate ';

    if (!node) return <></>;

    return (
        <FloatingPortal>
            <BlockToast open={open} setOpen={setOpen} position={'right'}>
                <div className='w-100'>
                    <div className={rowStyle}>
                        <p className={pStyle +'flex min-w-24 w-24'}>Node id</p>
                        <p className={pStyle}>{ node?.id ?? '' }</p>
                    </div>

                    <div className={rowStyle}>
                        <p className={pStyle +'flex min-w-24 w-24'}>Position</p>
                        <p className={pStyle}>{ String(node?.position.x ?? 'null') + ', ' +String(node?.position.y ?? 'null') }</p>
                    </div>

                    <div className={rowStyle}>
                        <p className={pStyle +'flex min-w-24 w-24'}>Node name</p>
                        <p className={pStyle}>{ node?.name ?? '' }</p>
                    </div>

                    <div className={rowStyle}>
                        <p className={pStyle +'flex min-w-24 w-24'}>Operation</p>
                        <p className={pStyle}>{ node?.operation ?? '' }</p>
                    </div>
                    
                    <div className={rowStyle}>
                        <p className={pStyle +'flex min-w-24 w-24'}>Type</p>
                        <p className={pStyle}>{ node?.nodeType ?? '' }</p>
                    </div>

                    <div className={rowStyle}>
                        <p className={pStyle +'flex min-w-24 w-24'}>is dirty</p>
                        <p className={pStyle}>{ String(node?.dirty) ?? '' }</p>
                    </div>

                    <div className='divider h=[1px]' />

                    { node.hasOwnProperty('inputs') && node?.inputs && node.inputs.length > 0 &&     
                        <>
                            <div className={rowStyle}>
                                <p className={pStyle +'flex min-w-16 w-16'}>Inputs</p>
                            </div>
                        
                            <table>
                                <tbody>
                                <tr className={rowStyle}>
                                    <th className={pStyle +'flex min-w-8 w-8'}>idx</th>
                                    <th className={pStyle +'flex min-w-16 w-16'}>socket type</th>
                                    <th className={pStyle +'flex min-w-16 w-16'}>socket id</th>
                                    <th className={pStyle +'flex min-w-16 w-16'}>input node</th>
                                    <th className={pStyle +'flex min-w-16 w-16'}>input idx</th>
                                    <th className={pStyle +'flex min-w-16 w-16'}>input link</th>
                                    <th className={pStyle +'flex min-w-16 w-16'}>value</th>
                                </tr>
                            {
                                node?.inputs.map((inputField:InputField, idx:number) =>
                                    <tr className={rowStyle}>
                                        <td className={pStyle +'flex min-w-8 w-8'}>{ idx }</td>
                                        <td className={pStyle +'flex min-w-16 w-16'}>{ inputField?.type ?? 'null' }</td>
                                        <td className={pStyle +'flex min-w-16 w-16'}>{ inputField?.socket ?? 'null' }</td>
                                        <td className={pStyle +'flex min-w-16 w-16'}>{ inputField?.inputNode ?? 'null' }</td>
                                        <td className={pStyle +'flex min-w-16 w-16'}>{ inputField?.inputIdx ?? 'null' }</td>
                                        <td className={pStyle +'flex min-w-16 w-16'}>{ inputField?.inputLink ?? 'null' }</td>
                                        <td className={pStyle +'flex min-w-16 w-16'}>{ String(inputField?.value) ?? 'null' }</td>
                                    </tr>
                                )
                            }
                                </tbody>
                            </table>
                        </>
                    }

                    <div className='divider h=[1px]' />

                    { node.hasOwnProperty('outputs') && node?.outputs && node.outputs.length > 0 &&
                        <>
                            <div className={rowStyle}>
                                <p className={pStyle +'flex min-w-16 w-16'}>Outputs</p>
                            </div>

                            <table>
                                <tbody>
                                <tr className={rowStyle}>
                                    <th className={pStyle +'flex min-w-8 w-8'}>idx</th>
                                    <th className={pStyle +'flex min-w-16 w-16'}>socket type</th>
                                    <th className={pStyle +'flex min-w-16 w-16'}>socket id</th>
                                    <th className={pStyle +'flex min-w-16 w-16'}>connections</th>
                                    <th className={pStyle +'flex min-w-16 w-16'}>value</th>
                                </tr>
                            {
                                node?.outputs.map((outputField:OutputField, idx:number) =>
                                    <tr className={rowStyle}>
                                        <td className={pStyle +'flex min-w-8 w-8'}>{ idx }</td>
                                        <td className={pStyle +'flex min-w-16 w-16'}>{ outputField?.type ?? 'null' }</td>
                                        <td className={pStyle +'flex min-w-16 w-16'}>{ outputField?.socket ?? 'null' }</td>
                                        <td className={pStyle +'flex min-w-16 w-16'}>{ outputField?.connections?.keys.length ?? 'null' }</td>
                                        <td className={pStyle +'flex min-w-16 w-16'}>{ String(outputField?.value) ?? 'null' }</td>
                                    </tr>
                                )
                            }
                                </tbody>
                            </table>
                        </>
                    }
                </div>
            </BlockToast>
        </FloatingPortal>
    )
};

export default Node;