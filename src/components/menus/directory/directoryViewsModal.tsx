import { memo, useState } from "react";

import { Menu } from "@/components/style";

// STATE
import { useMenusStore } from "@/state";
import { ArrowDropDown, ArrowLeft, ArrowRight } from "@mui/icons-material";
import { MinusIcon, PlusIcon } from "@heroicons/react/24/outline";

interface Entry {
    id:string,
    name:string
};

const buttonStyling = 'hovered panel2 flex w-6 h-6 ring-1 rounded-sm items-center justify-center cursor-pointer';

const DirectoryViewsModal = memo(function DirectoryViewsModal({ menu }:{ menu:any }) {
    const directoryViewsModal = useMenusStore(s => s.menus.get('directoryViews'));

    const type:string|null|undefined = directoryViewsModal?.type;

    const [selectedEntries, setSelectedEntries] = useState<Array<Entry>>([]);
    const [selected, setSelected] = useState<string|null>(null);

    const [viewDropdownOpen, setViewDropdownOpen] = useState<boolean>(false);

    const Entry = ({ entry, idx }:{ entry:Entry, idx:number }) => {
        return (
            <div className={'flex flex-row w-full h-5 items-center ' +((idx % 2===0)? 'list1' : 'list2')}>
                <p className='text flex w-full h-full text-xs'>{ entry.name ?? "" }</p>
            </div>
        )
    };

    return (
        <Menu id={'directoryViews'} menu={menu} isFloating={true}>
            <div className='flex flex-col w-200 h-150 p-6 space-y-2'>
                <div className='flex flex-row w-full h-6 space-x-2'>
                    { /* VIEW SELECTOR */ }
                    <div className='panel2 flex w-50 h-full ring-1 rounded-sm cursor-pointer'
                        onClick={(e:any) => { setViewDropdownOpen(!viewDropdownOpen); }}
                    >
                        <p></p>
                        <div className='flex-1' />
                        <ArrowDropDown />
                    </div>

                    <div className={buttonStyling}>
                        <PlusIcon />
                    </div>

                    <div className={buttonStyling}>
                        <MinusIcon />
                    </div>
                </div>

                { /* ENTRIES SELECTOR PANEL */ }
                <div className='flex flex-row w-full h-full space-x-2'>
                    <div className='panel2 flex w-full h-full ring-1 rounded-md overflow-hidden'>
                        <div className='flex flex-col w-full h-full overflow-y-scroll'>
                        {
                            type==='inventories'? <></>
                            : type==='items'? <></>
                            : type==='machines'? <></>
                            : type==='workflows'? <></>
                            : type==='nodegroups'? <></>
                            : <></>
                        }
                        </div>
                    </div>

                    <div className='flex flex-col h-full space-y-2 items-center justify-center'>
                        <div className='panel2 flex w-7 h-7 ring-1 rounded-sm items-center justify-center cursor-pointer'
                            onClick={() => {}}
                        >
                            <ArrowLeft className='icon '/>
                        </div>

                        <div className='panel2 flex w-7 h-7 ring-1 rounded-sm items-center justify-center cursor-pointer'
                            onClick={() => {}}
                        >
                            <ArrowRight />
                        </div>
                    </div>

                    <div className='panel2 flex w-full h-full ring-1 rounded-md overflow-hidden'>
                        <div className='flex flex-col w-full h-full overflow-y-scroll'>
                        {
                            selectedEntries.map((entry:Entry, idx:number) => {
                                return <Entry entry={entry} idx={idx} />
                            })
                        }
                        </div>
                    </div>
                </div>

                <div className='flex flex-row w-full h-7 justify-center'>
                    <div className='panel2 flex w-32 h-full ring-1 rounded-sm items-center justify-center cursor-pointer'
                        onClick={(e:any) => {}}
                    >
                        <p className='text flex select-none'>Confirm</p>
                    </div>
                </div>
            </div>
        </Menu>
    )
});

export default DirectoryViewsModal;