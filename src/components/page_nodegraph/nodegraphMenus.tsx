import { memo, useEffect } from "react";
import { useMenu } from '@/scripts/hooks'

import { FloatingPortal } from "@floating-ui/react";

import { 
    WorkflowsDropdown,
    WorkflowsManagerMenu,
    NodesManagerMenu,

    AddNodeMenu, 
    AddNodeSubmenu,
    CanvasContextMenu, 
    NodeContextMenu,

    MathOptionsMenu,
    InventorySelectorMenu,
    ItemSelectorMenu,
    CanvasInputModal,
    GroupHistoryModal,
    NodeToastModal
} from "./menus";

import { Z } from "@/tools";
import { useMenusStore } from "@/state";

const { closeAll } = useMenusStore.getState();

const NodegraphMenus = memo(function NodegraphMenus():React.JSX.Element {
    const workflowsDropdown = useMenu('bottom-start');
    const workflowsManagerMenu = useMenu('top');
    const nodesManagerMenu = useMenu('bottom');

    const canvasContextMenu = useMenu('bottom-start', 5);
    const nodeContextMenu = useMenu('right-start', 5);
    const addNodeMenu = useMenu('right-start', 5);
    const addNodeSubmenu = useMenu('right-start', 5);
    const mathOptionsMenu = useMenu('right-start', 5);

    const inventorySelectorMenu = useMenu('bottom-start');
    const itemSelectorMenu = useMenu('bottom-start');

    const canvasInputModal = useMenu('top');
    const groupHistoryModal = useMenu('bottom-end', 0);

    const virtualRef = {
        getBoundingClientRect() {
            const width = 0;
            const height = 0;
            const x = window.innerWidth / 2;
            const y = window.innerHeight / 2;

            return {
                width,
                height,
                x,
                y,
                top: y,
                left: x,
                right: x,
                bottom: y
            };
        }
    };

    useEffect(() => {
        workflowsManagerMenu.refs.setReference(virtualRef);
    }, [workflowsManagerMenu.refs]);

    useEffect(() => {
        nodesManagerMenu.refs.setReference(virtualRef);
    }, [nodesManagerMenu.refs]);

    return (
        <div
            id='automation_canvas_menus'
            style={{
                position: 'absolute',
                backgroundColor: 'transparent',
                pointerEvents: 'none',
                zIndex: Z['menus_layer']
            }}
        >
            <FloatingPortal>
                <WorkflowsDropdown menu={workflowsDropdown} />
            </FloatingPortal>

            <FloatingPortal>
                <WorkflowsManagerMenu menu={workflowsManagerMenu} />
            </FloatingPortal>

            <FloatingPortal>
                <NodesManagerMenu menu={nodesManagerMenu} />
            </FloatingPortal>

            <FloatingPortal>
                <CanvasContextMenu menu={canvasContextMenu} />
            </FloatingPortal>

            <FloatingPortal>
                <NodeContextMenu menu={nodeContextMenu} />
            </FloatingPortal>

            <FloatingPortal>
                <AddNodeMenu menu={addNodeMenu} />
            </FloatingPortal>

            <FloatingPortal>
                <AddNodeSubmenu menu={addNodeSubmenu} />
            </FloatingPortal>

            <FloatingPortal>
                <MathOptionsMenu menu={mathOptionsMenu} />
            </FloatingPortal>

            <FloatingPortal>
                <InventorySelectorMenu menu={inventorySelectorMenu} />
            </FloatingPortal>

            <FloatingPortal>
                <ItemSelectorMenu menu={itemSelectorMenu} />
            </FloatingPortal>

            <FloatingPortal>
                <CanvasInputModal menu={canvasInputModal} />
            </FloatingPortal>

            <FloatingPortal>
                <GroupHistoryModal menu={groupHistoryModal} />
            </FloatingPortal>

            <FloatingPortal>
                <NodeToastModal />
            </FloatingPortal>
        </div>
    )
});

export default NodegraphMenus;