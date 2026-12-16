import { memo } from "react";

import Menu from "@/components/style/menu/Menu";

// STATE
import { useCanvasStore, useMenusStore } from "@/state";
const { closeMenu } = useMenusStore.getState();
const { setProperty, setGroupHistory } = useCanvasStore.getState();

import { entryStyling, pStyling } from "@/components/style/menuStyling";

const GroupHistoryModal = memo(function GroupHistoryModal({ menu }:{
    menu:any
}):React.JSX.Element {
    const selectedWorkflow = useCanvasStore(s => s.selectedWorkflow);
    const groupHistory = useCanvasStore(s => s.groupHistory);

    if (!groupHistory) return <></>;

    const history:Array<string> = groupHistory.map((historyId:string, idx:number) => {
        if ((idx===groupHistory.length -1) && selectedWorkflow) return selectedWorkflow
        else return historyId;
    });

    return (
        <Menu id={'groupHistory'} menu={menu}>
            <div className='flex flex-col w-40'>
            { history.map((workflowId:string) =>
                <div className={entryStyling}
                    onClick={() => {
                        if (workflowId===selectedWorkflow) { 
                            setGroupHistory([]);
                            setProperty('selectedWorkflow', selectedWorkflow);
                        } else {
                            const indexOf:number = groupHistory.indexOf(workflowId);

                            const newGroupHistory = groupHistory.slice(0, groupHistory.length - indexOf);
                            setGroupHistory(newGroupHistory);
                        };
                        closeMenu('groupHistory');
                    }}
                >
                    <p className={pStyling}>{ workflowId }</p>
                </div>
            )}
            </div>
        </Menu>
    )
});

export default GroupHistoryModal;