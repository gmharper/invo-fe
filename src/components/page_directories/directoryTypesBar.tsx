import { memo, useContext } from "react";
import { AppContext } from "@/App";

import { NavLink, useLocation, useNavigate } from "react-router";

import { getPathName } from "@/scripts/utility";
import { directoryTypes, getIconComponent } from "@/types/directoryTypes";

// STATE
import { useUIStore } from "@/state";
const { setProperty } = useUIStore.getState();

const iconStyling = 'min-w-5 max-w-5 min-h-5 max-h-5 '

const DirectoryTypesBar = memo(function DirectoryTypesBar({ selected='inventories', user='', onClick }:{ selected:string, user?:string, onClick:(id:string) => void }) {
    const { loggedInUsername } = useContext(AppContext);

    const navigate = useNavigate();

    const types:Record<string, any> = {
        'collections':      { name: 'Collections', icon: getIconComponent('collections', iconStyling) },
        'inventories':      { name: 'Inventories', icon: getIconComponent('inventories', iconStyling) },
        'items':            { name: 'Items', icon: getIconComponent('items', iconStyling) },
        'machines':         { name: 'Machines', icon: getIconComponent('machines', iconStyling) },
        'workflows':        { name: 'Workflows', icon: getIconComponent('workflows', iconStyling) },
        'nodegroups':       { name: 'Nodegroups', icon: getIconComponent('nodegroups', iconStyling) },

        'div1':             { name: 'Divider' },

        'favourites':       { name: 'Favourites', icon: getIconComponent('favourites', iconStyling) }
    };

    return (
        <div className='flex flex-row space-x-2 h-6'>
        {
            Object.entries(types).map(([key, value]:[key:string, value:any]) => {
                if (value.name==='Divider') return <div className='flex w-32 h-full' />

                return (
                    <div className={'accent_outline hovered flex h-full px-2 ring-1 rounded-full items-center cursor-pointer ' +(selected===key? 'selected' : '')}
                        onClick={() => { onClick(key) }}
                    >
                        { value.icon ?? <></> }
                        <p className='text flex text-xs w-full h-full items-center px-2 select-none'>{ value.name }</p>
                    </div>
                )
            })
        }
        </div>
    )
});

export default DirectoryTypesBar;