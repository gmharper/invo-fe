import { memo } from "react";

const PanelRow = memo(function PanelRow({ name='', children, styling }:{
    name?:string,
    children?:React.JSX.Element,
    styling?:string
}) {
    return (
        <div className={'flex flex-row w-full items-start justify-start ' +styling}>
            <div className='flex min-w-40 w-40 items-center'>
                <p className='text flex h-full text-sm items-center pointer-events-none select-none truncate'>{ name }</p>
            </div>

            { children }

            <div className='flex-1'/>
        </div>
    )
});

export default PanelRow;