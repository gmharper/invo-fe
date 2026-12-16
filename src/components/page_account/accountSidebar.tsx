import { memo, type Dispatch, type SetStateAction } from "react";
import { NavLink, useLocation } from "react-router";

import { BellIcon, Cog6ToothIcon, EnvelopeIcon, KeyIcon, LockClosedIcon, PaintBrushIcon, UserIcon } from "@heroicons/react/24/outline";
import { Keyboard } from "@mui/icons-material";
import { useUIStore } from "@/state";
import getPathName from "@/scripts/utility/getPathName";

const { setProperty } = useUIStore.getState();

const iconStyling = 'icon flex h-full w-5 h-5 justify-center items-center select-none';

const AccountSideBar = memo(function AccountSideBar() {
    const url = useLocation();
    const destination = getPathName(url);

    const selectedEntry = useUIStore(s => s.selectedAccountTab);

    const entries:Record<string,any> = {
        'profile':          { name: 'Profile Appearance', icon: <UserIcon className={iconStyling} />,
            goto: '/account/profile' },
        'personalise':      { name: 'Personalise', icon: <PaintBrushIcon className={iconStyling} />,
            goto: '/account/personalise' },
        'keys':             { name: 'Key Bindings', icon: <Keyboard className={iconStyling} />,
            goto: '/account/keys' },
        
        'div1':             { name: 'Divider' },

        'email':            { name: 'Email', icon: <EnvelopeIcon className={iconStyling} />,
            goto: '/account/email' },
        'authentication':   { name: 'Authentication', icon: <KeyIcon className={iconStyling} />,
            goto: '/account/authentication' },
        'notifications':    { name: 'Notification Settings', icon: <BellIcon className={iconStyling} />,
            goto: '/account/notifications' },

        'div2':              { name: 'Divider' },

        'automation':       { name: 'Automation', goto: '/account/automation' },
        'security':         { name: 'Security', icon: <LockClosedIcon className={iconStyling} />,
            goto: '/account/security' },

        'div3':             { name: 'Divider' },

        'settings':         { name: 'Settings', icon: <Cog6ToothIcon className={iconStyling} />,
            goto: '/account/settings' },
        'misc':             { name: 'Miscellaneous',
            goto: '/account/misc' }
    };

    return (
        <div className='flex flex-col min-w-80 h-full border-r-1 border-white px-4'>
        { Object.entries(entries).map(([key, value]) => {
            if (value.name==='Divider') return <div className='flex w-full divider my-2'/>

            return (
                <NavLink to={value.goto}>
                    <div className={'flex flex-row w-full h-7 rounded-md items-center px-4 ' +((destination && destination[0]===key)? 'bg-sky-400 ' : 'hovered')}
                        onClick={() => {
                            setProperty('selectedAccountTab', key);
                        }}
                    >
                        <div className='flex w-7 h-full items-center justify-center'>
                            { value.icon && value.icon }
                        </div>

                        <p className='text text-sm px-1'>{ value.name }</p>

                        <div className='flex-1' />

                        { (selectedEntry===key)? <div className='w-3 h-3 rounded-full bg-blue-400'/> : <></> } 
                    </div>
                </NavLink>
            )
        })}
        </div>
    )
});

export default AccountSideBar;