import { memo } from "react";

import { useNavigate } from "react-router";

// COMPONENTS
import FilebarEntry from "./filebarEntry";
import FilebarSearch from "./filebarSearch";

import FilebarUrls from "./tools/filebarUrls";

import { useUIStore } from "@/state";
const { setProperty } = useUIStore.getState();

const FilebarTools = memo(function FilebarTools() {
    const navigate = useNavigate();

    const props:Record<string, any>|undefined = useUIStore(s => s.filebarPanel?.toolsProps);
    const selected:string|undefined = useUIStore(s => s.pageToolsProps?.selectedTool);

    const entries = {
        'api_assistant':    { name: 'API Assistant' },
        'prompt':           { name: 'OpenAI Prompter'}
    };

    return (
        <div className='bar flex flex-col w-full h-full border-r-1 border-zinc-900'>
            <div className='flex flex-col w-full h-50'>
                <FilebarSearch 
                    placeholder={"Search tools..."}
                    value={props?.search ?? ""}
                    onChange={(value) => {
                        const newProps = { ...props, search:value };
                        setProperty('filebarPanel', { toolsProps:newProps });
                    }}
                />

                <div className='divider h-[1px]' />

                <div className='flex flex-col w-full h-full overflow-y-scroll px-2 py-1'>
                {
                    Object.entries(entries).map(([key, value]) =>
                        <FilebarEntry 
                            id={key}
                            name={value.name}
                            isSelected={selected===key}
                            onSelect={() => {
                                setProperty('pageToolsProps', { selectedTool:key });
                                navigate("/tools/" +key)
                            }}
                        />
                    )
                }
                </div>
            </div>
        
            <div className='divider flex w-full h-[1px]'/>
        {
            selected==='api_assistant'? <FilebarUrls />
            : <></>
        }
        </div>
    )
});

export default FilebarTools;