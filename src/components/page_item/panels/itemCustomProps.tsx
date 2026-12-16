import { memo } from "react";

const ItemCustomProps = memo(function ItemCustomProps({ props }:{ props:any }) {
    return (
        <div className='flex w-full h-full p-2'>
            <p className='text flex w-full justify-start'>Custom Props</p>
        </div>
    )
});

export default ItemCustomProps;