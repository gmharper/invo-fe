import { memo, useEffect, useState } from "react";

// A list of all the default DashboardPanels \/
import DashboardPanels from "@/types/dashboardPanels";

import getVirtualElement from "@/scripts/utility/getVirtualElement";

// COMPONENTS
import { FilebarEntry, FilebarSearch, sortAndFilter } from "./index";
import { CircularProgress } from "@mui/material";
import { ArrowRight } from "@mui/icons-material";
import { PlusIcon } from "@heroicons/react/24/outline";

// STATE
import { useDashboardStore, useDashboardPanelsStore, useDashboardTabsStore, useMenusStore, useUIStore, useUserStore, type StoredDashboardTab } from "@/state";
const { setProperty } = useUIStore.getState();
const { openMenu } = useMenusStore.getState();
const { setProperty:setDashboardProperty } = useDashboardStore.getState();

const FilebarDashboard = memo(function({ selectedTab }:{ selectedTab:string|null }) {
    const tabsHydrated = useDashboardTabsStore(s => s.hydrated);

    const tabs:Map<string, StoredDashboardTab>|undefined = useDashboardTabsStore(s => s.tabs);

    const [filteredPanels, setFilteredPanels] = useState<Array<any>>([...DashboardPanels]);
    
    const props = useUIStore(s => s.filebarPanel?.dashboardProps);
    const tabsSearch:string|null|undefined = props?.search
    const panelsSearch:string|null|undefined = props?.panelsSearch ?? "";
    
    const filteredTabs:Map<string, StoredDashboardTab> = sortAndFilter(tabs, props?.sort ?? "name", props?.sort_direction ?? "ascending", tabsSearch);

    const filterPanels = () => {
        const newPanels = [...DashboardPanels].filter((panel:any) => {
            if (panel.name==='Divider') return false;

            return panel.name.toLowerCase().includes(panelsSearch.toLowerCase());
        });

        setFilteredPanels(newPanels);
    };

    useEffect(() => {
        if (!panelsSearch) setFilteredPanels(DashboardPanels)
        else filterPanels();
    }, [panelsSearch]);

    const PanelListEntry = memo(({ entry }:{ entry:any }) => {
        return (
            <div className='flex w-full px-2 h-5 rounded-sm items-center cursor-pointer hovered'
                onPointerDown={(e:any) => {
                    e.stopPropagation();

                    if (e.button !== 0) return;
                    if(!entry.hoverable) setDashboardProperty('addingPanel', { e, type:entry.id, name:entry.name });
                }}
                onPointerOver={(e:any) => { if (entry.hoverable && entry.onHover) entry.onHover(e); }}
            >
                <p className='text text-xs truncate select-none'>{ entry.name ?? "" }</p>
                <div className='flex-1' />
                { entry.hoverable && <ArrowRight /> }
            </div>
        )
    });

    return (
        <div className='bar flex flex-col w-full h-full border-r-1 border-zinc-900'>
            <div className='flex flex-col'>
                <div className='flex flex-row space-x-1'>
                    <FilebarSearch 
                        placeholder={'Search tabs...'}
                        value={tabsSearch}
                        onChange={(value) => {
                            const newProps = { ...props, search:value };
                            setProperty('filebarPanel', { dashboardProps:newProps });  
                        }}
                    />

                    <div className='panel2 flex min-w-5 w-5 h-5 ring-1 rounded-xs items-center justify-center cursor-pointer'
                        onClick={() => { 
                            const length = useUserStore.getState().dashboardTabs?.length;
                            if (length !== undefined) setDashboardProperty('selectedTab', length -1)
                        }}
                    >
                        <PlusIcon className='icon w-4 h-4 select-none' />
                    </div>
                </div>

                <div className='divider flex w-full h-[1px]' />

                <div className='flex flex-col min-h-80 h-80 items-center overflow-y-scroll px-2 py-1'>
                { !tabsHydrated? <div className='flex w-full h-full items-center justify-center'><CircularProgress /></div>
                    : [...filteredTabs]?.map(([_id, tab]:[_id:string, dashboardTab:StoredDashboardTab]) =>
                        <FilebarEntry 
                            id={_id}
                            name={tab.name ?? ""}
                            isSelected={selectedTab===_id}
                            onSelect={() => { setDashboardProperty('selectedTab', _id) }}
                            onNameChange={(_id, value) => {}}
                            onRightClick={(e) => { 
                                openMenu('dashboardTabOptions', { open:true, el:e.currentTarget, props:{ id:_id, name:tab.name } }); 
                            }}
                            hint={""}
                        />
                    )
                }
                </div>
            </div>

            <div className='divider flex w-full h-[1px]' />

            { /* PANELS LIST */ }
            <div className='flex flex-col w-full h-full'>
                <FilebarSearch 
                    placeholder={'Search panels...'}
                    value={panelsSearch}
                    onChange={(value) => {
                        const newProps = { ...props, panelsSearch:value };
                        setProperty('filebarPanel', { dashboardProps:newProps });
                    }}
                />

                <div className='flex w-full divider h-[1px]' />

                <div className='flex flex-col w-full h-full overflow-y-scroll py-1'>
                {
                    filteredPanels.map((panel:any) => {
                        if (panel.name==='Divider') return <div className='divider flex w-full h-[1px]' />

                        return <div className='px-2'><PanelListEntry entry={panel} /></div>
                    })
                }
                </div> 
            </div>
        </div>
    )
});

export default FilebarDashboard;