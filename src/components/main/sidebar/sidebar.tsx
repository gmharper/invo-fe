import { 
    Cog6ToothIcon,
    ExclamationCircleIcon, 
    LightBulbIcon, 
    ClockIcon 
} from "@heroicons/react/24/outline"
import { Tooltip } from "react-tooltip"

const sidebarButtons:any = {
    'dashboard':                { name: 'Dashboard' },
    'inventory_settings':       { name: 'Settings' },
    'quick_actions':            { name: 'Quick Actions' },
    'alerts':                   { name: 'Alerts' },
    'automation':               { name: 'Automation' }
}

function Sidebar():React.JSX.Element {
    function _on_selected() {

    }

    return (
        <>
            <div className='flex flex-col min-w-16 w-16 h-full bg-white rounded-xl p-2 space-y-2'>
                <button className='bg-white h-12'
                    data-tooltip-id='sidebar_button_tooltip' data-tooltip-content='Dashboard'
                    onClick={() => {}}
                >

                </button>

                <button className='bg-white h-12' 
                    data-tooltip-id='sidebar_button_tooltip' data-tooltip-content='Settings'
                    onClick={() => {}}
                >
                    <Cog6ToothIcon className='text-black'/>
                </button>

                <button className='bg-white h-12'
                    data-tooltip-id='sidebar_button_tooltip' data-tooltip-content='Quick Actions'
                    onClick={() => {}}
                >
                    <LightBulbIcon className='text-black'/>
                </button>

                <button className='bg-white h-12'
                    data-tooltip-id='sidebar_button_tooltip' data-tooltip-content='Alerts'
                    onClick={() => {}}
                >
                    <ExclamationCircleIcon className='text-black'/>
                </button>

                <button className='bg-white h-12'
                    data-tooltip-id='sidebar_button_tooltip' data-tooltip-content='Automation'
                >
                    
                </button>


            </div> 

            <Tooltip id='sidebar_button_tooltip' place='right' />
        </>
    )
}

export default Sidebar