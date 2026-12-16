import { memo } from "react";

import { useMenu } from "@/scripts/hooks";

import DashboardTabOptionsMenu from "./dashboardTabOptions";
import { FloatingPortal } from "@floating-ui/react";

const DashboardMenus = memo(function DashboardMenus() {
    const dashboardTabOptions = useMenu('bottom-start');

    return (
        <>
            <FloatingPortal>
                <DashboardTabOptionsMenu menu={dashboardTabOptions} />
            </FloatingPortal>
        </>
    )
});

export default DashboardMenus;