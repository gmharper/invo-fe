// IMPORTS
import { Inventory } from '../../../classes'
import { AppContext } from '../../../App'

// COMPONENTS

// TYPES
type SecurityProps = {
    selectedInventory:string,
    styling:string
}

function SecurityPanel({ selectedInventory, styling }:SecurityProps):React.JSX.Element {
    return (
        <div className={styling}>

        </div>
    )
}

export default SecurityPanel