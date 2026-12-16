import { memo, useEffect, useState } from "react";

import { 
    ItemOptionsBar, ItemProperties,
    ItemData,
    ItemTabs,
    ItemCustomProps,
    ItemHistory,
    ItemComments
} from ".";

import { Group, Panel } from "react-resizable-panels";
import { FilebarItem } from "../filebar/index";
import { Tooltip } from "react-tooltip";

// STATE
import { useItemsStore, useUIStore } from "@/state";
import type { StoredItem } from "@/schema/item/itemSchema";
import { ArrowDropDown, ArrowRight } from "@mui/icons-material";
const { setProperty } = useUIStore.getState();

const PageItemMain = memo(function PageItemMain() {
    const hydrated = useItemsStore(s => s.hydrated);

    const props = useUIStore(s => s.pageItemProps);
    const selectedItem:string|null|undefined = props?.selectedItem;
    const selectedTab:string|undefined = props?.selectedTab;
    const propertiesExpanded:boolean|undefined = props?.propertiesExpanded;

    const item:StoredItem|null|undefined = useItemsStore(s => {
        if (!selectedItem || !s.items.has(selectedItem)) return null;

        const item = s.items.get(selectedItem);
        if (!item) return null;

        return item;
    });

    // OPEN INVENTORY
    useEffect(() => {
        const openFiles = useUIStore.getState().openFiles;
        if (!selectedItem || !openFiles) return;
        if (openFiles.has(selectedItem)) return;

        const name = useItemsStore.getState().items?.get(selectedItem)?.name;
        const newOpenFiles = new Map(openFiles)
        newOpenFiles.set(selectedItem, { id:selectedItem, type:"item", name:name ?? "", pinned:false });

        setProperty('openFiles', newOpenFiles);
    }, []);

    return (
        <div className={'relative flex w-full h-full ring-1 rounded-xl overflow-hidden mr-2'}>
            <Group>
                <Panel collapsible defaultSize='250px' minSize='150px' maxSize='400px'>
                    <FilebarItem />
                </Panel>

                <Panel>
                    <div className='flex flex-col w-full h-full space-y-2 bg-black'>
                        <ItemOptionsBar item={item}/>

                        <div className='flex w-full px-2'>
                            <div className='flex flex-col w-full ring-1 rounded-md'>
                                <div className='flex flex-row w-full h-8 items-center' 
                                    onClick={() => {
                                        if (!props) return;
                                        const newProps = { ...props, 'propertiesExpanded':!propertiesExpanded}
                                        setProperty('pageItemProps', newProps);
                                    }}
                                >
                                    { propertiesExpanded ? <ArrowDropDown /> : <ArrowRight /> }
                                    <p className='text text-sm select-none'>Properties</p>
                                </div>
                                {
                                    propertiesExpanded && <ItemProperties item={item} />
                                }
                            </div>
                        </div>

                        <ItemTabs 
                            _id={selectedItem ?? null} 
                            itemType={item?.type} 
                            dataTabs={item?.data ?? new Map([])}
                            selectedData={item?.selectedData ?? null}
                        />

                        <div className='overflow-hidden'>
                        { 
                            (selectedTab==='data' && item?.selectedData && item?.data && item?.data.size > 0) ? 
                                <ItemData 
                                    _id={item?.selectedData ?? null} 
                                    data={item?.data.get(item?.selectedData) ?? null} 
                                />
                            : selectedTab==='custom_props' ? <ItemCustomProps props={item?.customProps ?? {}} />
                            : selectedTab==='history' ? <ItemHistory _id={item?.history ?? null} />
                            : selectedTab==='comments' ? <ItemComments comments={item?.comments ?? null} />
                            : <></>
                        }
                        </div>
                    </div>
                </Panel>
            </Group>

            <Tooltip id='page_item_tooltip' place='bottom' />
        </div>
    )
});

export default PageItemMain;