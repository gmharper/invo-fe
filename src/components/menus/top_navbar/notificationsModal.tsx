import { memo } from "react";
import { useNavigate } from "react-router";

// COMPONENTS
import { Menu } from "@/components/style";
import { Cog6ToothIcon } from "@heroicons/react/24/outline";
import { Check } from "@mui/icons-material";


const NotificationsModal = memo(function NotificationsModal({ menu }:{ menu:any }) {
    const navigate = useNavigate();

    return (
        <Menu id={'notifications'} menu={menu} styling={'rounded-xl ring-2 overflow-hidden'}>
            <div className='flex flex-col w-80 p-3 space-y-2'>
                <div className='flex flex-row w-full h-8 items-center space-x-1'>
                    <p className='text text-md font-bold select-none'>Your Notifications</p>
                    <p className='hint text-xs'>{ "(0)" }</p>
                    <div className='flex-1'/>

                    <div className='flex w-6 h-6 ring-1 rounded-md items-center p-1 cursor-pointer hover:bg-zinc-900'
                        onClick={() => { navigate("/account/notifications") }}
                        data-tooltip-id="notifications_modal" data-tooltip-content={'Notifications settings'}
                    >
                        <Cog6ToothIcon />
                    </div>
                </div>

                <div className='flex flex-row w-full ring-1 rounded-full items-center p-1 space-x-1 bg-[#19152b] ring-1 shadow-[0_6px_18px_rgba(147,51,234,0.35)]'
                    style={{"--tw-ring-color": '#595eac'}}
                >
                    <div className='flex w-8 h-8 ring-1 rounded-full items-center justify-center'>
                        <Check className='text-violet-600' />
                    </div>

                    <p className='text text-sm'>You're all caught up!</p>
                </div>

            </div>
        </Menu>
    )
});

export default NotificationsModal;