import { memo, useContext, useEffect } from "react";

import { AppContext } from "@/App";
import { generateId } from "@/schema/generateId";

// COMPONENTS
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
import { PlusIcon } from "@heroicons/react/24/outline";
import { ArrowDropDown, ArrowRight } from "@mui/icons-material";

// STATE
import { useItemsStore, useUIStore } from "@/state";
import type { StoredItem } from "@/schema/item/itemSchema";
const { setProperty } = useUIStore.getState();
const { createEmptyItem } = useItemsStore.getState();

const PageItemMain = memo(function PageItemMain() {
    const { loggedInUsername } = useContext(AppContext);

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
        <div className={'panel2 relative flex w-full h-full ring-1 rounded-xl overflow-hidden mr-2'}
            style={{
                opacity: "100%"
            }}
        >
            <Group>
                <Panel collapsible defaultSize='250px' minSize='150px' maxSize='400px'>
                    <FilebarItem />
                </Panel>

            {
                selectedItem ?
                <Panel>
                    <div className='panel flex flex-col w-full h-full space-y-2'>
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
                :
                <Panel>
                    <div className='flex flex-col w-full h-full space-y-4 items-center justify-center'>
                        <p className='text text-lg font-bold'>Create or select an item to get started.</p>

                        <div className='panel2 flex flex-row w-64 h-10 ring-1 rounded-md space-x-2 items-center justify-center cursor-pointer hover:bg-zinc-900'
                            onClick={() => {
                                const newItem = {
                                    _id: generateId(),
                                    history: generateId(),
                                    author: loggedInUsername ?? "guest"
                                };

                                createEmptyItem({ ...newItem });
                                setProperty('pageItemProps', { selectedItem:newItem._id });
                            }}
                        >
                            <p className='flex text-sm select-none'>Create empty Item</p>
                            <PlusIcon className='w-6 h-6' />
                        </div>
                    </div>
                </Panel>
            }
            </Group>

            <Tooltip id='page_item_tooltip' place='bottom' />
        </div>
    )
});

export default PageItemMain;