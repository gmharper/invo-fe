import { memo, useState } from "react";
import { NavLink, useNavigate } from "react-router";

const BrowseCard = memo(function BrowseCard({ type, id, value }:{ 
    type:string, 
    id:string, 
    value:any 
}) {
    const navigate = useNavigate();
    
    const [loading, setLoading] = useState<boolean>(false);
    const [error, setError] = useState(null);

    const onCardPressed = () => {
        // to_do: need to await download

        switch (type) {
            case "dashboard_tab":
                navigate("/dashboard")
                break;
            case "inventory":
                navigate("/inventory")
                break;
            case "item":
                navigate("/item")
                break;
            case "machine":
                navigate("/automation")
                break;
            case "workflow":
                navigate("/nodegraph")
                break;
            case "node":
                navigate("/nodegraph")
                break;
        }
    };

    return (
        <div className='relative panel2 flex flex-col min-w-60 w-60 min-h-60 h-60 ring-1 rounded-md hover:scale-105 hover:shadow-lg cursor-pointer'
            onClick={() => {
                onCardPressed();
            }}
        >
            <div className='panel2 absolute top-2 left-2 flex w-16 h-6 ring-1 rounded-full'>
                <p className='flex w-full h-full text text-xs truncate px-1 items-center justify-center select-none'>{ value.type ?? '' }</p>
            </div>

            <NavLink className='absolute top-10 left-2 w-full h-8 flex flex-row space-x-2 cursor-pointer' to={`/${value.author}`}
                onClick={(e:any) => {
                    e.stopPropagation();
                }}
            >
                <div className='panel2 flex min-w-8 w-8 min-h-8 h-8 ring-1 rounded-full'>

                </div>

                <p className='text text-xs flex w-full h-full items-center select-none'>{ value.author ?? '' }</p>
            </NavLink>

            <div className='flex-1' />

            <div className='flex flex-col rounded-md ring-1'>
                { /* NAME */ }
                <div className='flex flex-row px-2'>
                    <p className='text text-md font-bold truncate select-none'>{ value.name ?? '' }</p>
                </div>

                { /* DESCRIPTION */ }
                <div className='flex flex-row px-2 max-h-16 h-16 overflow-hidden'>
                    <p className='text text-xs text-left select-none'>{ value.description ?? '' }</p>
                </div>
            </div>
        </div>
    )
});

export default BrowseCard;