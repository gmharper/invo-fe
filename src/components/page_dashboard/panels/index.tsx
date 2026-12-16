import React, { memo } from "react";
import Panel from "./panel";
import type { StoredDashboardPanel } from "@/schema/dashboardTab/dashboardPanelSchema";

const panelTypes:Record<string, React.JSX.Element> = {
    'inventory': <></>,
    'item': <></>,
    'machine': <></>
};

export const GetPanel = memo(function GetPanel({ panelId, panel }:{
    panelId:string,
    panel:StoredDashboardPanel|null|undefined
}):React.JSX.Element {
    if (!panelId || !panel) return <></>

    return panelTypes[panel.type]
});

export {
    Panel
};