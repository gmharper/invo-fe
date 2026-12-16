import { memo } from "react";
import FilebarSearch from "./filebarSearch";

// STATE
import { useUIStore } from "@/state";
const { setProperty } = useUIStore.getState();

const FilebarDocumentation = memo(function FilebarDocumentation() {
    const props = useUIStore(s => s.filebarPanel?.documentationProps);

    const search = props?.search ?? "";

    return (
        <div className='flex flex-col'>
            <FilebarSearch 
                placeholder={"Search documentation..."}
                value={search} 
                onChange={(value) => {
                    const newProps = { ...props, search:value };
                    setProperty('filebarPanel', { documentationProps:newProps });
                }}
            />
        </div>
    )
});

export default FilebarDocumentation;