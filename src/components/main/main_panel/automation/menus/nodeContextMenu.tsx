import { useEffect, memo, useContext } from "react";
import { useUIStore, useNodesStore, useMenusStore, useCanvasStore, type StoredNode, useDomStore } from "@/state";
import { Z } from "@/tools";

import { ContentCopy, ContentPaste } from "@mui/icons-material";
import { bodyStyling, colStyling, entryStyling, pStyling, hintStyling } from '@/components/style/menuStyling';
import { CanvasContext } from "../../automationPanel";

const { setNodeClipboard, setPan, setSelectedNode } = useCanvasStore.getState();
const { deleteNode } = useNodesStore.getState();

interface pos {
    x:number,
    y:number
};

interface menu {
    el:HTMLElement|null,
    open:boolean
};

const { closeMenu } = useMenusStore.getState();

const NodeContextMenu = memo(function NodeContextMenu({ menu }:{
    menu:any, 
}):React.JSX.Element {
    const { canvasRef, panRef, zoomRef, getCanvasCenter, focusNode } = useContext(CanvasContext);

    const nodeContextMenu:menu = useMenusStore(s => s.menus['nodeContext']);
    
    const selectedNodeId:string|null|undefined = useCanvasStore(s => s.selectedNode);
    const clipboard:string|null = useCanvasStore(s => s.nodeClipboard);

    const selectedNode:StoredNode|null|undefined = useNodesStore(s => {
        if (!selectedNodeId || !s.nodes || !s.nodes.has(selectedNodeId)) return null;

        const selectedNode = s.nodes.get(selectedNodeId);

        if (!selectedNode) return null;

        return selectedNode;
    });

    const selectedNodeEl:Element|null|undefined = useDomStore(s => { 
        if (!selectedNodeId || !s.nodes || !s.nodes.has(selectedNodeId)) return null;

        const selectedNodeEl = s.nodes.get(selectedNodeId);

        if (!selectedNodeEl) return null;

        return selectedNodeEl;
    });
    
    useEffect(() => {
        if (nodeContextMenu.open) menu.openMenu(nodeContextMenu.el)
        else menu.closeMenu()
    }, [nodeContextMenu]);

    if (!selectedNode) return <></>;

    return (
        <div className={bodyStyling +'w-45 '}
            ref={menu.refs.setFloating}
            style={{ 
                visibility: nodeContextMenu.open? 'visible' : 'hidden', 
                zIndex: Z['canvas_menus'],
                ...menu.floatingStyles
            }}
            { ...menu.getFloatingProps() }
        >
            <div className={colStyling}>
                { /* COPY */ }
                <div className={entryStyling}
                    onClick={() => {
                        //setNodeClipboard(currentNode, currentPos ?? { x:0, y:0 })
                        closeMenu('nodeContext');
                    }}
                >
                    <ContentCopy className='flex h-full p-1' />
                    <p className={pStyling}>Copy</p>
                    <div className='flex-1' />
                    <p className={hintStyling}>Ctrl+C</p>
                </div>

                { /* PASTE */ }
                <div className={entryStyling}
                    onClick={() => {
                        //if (clipboard && clipboard.node && selectedNodeId) useNodesStore.getState().setNode(selectedNodeId, clipboard.node)
                        closeMenu('nodeContext');
                    }}
                >
                    <ContentPaste className='flex h-full p-1' />
                    <p className={pStyling}>Paste</p>
                    <div className='flex-1' />
                    <p className={hintStyling}>Ctrl+V</p>
                </div>

                { /* DUPLICATE */ }
                <div className={entryStyling}
                    onClick={() => {
                        closeMenu('nodeContext');
                    }}
                >
                    <p className={pStyling}>Duplicate</p>
                    <div className='flex-1' />
                    <p className={hintStyling}>Shift+D</p>
                </div>

                { /* CHANGE TYPE */ }
                <div className={entryStyling}
                    onClick={() => {
                        closeMenu('nodeContext');
                        // OPEN TYPES MENU
                        //useNodes.getState().setNode(id, { ...currentNode, type: type})
                    }}
                >
                    <p className={pStyling}>Change type</p>
                    <div className='flex-1' />
                </div>

                <div className='divider h-[1px] my-1' />                
                
                { /* RENAME NODE */ }
                <div className={entryStyling}
                    onClick={() => {
                        closeMenu('nodeContext');
                        // OPEN RENAME INPUT
                    }}
                >
                    <p className={pStyling}>Rename</p>
                    <div className='flex-1' />
                </div>

                { /* MAKE GROUP */ }
                <div className={entryStyling}
                    onClick={() => {
                        closeMenu('nodeContext');
                    }}
                >
                    <p className={pStyling}>Make group</p>
                    <div className='flex-1' />
                </div>

                { /* REMOVE LINKS */ }
                <div className={entryStyling}
                    onClick={() => {
                        closeMenu('nodeContext');
                    }}
                >
                    <p className={pStyling}>Remove links</p>
                    <div className='flex-1' />
                </div>

                { /* DELETE NODE */ }
                <div className={entryStyling}
                    onClick={() => {
                        selectedNodeId && deleteNode(selectedNodeId);
                        setSelectedNode(null);
                        closeMenu('nodeContext');
                    }}
                >
                    <p className={pStyling}>Delete</p>
                    <div className='flex-1' />
                    <p className={hintStyling}>X</p>
                </div>

                <div className='divider h-[1px] my-1' />

                { /* FOCUS NODE */ }
                <div className={entryStyling}
                    onClick={() => {
                        if (!selectedNodeId) return;
                        focusNode(selectedNodeId);

                        closeMenu('nodeContext');
                    }}
                >
                    <p className={pStyling}>Focus</p>
                    <div className='flex-1' />
                    <p className={hintStyling}>F</p>
                </div>

                <div className='divider h-[1px] my-1' />

                { /* OPEN DOCUMENTATION */ }
                <div className={entryStyling}
                    onClick={() => {
                        closeMenu('nodeContext');
                    }}
                >
                    <p className={pStyling}>Documentation</p>
                    <div className='flex-1' />
                </div>
            </div>
        </div>
    )
});

export default NodeContextMenu