// IMPORTS
import { useRef, useState, memo, useEffect } from "react";

// COMPONENTS

// TYPES
import { getIconComponent } from '@/types/itemTypes';

// STATE
import { useInventoriesStore, useMenusStore } from "@/state";
import { CircularProgress } from "@mui/material";
const { toggleMenu } = useMenusStore.getState();
const { deleteSlot } = useInventoriesStore.getState();

function GridSlot({ inventoryId, itemId, idx, item, loading, error }:{
    inventoryId:string,
    itemId:string|null|undefined,
    idx:number,
    item:any|null|undefined,
    loading:boolean,
    error:any|null
}):React.JSX.Element {
    const slotRef = useRef(null);
    const optionsRef = useRef(null)

    const [imageLoading, setImageLoading] = useState(false)
    const [imageError, setImageError] = useState(false)
    const imageRef = useRef(null);

    const virtualRef = (el:Element) => {
        return {
            getBoundingClientRect: () => el.getBoundingClientRect(),
        };
    };

    console.log(idx, item);

    return (
        <>
            <div className={'relative flex min-h-18 h-18 min-w-18 w-18 items-center justify-center rounded-md '}
                draggable={false}
                onDragStart={(e:any) => { e.preventDefault(); }}
                onDragOver={(e:any) => { e.preventDefault(); }}
            >
                { loading? <CircularProgress className='flex w-full h-full items-center justify-center' />
                    : error? <></>
                    :
                    <>
                        <div className='relative flex flex-col min-h-full w-full p-1 items-center'
                            draggable={false}
                        >
                            { /* ITEM NAME */ }
                            <p className='text flex w-full text-xs no-select overflow-ellipsis leading-none items-center justify-center'>
                                { item?.name ?? "asdf" }
                            </p>
        
                            <div className='flex-1' draggable={false}/>
        
                            { /* ITEM ICON */ }
                            { item?.type &&
                            <div className='absolute bottom-0 flex w-8 h-3 ring-1 ring-gray-300 rounded-md items-center justify-center bg-gray-200'
                                draggable={false}
                            >
                                { getIconComponent(item?.type, 'flex max-w-3 w-3 h-full text-black items-center p-[0px]') }
                            </div> 
                            }
                        </div>
                    {/* { slotHover &&
                        <ButtonRound 
                            handlePress={(e:any) => {
                                e.stopPropagation();
                                toggleMenu('slotOptions', { el:virtualRef(e.currentTarget), id:inventoryId, idx:idx });
                            }}
                            icon={<EllipsisHorizontalIcon className='w-full h-full text-black font-bold'/>}
                            styling={'absolute -top-2 left-1'}
                        />
                    }
                    {
                        slotHover &&
                        <ButtonRound 
                            handlePress={(e:any) => {
                                e.stopPropagation();
                                deleteSlot(inventoryId, idx);
                            }}
                            icon={<TrashIcon className='text-black font-bold'/>}
                            styling={'absolute -top-2 right-1'}
                        />
                    } */}
                    </>
                }
            </div>
        </>
    )
};

export default GridSlot;