import { memo } from "react";

const FilebarSortBar = memo(function FilebarSortBar({ sort, direction, props, onSort }:{ 
    sort:string|null,
    direction:string|null, 
    props:any,
    onSort:(props:any) => void
}) {
    return (
        <div className='flex flex-row w-full h-6 px-1'>
            {/* <div className='flex min-w-8 w-8 h-full items-center cursor-pointer'
                onClick={(e:any) => { 
                    e.stopPropagation();

                    const newSortDirection = sort==='type'? direction==='ascending'? 'descending' : 'ascending' : null;
                    const newProps = { ...props, sort:"type", sort_direction:newSortDirection };
                    onSort(newProps)
                }}
            >
                <p className='text flex text-xs select-none'>Type</p>
            </div> */}

            <div className='flex w-full h-full items-center cursor-pointer'
                onClick={(e:any) => { 
                    e.stopPropagation();

                    const newSortDirection = sort==='name'? direction==='ascending'? 'descending' : 'ascending' : null;
                    const newProps = { ...props, sort:"name", sort_direction:newSortDirection };
                    onSort(newProps);
                }}
            >
                <p className='text flex text-xs select-none'>Name</p>
            </div>
        </div>
    )
});

export default FilebarSortBar;