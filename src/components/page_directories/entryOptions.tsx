import { EllipsisHorizontalIcon, TrashIcon } from "@heroicons/react/24/outline";

import { subEntryStyling, iconStyling } from ".";

function EntryOptions({ width, onOpenMenu }:{ width:number, onOpenMenu:(e:any) => void }) {
    return (
        <div className={subEntryStyling}
            style={{ width, minWidth:width }}
        >
            <div className={'flex h-full hover:bg-zinc-600 items-center cursor-pointer'}
                onClick={(e:any) => {
                    e.stopPropagation();
                    onOpenMenu(e);
                }}
            >
                <EllipsisHorizontalIcon className={iconStyling} />
            </div>
        </div>
    )
};

export default EntryOptions;