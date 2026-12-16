import { useDashboardStore } from "../stores/dashboardStore";

import { defaultDashboard } from "../stores/dashboardStore";

export function hydrateDashboardStore(dashboard:any) {
    //////////////
    const dashboardProps:any = { ...defaultDashboard };

    dashboard.forEach((dashboardProp:any) => {
        const key:string = dashboardProp['key'];

        dashboardProps[key] = dashboardProp['value'];
    });

    useDashboardStore.getState().hydrateFromData({ ...dashboardProps });
};