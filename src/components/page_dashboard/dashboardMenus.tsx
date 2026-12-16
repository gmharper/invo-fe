import { memo } from "react";

import { useMenu } from "@/scripts/hooks";

// COMPONENTS
import { 
    DashboardContextMenu,
    DashboardAddPanelMenu,
    DashboardAddDirectoryMenu,
    DashboardPanelContextMenu,
    DashboardPanelTypesMenu,
    DashboardToastModal
} from "./menus";
import { FloatingPortal } from "@floating-ui/react";

const DashboardMenus = memo(function DashboardMenus() {
    const dashboardContextMenu = useMenu('bottom-start');
    const dashboardAddPanelMenu = useMenu('right-start');
    const dashboardAddDirectoryMenu = useMenu('right-start');
    const dashboardPanelContextMenu = useMenu('bottom-start');
    const dashboardPanelTypesMenu = useMenu('bottom-start');

    return (
        <>
            <FloatingPortal>
                <DashboardContextMenu menu={dashboardContextMenu} />
            </FloatingPortal>

            <FloatingPortal>
                <DashboardAddPanelMenu menu={dashboardAddPanelMenu} />
            </FloatingPortal>

            <FloatingPortal>
                <DashboardAddDirectoryMenu menu={dashboardAddDirectoryMenu} />
            </FloatingPortal>

            <FloatingPortal>
                <DashboardPanelContextMenu menu={dashboardPanelContextMenu} />
            </FloatingPortal>

            <FloatingPortal>
                <DashboardPanelTypesMenu menu={dashboardPanelTypesMenu} />
            </FloatingPortal>

            <FloatingPortal>
                <DashboardToastModal />
            </FloatingPortal>
        </>
    )
});

export default DashboardMenus;