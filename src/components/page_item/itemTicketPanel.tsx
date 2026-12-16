import { memo } from "react";

const rowStyling = 'flex flex-row w-full h-8'
const pStyling = 'text text-sm select-none';

const ItemTicketPanel = memo(function ItemTicketPanel({ item }:{ item:any }) {
    return (
        <div className='panel2 flex flex-col ring-1 rounded-sm p-1'>
            <div className={rowStyling}>
                <p className={pStyling}>Priority</p>
                
            </div>

            <div className={rowStyling}>
                <p className={pStyling}>Progress</p>

            </div>
        </div>
    )
});

export default ItemTicketPanel;