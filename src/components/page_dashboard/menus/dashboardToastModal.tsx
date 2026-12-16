import { memo, useState } from "react";

import { BlockToast } from "@/components/style/toast";
import { useMenusStore } from "@/state";
const { closeMenu } = useMenusStore.getState();

const DashboardToastModal = memo(function DashboardToastModal() {
    const dashboardToastModal = useMenusStore(s => s.menus.get('dashboardToast'));
    const id:string|null|undefined = dashboardToastModal?.props?.id ?? null;
    const position = dashboardToastModal?.props?.position ?? null;

    return (
        <BlockToast open={dashboardToastModal?.open ?? false} onClose={() => { closeMenu('dashboardToast') }} position='right'>
            <div className='flex flex-col w-60 h-40'>
                <p className='text flex w-full h-6 text-xs items-center select-none'>{ id ?? "" }</p>
                <p className='text flex w-full h-6 text-xs items-center select-none'>{ String(position) ?? "null" }</p>
            </div>
        </BlockToast>
    )
});

export default DashboardToastModal;