// IMPORTS
import { Inventory } from '../../../classes'

// COMPONENTS

// TYPES
type DashboardProps = {
    inventory:Inventory,
    setInventory:any
}

function DashboardPanel({ inventory, setInventory }:DashboardProps):React.JSX.Element {
    return (
        <div className='flex flex-row w-full h-full ring-1 ring-gray-500'>

        </div>
    )
}

export default DashboardPanel