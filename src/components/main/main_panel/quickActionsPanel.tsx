// IMPORTS
import { Inventory } from '../../../classes'
import { AppContext } from '../../../App'

// COMPONENTS

// TYPES
type QuickActionsProps = {
    selectedInventory:string,
    styling:string
}

function QuickActionsPanel({ selectedInventory, styling }:QuickActionsProps):React.JSX.Element {
    return (
        <div className={styling}>

        </div>
    )
}

export default QuickActionsPanel