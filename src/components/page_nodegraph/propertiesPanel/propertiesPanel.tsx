// IMPORTS
import { useEffect, useState } from 'react';
import { useNodesStore, useCanvasStore, type StoredNode, useMenusStore } from '@/state';
import { Z } from "@/tools";

// COMPONENTS
import { PanelResizer, OpenPanelButton } from "@/components/style";
import { ArrowUturnLeftIcon } from "@heroicons/react/24/outline"
import { Field } from "../nodes";
import { rowStyling, fieldStyling, headingStyling, pHStyling, pStyling } from '../nodes/style';

import GroupSocketsList from './groupSocketsList';

const { setNodeProperty } = useNodesStore.getState();
const { toggleMenu } = useMenusStore.getState();

const { setPanel } = useCanvasStore.getState();

const labelWidth = 'w-40 ';

function PropertiesPanel() {
    const selectedNode = useCanvasStore(s => s.selectedNode);
    const propertiesPanel = useCanvasStore(s => s.propertiesPanel);

    const groupNodeId = useCanvasStore(s => s.currentGroupNode);
    const node:StoredNode|null|undefined = useNodesStore(s => {
        if (!selectedNode || !s.nodes || !s.nodes.has(selectedNode) || !s.nodes.get(selectedNode)) return null;
        const node = s.nodes.get(selectedNode);
        if (!node) return null;

        return node;
    });

    const [panelWidth, setPanelWidth] = useState<number>(256);

    function panelResize(dx:number) {
        setPanelWidth(panelWidth -dx);
        setPanel('canvasProperties', { ...propertiesPanel, width: panelWidth -dx })
    };

    function panelOpen(open:boolean) {
        setPanel('canvasProperties', { ...propertiesPanel, open });
    };

    useEffect(() => {
        if (!propertiesPanel) return;

        setPanelWidth(propertiesPanel.width ?? 256);
    }, []);

    useEffect(() => {
        if (propertiesPanel?.open) setPanelWidth(propertiesPanel?.width ?? 256);
        else setPanelWidth(0);
    }, [propertiesPanel?.open]);

    return (
        <div className={'bar relative flex flex-col w-full h-full border-l-1 border-zinc-900'}
            style={{ zIndex:Z['canvas_widgets'] }}
        >
            { /* OPEN PANEL BUTTON */ }
            <OpenPanelButton open={propertiesPanel?.open} setOpen={panelOpen} direction='horizontal' side='right' />
            
            { /* PANEL */ }
            <div className={'relative flex flex-col w-full h-full space-y-2 '}
                style={{
                    zIndex: Z['canvas_widgets']
                }}
            >
            { node &&
                <div className='flex flex-col bg-zinc-800 rounded-md p-1 space-y-1'>
                    <p className={pHStyling}>Node Properties</p>

                    <div className={rowStyling}>
                        <p className={pStyling +labelWidth}>Id</p>
                        <p className={pStyling +'w-full'}>{ node.hasOwnProperty('id')? node._id : '' }</p>
                    </div>

                    { /* NODE NAME */ }
                    <div className={rowStyling}>
                        <p className={pStyling +labelWidth}>Name</p>
                        <input className='input flex w-full h-full darker rounded-md white text-xs '
                            style={{
                                cursor: 'text'
                            }}
                            value={ node.name ?? '' }
                            onChange={(e:any) => {
                                if (!selectedNode) return;

                                setNodeProperty(selectedNode, 'name', e.target.value);
                            }}
                        />
                    </div>
                    
                    { /* NODE OPERATION */ }
                    <div className={rowStyling}>
                        <p className={pStyling +labelWidth}>Operation</p>
                        <p className={pStyling +'w-full'}>{ node.hasOwnProperty('operation')? node.operation : '' }</p>
                    </div>

                    { /* NODE TYPE */ }
                    <div className={rowStyling}>
                        <p className={pStyling +labelWidth}>Node Type</p>
                        <div className='dropdown flex w-full h-full cursor-pointer'
                            onClick={(e) => {
                                if (!selectedNode) return;
                                
                                toggleMenu('addNode', { open:true, el:e.currentTarget, type:'set', id:selectedNode });
                            }}
                        >
                            <p className={pStyling +'w-full'}>{ node.hasOwnProperty('nodeType')? node.nodeType : '' }</p>
                        </div>
                    </div>

                    { /* COLOR */ }
                    <div className={rowStyling}>
                        <p className={pStyling +labelWidth}>Color</p>

                        <div className='flex flex-row w-full h-full'
                            style={{
                                width: '70%'
                            }}
                        >
                            <div className='button_square flex p-[2px]'
                                style={{
                                    height: '70%'
                                }}
                                onClick={() => {
                                    if (!selectedNode) return;

                                    setNodeProperty(selectedNode, 'color', '#333333');
                                }}
                            >
                                <ArrowUturnLeftIcon />
                            </div>

                            <input className='flex w-full cursor-pointer ' 
                                type='color'
                                value={node.color ?? '#333333'}
                                style={{
                                    borderRadius: '6px',
                                    borderWidth: '0px',
                                    height: '100%',
                                }}
                                onChange={(e) => {
                                    if (!selectedNode) return;

                                    setNodeProperty(selectedNode, 'color', e.target.value);
                                }}
                            />
                        </div>
                    </div>
                </div>
            }

            { groupNodeId && 
                <div className='flex flex-col bg-zinc-800 rounded-md p-1'>
                    <p className={pHStyling}>Group Sockets</p>
                    <GroupSocketsList />
                </div>
            }

            { /* INPUTS */ }
            { node && node.inputs && node.inputs.length > 0 &&
                <div className='flex flex-col bg-zinc-800 rounded-md p-1 space-y-1'>
                    <div className='flex w-full h-6'>
                        <p className={pHStyling}>Inputs</p>
                    </div>
                    { node.inputs.map((InputField:any, i:number) => 
                        <Field nodeId={selectedNode ?? ''} idx={i} inputType={0} field={InputField} useSocket={false} />
                    )}
                </div>
            }

            { /* OUTPUTS */ }
            </div>
        </div>
    )
};

export default PropertiesPanel;