// IMPORTS
import { useEffect } from "react"
import { useMenusStore } from "@/state/menusStore.js";
import { Z } from "@/tools/zIndex.js";

// COMPONENTS
import { ArrowDownTrayIcon, EllipsisHorizontalIcon } from "@heroicons/react/24/outline"

import { SortByMenu } from './index.js'
import { ArrowForwardIos } from "@mui/icons-material";

import { bodyStyling, colStyling, entryStyling, rowStyling, pStyling } from '@/components/style/menuStyling';

// TYPES

const sorts:any = {
    'type':             { id: 'type', name: 'Type' },
    'name':             { id: 'name', name: 'Name' },
    'completed':        { id: 'completed', name: 'Is Completed' },
    'rating':           { id: 'rating', name: 'Rating' },
    'date_modified':    { id: 'date_modified', name: 'Date Modified' },
    'author':           { id: 'author', name: 'Author' },
    'date_created':     { id: 'date_created', name: 'Date Created' },

    'date_due':         { id: 'date_due', name: 'Date due' },
    'progress':         { id: 'progress', name: 'Progress' },
    'priority':         { id: 'priority', name: 'Priority' },

    'comments_count':   { id: 'comments_count', name: 'Number of comments' },
    'cloned_count':     { id: 'cloned_count', name: 'Number of clones' }
}

const { openMenu, closeMenu } = useMenusStore.getState();

function InventoryOptionsMenu({ menu }:{
    menu:any
}):React.JSX.Element {
    const { el, open } = useMenusStore(s => s.menus['inventoryOptions']);

    useEffect(() => {
        if (open && el) menu.openMenu(el);
        else menu.closeMenu();
    }, [open]);

    return (
        <div className={bodyStyling +'w-40'}
            style={{
                visibility: open? 'visible' : 'hidden',
                zIndex: Z['menus'],
                ...menu.floatingStyles
            }}
            ref={menu.refs.setFloating}
            { ...menu.getFloatingProps() }
        >
            <div className={colStyling}>
                { /* CONVERT ALL TO JSON */ }
                <div className={entryStyling}
                    onClick={() => {
                        closeMenu('inventoryOptions')
                    }}
                >
                    <p className={pStyling}>{ 'Convert all to JSON' }</p>
                </div>

                { /* SORT BY */ }
                <div className={entryStyling}>
                    <p className={pStyling}>Sort By</p>
                    <div className='flex-1'/>
                    <ArrowForwardIos className='text-black'/>
                </div>

                <div className='divider my-1'/>
                
                { /* DOWNLOAD AS CSV */ }
                <div className={entryStyling} 
                    onClick={() => { 
                        closeMenu('inventoryOptions')
                    }}
                >
                    <p className={pStyling}>{ 'Download as CSV' }</p>
                </div>
                
                { /* DOWNLOAD AS JSON */ }
                <div className={entryStyling} 
                    onClick={() => { 
                        closeMenu('inventoryOptions')
                    }}
                >
                    <p className={pStyling}>{ 'Download as JSON' }</p>
                </div>

                <div className='divider my-1'/>

                { /* DELETE INVENTORY */ }
                <div className={entryStyling}
                    onClick={() => { 
                        closeMenu('inventoryOptions')
                    }}
                >
                    <p className={pStyling}>Delete Inventory</p>
                </div>    
            </div>
        </div>
    )
};

export default InventoryOptionsMenu;