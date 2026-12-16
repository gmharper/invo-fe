const containerStyling = 'panel2 flex flex-col w-full max-h-200 ring-1 rounded-md overflow-hidden ';
const entryStyling = (isSelected:boolean=false, idx:number=0):string => {
    return 'flex flex-row min-h-7 h-7 items-center divide-x-1 divide-zinc-800 ' +(isSelected? 'bg-zinc-700 ' : (idx % 2 === 0)? 'list1 ' : 'list2 ')
};
const subEntryStyling = 'flex h-full items-center px-1 ';
const pStyling = 'text flex h-full text-xs text-left truncate items-center select-none ';
const iconStyling = 'icon flex max-w-5 w-5 h-full items-center justify-center select-none ';

import DirectoryTypesBar from "./directoryTypesBar";
import DirectorySortBar from "./directorySortBar";
import DirectoryOptionsBar from "./directoryOptionsBar";
import DirectorySearch from "./directorySearch";

import Expander from "./expander";
import EntryOptions from "./entryOptions";

import InventoryEntry from "./inventoryEntry";
import ItemEntry from "./itemEntry";
import MachineEntry from "./machineEntry";
import WorkflowEntry from "./workflowEntry";
import NodegroupEntry from "./nodegroupEntry";
import FavouriteEntry from "./favouriteEntry";

export {
    containerStyling,
    entryStyling,
    subEntryStyling,
    pStyling,
    iconStyling,

    DirectoryTypesBar,
    DirectorySortBar,
    DirectoryOptionsBar,
    DirectorySearch,

    Expander,
    EntryOptions,

    InventoryEntry,
    ItemEntry,
    MachineEntry,
    WorkflowEntry,
    NodegroupEntry,
    FavouriteEntry
};