import { useDashboardStore } from "@/state";
import { memo } from "react";

const DashboardPropertiesPanel = memo(function DashboardPropertiesPanel() {
    const selectedPanel:string|null|undefined = useDashboardStore(s => s.selectedPanel);

    return (
        <div className='relative bar flex flex-col w-full h-full border-l-1 border-zinc-900'
            style={{ zIndex: 50 }}
        >
            <div className='flex flex-col w-full'>
                <p className='text text-md'>{ selectedPanel? selectedPanel : "" }</p>
            </div>
        </div>
    )
});

export default DashboardPropertiesPanel;