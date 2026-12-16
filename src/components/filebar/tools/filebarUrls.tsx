import { memo } from "react";

// COMPONENTS
import FilebarEntry from "../filebarEntry";
import FilebarSearch from "../filebarSearch";
import { CircularProgress } from "@mui/material";

import { useMenusStore, useUIStore, useUserStore } from "@/state";
const { setProperty } = useUIStore.getState();
const { openMenu } = useMenusStore.getState();

const FilebarUrls = memo(function FilebarUrls() {
    const hydrated = useUserStore(s => s.hydrated);

    const savedUrls = useUserStore(s => s.savedUrls);

    const props = useUIStore(s => s.pageToolsProps?.api_assistant);
    const selected = props?.selected;

    const urls = new Map([
        ['1', { url:'', name:'a', description:'' }],
        ['2', { url:'', name:'b', description:'' }],
        ['3', { url:'', name:'c', description:'' }],
        ['4', { url:'', name:'d', description:'' }],
        ['5', { url:'', name:'e', description:'' }],
    ]);

    return (
        <div className='flex flex-col w-full h-full'>
            { !hydrated ? 
            <div className='flex w-full h-full items-center justify-center'><CircularProgress /></div>
            :
            <div className='flex flex-col w-full h-full'>
                <FilebarSearch 
                    placeholder={"Search saved urls..."}
                    value={props?.search ?? ""}
                    onChange={(value:string) => {
                        const props = useUIStore.getState().pageToolsProps;
                        setProperty('pageToolsProps', { ...props, api_assistant: { ...props?.api_assistant, search:value }})
                    }}
                />

                <div className='divider h-[1px]' />

                <div className='flex flex-col w-full h-full overflow-y-scroll px-2 py-1'>
                {
                    savedUrls && [...savedUrls].map(([_id, savedUrl]:[_id:string, savedUrl:any]) =>
                        <FilebarEntry 
                            id={savedUrl.url}
                            name={savedUrl.name}
                            isSelected={selected===_id}
                            onSelect={() => {
                                const props = { ...useUIStore.getState().pageToolsProps };
                                if (!props) return;
    
                                const newProps = { ...props, 'api_assistant':{ ...props?.api_assistant, selected:_id }};
                                setProperty('pageToolsProps', newProps);
                            }} 
                            onRightClick={(e:any) => {
                                const props = { ...useUIStore.getState().pageToolsProps };
                                if (!props) return;
    
                                const newProps = { ...props, 'api_assistant':{ ...props?.api_assistant, selected:_id }};
                                setProperty('pageToolsProps', newProps);
                                openMenu('savedUrlContext', { open:true, el:e.currentTarget });
                            }}
                        />
                    )
                }
                </div>
            </div>

            }
        </div>
    )
});

export default FilebarUrls;