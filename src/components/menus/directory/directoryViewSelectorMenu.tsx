import { memo, useEffect, useState } from "react";

import { Menu, MenuEntry } from "@/components/style";
import { useUIStore, useMenusStore, useUserStore } from "@/state";

const { openMenu } = useMenusStore.getState();
const { setProperty } = useUIStore.getState();

const DirectoryViewSelectorMenu = memo(function DirectoryViewSelectorMenu({ menu }:{ menu:any }) {
    const selectorMenu = useMenusStore(s => s.menus.get('directoryViewSelector'))

    const [selectedView, setSelectedView] = useState<string|null>(null);
    const [views, setViews] = useState<Record<string, Set<string>>>({});

    const getView = () => {
        const customViews = useUserStore.getState().customViews;
        const type = selectorMenu?.props?.type;
        if (!customViews || !type) return setViews({});

        switch (type) {
            case 'inventories':
                if (!customViews.inventories) return;
                const selectedInventoryView = useUIStore.getState().pageInventoriesProps?.view;

                setViews(customViews?.inventories);
                setSelectedView(selectedInventoryView ?? "General");
                break;
            case 'items':
                if (!customViews.items) return;
                const selectedItemView = useUIStore.getState().pageItemsProps?.view;

                setViews(customViews.items);
                setSelectedView(selectedItemView ?? "General");
                break;
            case 'machines':
                if (!customViews.machines) return;
                const selectedMachineView = useUIStore.getState().pageMachinesProps?.view;

                setViews(customViews.machines);
                setSelectedView(selectedMachineView ?? "General");
                break;
            case 'workflows':
                if (!customViews.workflows) return;
                const selectedWorkflowView = useUIStore.getState().pageWorkflowsProps?.view;

                setViews(customViews.workflows);
                setSelectedView(selectedWorkflowView ?? "General");
                break;
            case 'nodegroups':
                if (!customViews.nodegroups) return;
                const selectedNodegroupView = useUIStore.getState().pageNodegroupsProps?.view;

                setViews(customViews.nodegroups);
                setSelectedView(selectedNodegroupView ?? "General");
                break;
        };
    };

    const onViewSelected = (view:string) => {
        const type = selectorMenu?.props?.type;

        switch (type) {
            case 'inventories':
                setProperty('pageInventoriesProps', { view });
                break;
            case 'items':
                setProperty('pageItemsProps', { view });
                break;
            case 'machines':
                setProperty('pageMachinesProps', { view });
                break;
            case 'workflows':
                setProperty('pageWorkflowsProps', { view });
                break;
            case 'nodegroups':
                setProperty('pageNodegroupsProps', { view });
                break;
            case 'favourites':
                setProperty('pageFavouritesProps', { view });
                break;
        };
    };

    useEffect(() => {
        getView();
    }, []);

    return (
        <Menu id={'directoryViewSelector'} menu={menu}>
            <div className='flex flex-col w-50'>
                <MenuEntry 
                    id={null}
                    text={"Edit custom views"}
                    onClick={(_props:any) => { 
                        openMenu('directoryViews', { open:true, el:null, type:selectorMenu?.props?.type })
                    }}
                />

                { selectedView &&
                    <MenuEntry
                        id={null}
                        text={`Make copy of ${selectedView ?? ""}`}
                        onClick={(_props:any) => {}}
                    />
                }

                <div className='divider flex w-full h-[1px]' />

                <MenuEntry
                    id={null}
                    text={"General"}
                    onClick={(_props:any) => { onViewSelected("General"); }}
                />

                {
                    views && Object.keys(views).map((view:string) => 
                        <MenuEntry 
                            id={null}
                            text={view}
                            onClick={(_props:any) => { onViewSelected(view); }}
                        />
                    )
                }
            </div>
        </Menu>
    )
});

export default DirectoryViewSelectorMenu;