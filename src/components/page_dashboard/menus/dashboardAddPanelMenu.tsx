import { memo } from "react";

import DashboardPanels from "@/types/dashboardPanels";

import { Menu, MenuBasic } from "@/components/style";
import { ArrowRight } from "@mui/icons-material";

// STATE
import { useDashboardStore, useMenusStore } from "@/state";
const { closeAll, openMenu } = useMenusStore.getState();
const { setProperty } = useDashboardStore.getState();

const DashboardAddPanelMenu = memo(function DashboardAddPanelMenu({ menu }:{ menu:any }) {
    const Entry = ({ entry }:{ entry:any }) => {
        return (
            <div className={'flex flex-row w-full h-6 items-center rounded-sm hovered px-1 ' +(!entry.mouseEnter && 'cursor-pointer')}
                onPointerEnter={(e:any) => {
                    if (entry.hoverable && entry.onHover) entry.onHover(e);
                }}
                onPointerDown={(e:any) => {
                    closeAll();
                    if (e.button !== 0) return;
                    if (!entry.hoverable) setProperty('addingPanel', { e, type:entry.id, name:entry.name });
                }}
            >
                <p className='text flex w-full h-full items-center text-xs select-none'>{ entry.name ?? "" }</p>
                <div className='flex-1' />
                { entry.hoverable && <ArrowRight /> }
            </div>
        )
    };

    return (
        <Menu id={'dashboardAddPanel'} menu={menu}>
            <div className='flex flex-col w-40'>
            {
                Object.entries(DashboardPanels).map(([key, value]:[key:string, value:any]) => {
                    if (value.name==='Divider') return <div className='divider flex w-full h-[1px]' />

                    return (
                        <Entry entry={value} />
                    )
                })
            }
            </div>
        </Menu>
    )
})

export default DashboardAddPanelMenu;