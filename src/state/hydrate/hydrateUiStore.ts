import { useUIStore } from "../stores/uiStore";

import { defaultUI } from "../stores/uiStore";

export function hydrateUiStore(ui:any) {
    /////////////
    const uiProps:any = { ...defaultUI };
    
    ui.forEach((uiProp:any) => {
        const key:string = uiProp['key'];

        uiProps[key] = uiProp['value'];
    });

    useUIStore.getState().hydrateFromData({ ...uiProps });
};