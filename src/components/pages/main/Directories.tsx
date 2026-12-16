import { useLocation, useNavigate } from "react-router";

// COMPONENTS
import { 
    PageInventories,
    PageItems,
    PageMachines,
    PageWorkflows,
    PageNodegroups,
    PageFavourites
} from "..";
import { DirectoryTypesBar } from "@/components/page_directories";
import { FloatingPortal } from "@floating-ui/react";
import { Tooltip } from "react-tooltip";

// STATE
import { useUIStore } from "@/state";
import getPathName from "@/scripts/utility/getPathName";
import { Group, Panel } from "react-resizable-panels";
const { setProperty } = useUIStore.getState();

function PageDirectories({ directory }:{ directory:string }) {
    const navigate = useNavigate();
    const location = useLocation();
    const destination = getPathName(location);

    return (
        <div className='relative flex w-full h-full ring-1 rounded-sm overflow-hidden mr-2'>
            <div className={'panel flex flex-col w-full h-full space-y-2 px-4 py-2'}>
                <DirectoryTypesBar selected={directory} 
                    onClick={(id:string) => {
                        if (!destination || !destination[1]) return;
                        setProperty('pageDirectoryProps', { selected_directory:id });
                        
                        navigate(`/${destination[1]}/${id}`)
                    }}
                />

                {
                    directory==='inventories'? <PageInventories />
                    : directory==='items'? <PageItems />
                    : directory==='machines'? <PageMachines />
                    : directory==='workflows'? <PageWorkflows />
                    : directory==='nodegroups'? <PageNodegroups />
                    : directory==='favourites'? <PageFavourites />
                    : <></>
                }

                <FloatingPortal>
                    <Tooltip id={'directories_tooltip'} place={"bottom"} />
                </FloatingPortal>
            </div>
        </div>
    )
};

export default PageDirectories;