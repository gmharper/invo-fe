import { memo } from "react";

import { useUIStore } from "@/state";

const DirectorySearch = memo(function DirectorySearch({ type, setSearch }:{ 
    type:string, 
    setSearch:(e:any) => void 
}) {
    const search:string|null|undefined = useUIStore(s => s.pageDirectoryProps?.search);

    return (
        <div className='panel2 flex min-w-80 w-80 h-full ring-1 rounded-sm overflow-hidden'>
            <input className='input flex w-full h-full text-xs px-1'
                spellCheck={false}
                value={search ?? ""}
                placeholder={`Search ${type}...`}
                onChange={(e:any) => { setSearch(e.target.value) }}
            />
        </div>
    )
});

export default DirectorySearch;