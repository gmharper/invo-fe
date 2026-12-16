import { CpuChipIcon, Squares2X2Icon, StarIcon } from "@heroicons/react/24/outline";
import { AccountTree, Category, Inventory2, Polyline } from "@mui/icons-material";

const directoryTypes = {
    'collections':      { name: 'Collections' },
    'inventories':      { name: 'Inventories' },
    'items':            { name: 'Items' },
    'machines':         { name: 'Machines' },
    'workflows':        { name: 'Workflows' },
    'nodegroups':       { name: 'Nodegroups' },
    'favourites':       { name: 'Favourites' }
};

const iconStyling = 'icon flex items-center select-none '

function getIconComponent(type:string, styling?:string) {
    switch (type) {
        case 'collections':
        case 'collection':
            return <Inventory2 className={iconStyling +styling} />
        case 'inventories':
        case 'inventory':
            return <Squares2X2Icon className={iconStyling +styling} />
        case 'items':
        case 'item':
            return <Category className={iconStyling +styling} />
        case 'machines':
        case 'machine':
            return <CpuChipIcon className={iconStyling +styling} />
        case 'workflows':
        case 'workflow':
            return <Polyline className={iconStyling +styling} />
        case 'nodegroups':
        case 'nodegroup':
            return <AccountTree className={iconStyling +styling} />
        case 'favourites':
        case 'favourite':
            return <StarIcon className={iconStyling +styling}/>
    }
};

export {
    directoryTypes, getIconComponent
};