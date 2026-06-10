// IMPORTS

// COMPONENTS
import { Popper, Menu, MenuItem, Paper } from "@mui/material";
import { useEffect, useState } from "react";

// TYPES
type SortByProps = {
    open:boolean,
    anchor:HTMLElement|null,
    handleClose:Function,
    onSort:Function
}

const sorts:any = {
    'type':             { id: 'type', name: 'Type' },
    'name':             { id: 'name', name: 'Name' },
    'completed':        { id: 'completed', name: 'Is Completed' },
    'rating':           { id: 'rating', name: 'Rating' },
    'author':           { id: 'author', name: 'Author' },
    'date_created':     { id: 'date_created', name: 'Date Created' },
    'date_modified':    { id: 'date_modified', name: 'Date Modified' },

    'date_due':         { id: 'date_due', name: 'Date due' },
    'progress':         { id: 'progress', name: 'Progress' },
    'priority':         { id: 'priority', name: 'Priority' },

    'comments_count':   { id: 'comments_count', name: 'Number of comments' },
    'cloned_count':     { id: 'cloned_count', name: 'Number of clones' }
}

function SortByMenu({ open, anchor, handleClose, onSort }:SortByProps):React.JSX.Element {
    const [sortHover, setSortHover] = useState<string>('')
    const [orderMenuPosition, setOrderMenuPosition] = useState<Array<number>>([0, 0])
    const [orderMenuOpen, setOrderMenuOpen] = useState<boolean>(false)

    useEffect(() => {
        const handleKeyDown = (e:any) => {
            console.log('yes')
            if (e.key === 'Escape') {
                setOrderMenuOpen(false)
                handleClose()
            }
        }

        if (open) window.addEventListener('keydown', handleKeyDown)
        if (!open) window.removeEventListener('keydown', handleKeyDown)

        return () => { window.removeEventListener('keydown', handleKeyDown) };
    }, [open])

    const OrderMenu = () => 
        <Popper className={'absolute top-50 left-500 flex flex-col w-40 bg-white rounded-md space-y-1 py-2 '}
            open={orderMenuOpen}
            onMouseLeave={() => { setOrderMenuOpen(false)}}
        >
            <div className='button'
                onClick={() => { 
                    onSort(sortHover, 'ascending') 
                    setOrderMenuOpen(false)
                    handleClose()
                }}
            >
                <p className='text-sm'>Ascending</p>
            </div>

            <div className='button'
                onClick={() => { 
                    onSort(sortHover, 'descending') 
                    setOrderMenuOpen(false)
                    handleClose()
                }}
            >
                <p className='text-sm'>Descending</p>
            </div>
        </Popper>

    return (
        <>
            <Popper className='flex flex-col w-40 bg-white rounded-md space-y-1 py-2'
                placement='right-start'
                anchorEl={anchor}
                open={open}
                modifiers={[{ name: 'offset', options: { offset: [0, 10] } }]}
            >
            { Object.keys(sorts).map((sort:string) => {
                return (
                    <div className='flex w-full cursor-pointer hover:bg-zinc-200 px-2'
                        onMouseEnter={(e:any) => { 
                            setSortHover(sort)
                            setOrderMenuOpen(true) 
                        }}
                    > 
                        <p className='text-sm select-none'>{ sorts[sort].name }</p>
                    </div>
                )
            })}
            </Popper>

            <OrderMenu />
        </>
    )
}

export default SortByMenu