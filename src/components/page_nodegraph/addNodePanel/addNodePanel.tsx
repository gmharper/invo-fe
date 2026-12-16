import { useEffect, useState } from "react";
import { Z } from "@/tools";

import { useCanvasStore } from "@/state";
import { type AddNodePanel } from "@/state/stores/canvasStore";

// COMPONENTS
import AddNodePanelList from "./addNodePanelList";
import { PanelResizer, OpenPanelButton } from "@/components/style";

const { setPanel } = useCanvasStore.getState();

function AddNodePanel({ }:{ }) {
    const addNodePanel:AddNodePanel|undefined = useCanvasStore(s => s.addNodePanel);

    const [panelWidth, setPanelWidth] = useState<number>(256);

    function panelResize(dx:number) {
        setPanelWidth(panelWidth +dx);
        setPanel('addNode', { ...addNodePanel, width: panelWidth +dx });
    };

    function panelOpen(open:boolean) {
        setPanel('addNode', { ...addNodePanel, open });
    };

    useEffect(() => {
        if (!addNodePanel) return;
        
        setPanelWidth(addNodePanel.width ?? 256);
    }, []);

    useEffect(() => {
        if (addNodePanel?.open) setPanelWidth(addNodePanel?.width ?? 256)
        else setPanelWidth(0);
    }, [addNodePanel?.open])

    return (
        <div className={'absolute flex flex-row top-20 left-0 ml-1 '}
            style={{
                zIndex: Z['canvas_widgets']
            }}
        >
            { /* PANEL */ }
            <div className='flex flex-col h-100 bg-zinc-800 rounded-md ml-1'
                style={{
                    minWidth: panelWidth,
                    width: panelWidth,
                    visibility: addNodePanel?.open? 'visible' : 'hidden',
                    zIndex: Z['canvas_widgets']
                }}
            >
                <p className='white flex w-full font-bold text-lg align-left truncate px-2 select-none pointer-events-none'>Nodes List</p>
                <AddNodePanelList />
            </div>

            { /* RESIZER */ }
            <PanelResizer setPanel={panelResize} />

            { /* OPEN PANEL BUTTON */ }
            <OpenPanelButton open={addNodePanel?.open ?? false} setOpen={panelOpen} direction='horizontal' side='left' />
        </div>
    )
};

export default AddNodePanel;