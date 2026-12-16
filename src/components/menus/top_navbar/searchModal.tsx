import { memo, useEffect, useState } from "react";

// STATE
import { useCanvasStore, useInventoriesStore, useItemsStore, useMenusStore, useUIStore, useWorkflowsStore } from "@/state";
const { setProperty } = useUIStore.getState();
const { setProperty: setCanvasProperty } = useCanvasStore.getState();
const { closeMenu } = useMenusStore.getState();

// COMPONENTS
import { Menu } from "@/components/style";
import { bodyStyling, colStyling } from "@/components/style/menuStyling";
import { NavLink } from "react-router";
import { Timeline } from "@mui/icons-material";

import { getIconComponent as getInventoryIcon } from "@/types/inventoryTypes";
import { getIconComponent as getItemIcon } from "@/types/itemTypes";

const SearchModal = memo(function SearchModal({ menu }:{ menu:any }) {
    const [loading, setLoading] = useState(false);

    const searchMenu = useMenusStore(s => s.menus.get('search'));

    const searchProps = useUIStore(s => s.searchProps);

    const inventories = useInventoriesStore(s => s.inventories);
    const items = useItemsStore(s => s.items);
    const workflows = useWorkflowsStore(s => s.workflows);

    const [filteredInventories, setFilteredInventories] = useState<Array<[string, any]>>([]);
    const [filteredItems, setFilteredItems] = useState<Array<[string, any]>>([]);
    const [filteredWorkflows, setFilteredWorkflows] = useState<Array<[string, any]>>([]);

    // set Initial filteredItems;
    useEffect(() => {
        if (searchProps?.input) {
            filterAll();
        };
    }, []);

    // search for
    // users, inventories, items, workflows
    // this will require making an optimised api call to the server
    const filterAll = () => {
        const search = searchProps?.input;

        if (!search) {
            setFilteredInventories([]);
            setFilteredItems([]);
            setFilteredWorkflows([]);
            return;
        };

        if (inventories) {
            const newInventories = [...inventories].filter(([key, inventory]:[key:string, inventory:any], idx:number) => {
                return (inventory.name?.includes(search));
            });

            setFilteredInventories(newInventories);
        };

        if (items) {
            const newItems = [...items].filter(([key, item]:[key:string, item:any], idx:number) => {
                return (item.name?.includes(search));
            });

            setFilteredItems(newItems);
        };

        if (workflows) {
            const newWorkflows = [...workflows].filter(([key, workflow]:[key:string, workflow:any], idx:number) => {
                return (workflow.name?.includes(search));
            });

            setFilteredWorkflows(newWorkflows);
        };
    };

    useEffect(() => {
        filterAll();
    }, [searchProps?.input]);

    useEffect(() => {
        if (searchMenu?.open && searchMenu.el) menu.openMenu(searchMenu.el);
        else menu.closeMenu();
    }, [searchMenu?.open]);

    const SearchEntry = ({ type, id, value }:{ type:string, id:string, value:any }) => {
        return (
            <NavLink className='flex flex-row text-white w-full min-h-6 h-6 rounded-md items-center px-2 cursor-pointer hovered' 
                to={type==='inventory'? "/inventory" : type==='workflow'? "/nodegraph" : ''}
                onClick={() => {
                    switch (type) {
                        case "inventory":
                            setProperty('selectedInventory', id);
                            break;
                        case "item":
                            break;
                        case "workflow":
                            setCanvasProperty('selectedWorkflow', id);
                            break;
                    };

                    closeMenu('search');
                }}
            >
                <div className='flex w-6 h-full p-1 items-center'>
                { type==='inventory'? getInventoryIcon(value.type, 'icon flex w-full h-full items-center select-none')
                    : type==='item'? getItemIcon(value.type, 'icon text flex w-full h-full items-center select-none')
                    : type==='workflow'? <Timeline className='icon flex w-full h-full items-center select-none' />
                    : <></>
                }
                </div>

                <p className='text flex w-full h-full text-xs truncate items-center pointer-events-none select-none px-4'>{ value.name }</p>
            </NavLink>
        )
    };

    const MoreResultsButton = ({ type, results }:{ type:string, results:number }) => {
        return (
            <div className='flex flex-row w-full h-6 justify-center'>
                <NavLink className='flex h-full cursor-pointer' to={"/search"}
                    onClick={() => {
                        switch (type) {
                            case 'inventories':
                                setProperty('searchProps', { types:['inventories'] });
                                break;
                            case 'items':
                                setProperty('searchProps', { types:['items'] });
                                break;
                            case 'workflows':
                                setProperty('searchProps', { types:['workflows'] })
                                break;
                        };

                        closeMenu('search');
                    }}
                >
                    <p className='text text-xs'>{ results +' more results'}</p>
                </NavLink>
            </div>
        )
    };

    return (
        <Menu id='search' menu={menu}>
            <div className='flex flex-col md:w-120 lg:w-120 xl:w-120 h-120 max-h-120 p-2 space-y-2'>
                <div className={colStyling +' overflow-y-scroll'}>
                    {/* <h3>Users</h3>

                    <div className='flex h-[1px] w-full my-1 bg-zinc-600'/> */}

                    <p className='text-sm gray px-2'>Inventories</p>
                    { filteredInventories.map(([key, inventory]:[key:string, inventory:any], idx:number) => {
                        if (!inventory || idx > 9) return <></>;
                        
                        return (
                            <SearchEntry type={'inventory'} id={key} value={inventory} />
                        )
                    })}
                    { (filteredInventories.length > 10) && 
                        <MoreResultsButton type='inventories' results={filteredInventories.length - 10} />
                    }

                    <div className='flex w-full min-h-4 h-4 items-center'>
                        <div className='flex h-[1px] w-full bg-zinc-500'/>
                    </div>
                    
                    { /* ITEMS */ }
                    <p className='text-sm gray px-2'>Items</p>
                    { filteredItems.map(([key, item]:[key:string, item:any], idx:number) => {
                        if (!item || idx > 9) return <></>;
                        
                        return (
                            <SearchEntry type={'item'} id={key} value={item} />
                        )
                    })}
                    { (filteredItems.length > 10) && 
                        <MoreResultsButton type='items' results={filteredItems.length - 10} />
                    }

                    <div className='flex w-full min-h-4 h-4 items-center'>
                        <div className='flex h-[1px] w-full bg-zinc-500'/>
                    </div>
                    
                    { /* WORKFLOWS */ }
                    <p className='text-sm gray px-2'>Workflows</p>
                    { filteredWorkflows.map(([key, workflow]:[key:string, workflow:any], idx:number) => {
                        if (!workflow || idx > 5) return <></>;
                        
                        return (
                            <SearchEntry type={'workflow'} id={key} value={workflow} />
                        )
                    })}
                    { (filteredWorkflows.length > 6) && 
                        <MoreResultsButton type='workflows' results={filteredWorkflows.length - 6} />
                    }
                </div>

                <div className='flex w-full h-[1px] bg-white' />

                { searchProps?.input && 
                    <div className='flex flex-row w-full h-8 '>
                        <div className='flex-1' />

                        <NavLink className='flex w-24 h-full bg-zinc-700 rounded-md cursor-pointer' to={"/search"}
                            onClick={() => {
                                setProperty('searchProps', { types:[] });
                                closeMenu('search');
                            }}
                        >
                            <p className='flex w-full h-full text-xs white items-center justify-center pointer-events-none select-none'>View all results</p>
                        </NavLink>
                    </div>
                }
            </div>
        </Menu>
    )
});

export default SearchModal;