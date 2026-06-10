import { memo, useContext, useEffect } from "react";
import { useMenu } from '@/scripts/hooks'

import { FloatingPortal } from "@floating-ui/react";

import { AddNodeMenu, CanvasContextMenu, NodeContextMenu,
    MathOptionsMenu,
    WorkflowsManagerMenu,
    NodesManagerMenu,

    InventorySelectorMenu,
    ItemSelectorMenu
} from "./menus";

import { Z } from "@/tools";
import { useMenusStore } from "@/state";
import { CanvasContext } from "../automationPanel";

const { closeAll } = useMenusStore.getState();

const AutomationMenus = memo(function AutomationMenus():React.JSX.Element {
    const { getRelativeMousePosition } = useContext(CanvasContext);
    const isAnyMenuOpen:boolean = useMenusStore(s => s.isAnyMenuOpen(s));

    const workflowsManagerMenu = useMenu('top');
    const nodesManagerMenu = useMenu('bottom');

    const canvasContextMenu = useMenu('bottom-start', 5);
    const nodeContextMenu = useMenu('right-start', 5);
    const addNodeMenu = useMenu('right-start', 5);
    const mathOptionsMenu = useMenu('right-start', 5);

    const inventorySelectorMenu = useMenu('bottom-start');
    const itemSelectorMenu = useMenu('bottom-start');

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
                <div id='canvas_menus_backdrop'
                    className='menu_backdrop '
                    style={{
                        position: 'absolute',
                        inset: '0px',
                        backgroundColor: 'transparent',
                        visibility: isAnyMenuOpen? 'visible' : 'hidden',
                        zIndex: Z['menus_backdrop']
                    }}
                    onPointerDown={() => { 
                        closeAll()
                    }}
                    onContextMenu={(e:any) => {
                        e.preventDefault()
                        e.stopPropagation()
                        closeAll()
                    }}
                />
            </FloatingPortal>

            <FloatingPortal>
                <WorkflowsManagerMenu menu={workflowsManagerMenu} />
            </FloatingPortal>

            <FloatingPortal>
                <NodesManagerMenu menu={nodesManagerMenu} />
            </FloatingPortal>

            { /* MENUS */ }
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
                <MathOptionsMenu menu={mathOptionsMenu} />
            </FloatingPortal>

            <FloatingPortal>
                <InventorySelectorMenu menu={inventorySelectorMenu} />
            </FloatingPortal>

            <FloatingPortal>
                <ItemSelectorMenu menu={itemSelectorMenu} />
            </FloatingPortal>
        </div>
    )
});

export default AutomationMenus