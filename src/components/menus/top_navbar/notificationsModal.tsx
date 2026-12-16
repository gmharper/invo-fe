import { memo } from "react";
import { Z } from "@/tools";
import { useNavigate } from "react-router";

// COMPONENTS
import { Menu } from "@/components/style";
import { FloatingPortal } from "@floating-ui/react";
import { Cog6ToothIcon } from "@heroicons/react/24/outline";
import { Tooltip } from "react-tooltip";


const NotificationsModal = memo(function NotificationsModal({ menu }:{ menu:any }) {
    const navigate = useNavigate();

    return (
        <Menu id={'notifications'} menu={menu}>
            <div className='flex flex-col w-60 h-80'>
                <div className='flex flex-row w-full h-8'>
                    <p className='text flex text-sm h-full select-none'>Notifications</p>
                    <div className='flex-1'/>
                    <div className='flex w-8 h-full items-center cursor-pointer'
                        onClick={() => { navigate("/account/notifications") }}
                        data-tooltip-id="notifications_modal" data-tooltip-content={'Notifications settings'}
                    >
                        <Cog6ToothIcon />
                    </div>
                </div>
            </div>

            <FloatingPortal>
                <Tooltip id={'notifications_modal'}
                    style={{
                        zIndex: Z['tooltips']
                    }}
                />
            </FloatingPortal>
        </Menu>
    )
});

export default NotificationsModal;