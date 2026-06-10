type Props = {
    menuOpen:boolean,
    positionX:string,
    positionY:string,
    onOptionSelected:Function
};

import itemTypes from '@/types/itemTypes';

function AddSlotMenu({ menuOpen, positionX='500px', positionY='500px', onOptionSelected }:Props) {
    return (
        <>
        { menuOpen ?
            <div style={{ position: 'absolute', top: positionX, left: positionY }}
                className='flex flex-col w-60 bg-white rounded-md items-center justify-center p-1 space-y-1 cursor-pointer'
            >
                { /* CREATE EMPTY ITEM */ }
                <div className='flex flex-row w-full h-6 rounded-md ring-1 ring-gray-500 items-center'>
                    <p className='flex w-full text-black text-sm leading-2 justify-center'>new Empty Item</p>
                </div>
    
                <div className='divider my-2'/>
    
            { Object.keys(itemTypes).map((key:string) => 
                <div className='flex flex-row w-full h-6 rounded-md space-x-1 ring-1 ring-gray-300 items-center cursor-pointer px-1'
                    onClick={() => { onOptionSelected(itemTypes[key].id) }}>
                    <div className='flex w-4 h-full place-items-center justify-center'>
                        { itemTypes[key].iconComponent }
                    </div>
                    <p className='flex w-full text-black text-sm text-center leading-2 justify-center select-none'>{ 'new ' +itemTypes[key].name }</p>
                </div>
            )}
            </div>
            : <></>
        }
        </>
    )
}

export default AddSlotMenu