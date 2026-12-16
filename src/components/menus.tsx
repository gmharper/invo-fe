import { memo, useEffect } from "react";
import { Z } from "@/tools";

import { useMenu } from "@/scripts/hooks";
import { useMenusStore } from "@/state";
const { closeAll } = useMenusStore.getState();

// COMPONENTS
import GeneralMenus from "./menus/general/generalMenus";

import TopNavbarMenus from "./menus/top_navbar/topNavbarMenus";
import CreateMenus from "./menus/create/createMenus";

import DashboardMenus from "./menus/dashboard/dashboardMenus";
import DirectoryMenus from "./menus/directory/directoryMenus";

import InventoryMenus from "./menus/inventory/inventoryMenus";
import ItemMenus from "./menus/item/itemMenus";
import MachineMenus from "./menus/machine/machineMenus";
import WorkflowMenus from "./menus/workflow/workflowMenus";

import JsonMenus from "./menus/json/jsonMenus";
import TableMenus from "./menus/table/tableMenus";

import ToolsMenus from "./menus/tools/toolsMenus";

const AppMenus = memo(function AppMenus():React.JSX.Element {
    const isAnyMenuOpen:boolean = useMenusStore(s => s.isAnyMenuOpen(s));

    useEffect(() => {
        const onPointerDown = (e:any) => {
            e.stopPropagation();
            
            if (!e.target.closest('.menu_button')) {
                requestAnimationFrame(() => {
                    requestAnimationFrame(() => {
                        closeAll();
                    })
                })
            }
        };

        if (isAnyMenuOpen) window.addEventListener('pointerdown', onPointerDown)
        else window.removeEventListener('pointerdown', onPointerDown);

        return (() => {
            window.removeEventListener('pointerdown', onPointerDown);
        });
    }, [isAnyMenuOpen]);

    return (
        <div
            id='main_menus'
            style={{
                position: 'absolute',
                backgroundColor: 'transparent',
                pointerEvents: 'none',
                zIndex: Z['menus_layer']
            }}
        >
            { /* MENUS */ }
            <GeneralMenus />

            <TopNavbarMenus />
            <CreateMenus />

            <DashboardMenus />
            <DirectoryMenus />

            <InventoryMenus />
            <ItemMenus />
            <MachineMenus />
            <WorkflowMenus />

            <JsonMenus />
            <TableMenus />

            <ToolsMenus />
        </div>
    )
});

export default AppMenus;