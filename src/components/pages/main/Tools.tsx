import { memo } from "react";
import { useNavigate } from "react-router";

// COMPONENTS
import { Group, Panel, Separator } from "react-resizable-panels";
import { FilebarTools } from "../../filebar/index";

import { ToolsApiAssistant } from "@/components/page_tools";

// STATE
import { useUIStore } from "@/state";

const PageTools = memo(function PageTools({ }:{ }) {
    const props = useUIStore(s => s.pageToolsProps);
    const selected = props?.selectedTool;

    const ToolCard = ({ name, description, to }:{ name?:string, description?:string, to?:string }) => {
        const navigate = useNavigate();

        return (
            <div className='panel2 flex flex-col w-80 h-80 ring-1 p-4 cursor-pointer hoverable'
                onClick={() => { navigate(`/tools/${to}`)}}
            >
                <h2 className='select-none'>{ name }</h2>

                <p className='flex w-full h-full select-none'>
                    { description }
                </p>
            </div>
        )
    };

    return (
        <div className={'relative bar flex w-full h-full ring-1 rounded-xl overflow-hidden mr-2'}>
            <Group>
                <Panel collapsible defaultSize='250px' minSize='150px' maxSize='400px'>
                    <FilebarTools />
                </Panel>

                { /* INVENTORY PANEL */ }
                <Panel minSize='600px'>
                {
                    (selected === 'api_assistant') ? <ToolsApiAssistant />
                    : <></>
                }
                </Panel>
            </Group>
        </div>
    )
});

export default PageTools;