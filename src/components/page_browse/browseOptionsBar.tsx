import { memo } from "react";

// COMPONENTS
import { Bars3Icon } from "@heroicons/react/24/outline";
import { ArrowDropDown } from "@mui/icons-material";
import { OpenOptionsButton, FiltersDropdown } from "@/components/style";

// STATE
import { useUIStore, useMenusStore, type BrowseProps } from "@/state";
const { setProperty } = useUIStore.getState();
const { toggleMenu } = useMenusStore.getState();

const pStyling = 'flex w-full h-full text text-sm items-center justify-center px-2 pointer-events-none select-none'

const BrowseOptionsBar = memo(function BrowseOptionsBar() {
    const browseProps:BrowseProps = useUIStore(s => s.pageBrowseProps);

    const types:Record<string, any> = {
        'collections':      { name: 'Collections' },
        'dashboardTabs':    { name: 'Dashboard Tabs' },
        'users':            { name: 'Users' },
        'inventories':      { name: 'Inventories' },
        'items':            { name: 'Items' },
        'machines':         { name: 'Machines' },
        'workflows':        { name: 'Workflows' },
        'nodegroups':       { name: 'Nodegroups' },
        'nodes':            { name: 'Nodes' }
    };

    const TypeTab = ({ id, value }:{ id:string, value:any }) => {
        return  <div className={'flex min-w-10 h-full items-center rounded-md ring-1 cursor-pointer ' +((browseProps.type===id)? 'select ' : 'panel2 ')}
            onClick={() => {
                setProperty('pageBrowseProps', { type:id });
            }}
        >
            <p className={pStyling}>{ value.name }</p>
        </div>
    }

    return (
        <div className='flex flex-row w-full h-6 space-x-2 px-8'>
        { /* TYPES */ }
            <div className='flex flex-row w-full h-full space-x-1'>
            {
                Object.entries(types).map(([key, value]:[key:string, value:any]) =>
                    <TypeTab id={key} value={value} />
                )
            }
            </div>

            <div className='flex-1'/>

            <FiltersDropdown fn={(e:any) => toggleMenu('browseFilter', { el:e.currentTarget} )}/>

            <OpenOptionsButton styling={'w-6 h-6'} />
        </div>
    )
});

export default BrowseOptionsBar;