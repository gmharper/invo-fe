import { memo } from "react";

const ItemComments = memo(function ItemComments({ comments }:{ comments:Set<string>|null }) {
    return (
        <div className='flex flex-col w-full h-full p-2'>
            <p className='text flex w-full justify-start'>Comments</p>

            {}
        </div>
    )
});

export default ItemComments;