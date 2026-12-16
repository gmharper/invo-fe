import { memo } from "react";

const FilebarSearch = memo(function FilebarSearch({ placeholder, value, onChange }:{ 
    placeholder?:string, 
    value:string|null|undefined, 
    onChange:(value:string) => void 
}) {
    return (
        <div className='flex w-full w-full max-h-9 h-9 p-2'>
            <input className='input flex w-full ring-1 rounded-full text-xs px-2'
                type={'search'}
                placeholder={placeholder ?? ""}
                value={value ?? ""}
                onChange={(e:any) => { 
                    onChange(e.target.value);
                }}
            />
        </div>
    )
});

export default FilebarSearch;