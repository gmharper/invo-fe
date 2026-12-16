import { memo, useEffect, useState } from "react";

import axios from "axios";
import JsonEntries from "@/components/style/json/jsonEntries";
import { Refresh } from "@mui/icons-material";

const ItemApi = memo(function ItemApi({ path }:{ path:string|null }) {
    const [input, setInput] = useState<string|null>(path);
    const [data, setData] = useState<any|null>(null);

    async function fetchData(url:string) {
        if (!url) return;

        axios.get(url)
        .then((res:any) => {
            setData(res);
        });
    };

    useEffect(() => {
        if (path) fetchData(path);
    }, []);
    
    return (
        <div className='flex flex-col w-full h-full px-2 space-y-2'>
            <div className='flex flex-row w-full h-7 space-x-2'>
                <p className='text flex w-16 h-full text-sm items-center select-none'>Path</p>

                <input className='input flex w-100 text-sm h-full ring-1 rounded-md px-2'
                    value={input ?? ""}
                    onChange={(e:any) => {
                        setInput(e.target.value);
                    }}
                />

                <div className='panel2 flex min-w-7 w-7 h-7 ring-1 rounded-md items-center justify-center cursor-pointer'
                    onClick={() => { if (input) fetchData(input) }}
                >
                    <Refresh className='icon flex w-full h-full' />
                </div>
            </div>

            <JsonEntries input={data} readOnly />
        </div>
    )
});

export default ItemApi;