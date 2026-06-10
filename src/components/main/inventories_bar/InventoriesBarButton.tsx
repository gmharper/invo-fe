// IMPORTS
import { useState, memo } from "react"
import type { Inventory } from "../../../classes"
import { inventoryTypes } from "../../../types/inventoryTypes"

// COMPONENTS
import { styled, Tooltip } from "@mui/material"
import { tooltipClasses } from '@mui/material/Tooltip'
import { type TooltipProps } from "@mui/material/Tooltip"
import MiniInventory from "../../misc/miniInventory"

import { useInventoriesStore, useUIStore } from "@/state"

// TYPE DECLARATION
const { setSelectedInventory } = useUIStore.getState()
const { removeInventory } = useInventoriesStore.getState()

const InventoriesBarButton = memo(function InventoriesBarButton({ inventoryId, menu }:{
    inventoryId:string,
    menu:any,
}):React.JSX.Element {
    const isSelected = useUIStore(s => s.selectedInventory===inventoryId);

    const [hover, setHover] = useState(false)

    const name:string|undefined = useInventoriesStore(s => s.inventories?.get(inventoryId)?.name);
    const type:string|undefined = useInventoriesStore(s => s.inventories?.get(inventoryId)?.type);

    //console.log('<InventoriesBarButton> rerender')

    return (
        <div>
            <div 
                className={'flex flex-row rounded-md w-32 h-full items-center space-x-1 px-1 cursor-pointer ring-1 ' +
                    ((isSelected && hover)? 'ring-fuchsia-300 bg-fuchsia-400'
                    : isSelected? 'ring-fuchsia-400 bg-fuchsia-500'
                    : hover? 'ring-zinc-400 bg-zinc-700' : 'ring-zinc-500 bg-zinc-800'
                )}
                ref={menu.refs.setReference}
                onClick={() => { 
                    setSelectedInventory(inventoryId)
                }}
                onMouseEnter={() => { 
                    setHover(true)
                    menu.openMenu()
                }}
                onMouseLeave={() => { 
                    setHover(false)
                    menu.closeMenu()
                }}
            >
                { /* Inventory Icon */ }
                <div className='flex w-4 h-full items-center'>
                { 
                    type && Object.keys(inventoryTypes).includes(type)?
                    inventoryTypes[type].iconComponentSmall
                    : <></>
                }
                </div>

                { /* Inventory Name */ }
                <p className={'flex h-full text-sm items-center justify-left align-middle truncate ' +(isSelected? 'text-black' : 'gray')}>{ name ?? '' }</p>
                <div className='flex-1' />

                { /* Remove Tab Button */ }
                { hover? 
                    <button className='flex min-w-6 h-6 items-center justify-center z-5'
                        onClick={(e) => { 
                            e.stopPropagation()
                            removeInventory(inventoryId)
                        }}
                    >
                            <p className='flex h-full w-full text-black text-xs font-bold items-center justify-center'>x</p>
                    </button>
                    : <></>
                }
            </div>
        </div>
    )
});

export default InventoriesBarButton;