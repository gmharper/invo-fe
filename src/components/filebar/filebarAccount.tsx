import { memo } from "react";

import { useNavigate } from "react-router";

// COMPONENTS
import { FilebarSearch, FilebarEntry } from "./index";
import { BellIcon, EnvelopeIcon, LockClosedIcon, PaintBrushIcon, UserCircleIcon } from "@heroicons/react/24/outline";
import { Keyboard } from "@mui/icons-material";

const iconStyling = 'icon flex max-w-4 w-4 h-full items-center justify-center select-none'

const FilebarAccount = memo(function FilebarAccount({ destination }:{ destination?:string }) {
    const entries:Record<string, any> = {
        'profile':              { id:'profile', name:'Profile', icon:<UserCircleIcon className={iconStyling} /> },
        'appearance':           { id:'appearance', name:'Appearance', icon:<PaintBrushIcon className={iconStyling} /> },
        'theme':                { id:'theme', name:'Theme' },
        'key_bindings':         { id:'key_bindings', name:'Key bindings', icon:<Keyboard className={iconStyling} />},

        'div1':                 { name:'Divider' },
        'email':                { id:'email', name:'Email', icon:<EnvelopeIcon className={iconStyling} /> },
        'authentication':       { id:'authentication', name:'Authentication' },
        'notifications':        { id:'notifications', name:'Notifications', icon:<BellIcon className={iconStyling} /> },

        'div2':                 { name:'Divider' },
        'automation':           { id:'automation', name:'Automation' },
        'github':               { id:'github', name:'Github' },
        'security':             { id:'security', name:'Security', icon:<LockClosedIcon className={iconStyling} /> },

        'div3':                 { name:'Divider' },
        'settings':             { id:'settings', name:'Settings' },
        'misc_settings':        { id:'misc_settings', name:'Misc settings'}
    };

    const navigate = useNavigate();
    console.log(destination)

    return (
        <div className='bar flex flex-col w-full h-full border-r-1 border-zinc-900'>
            <FilebarSearch placeholder={"Search account..."} value={""} onChange={(value) => {}}/>

            <div className='divider flex w-full h-[1px]' />

            <div className='flex flex-col py-1 space-y-1'>
            {
                Object.entries(entries).map(([key, entry]:[key:string, entry:any]) => {
                    if (entry.name==='Divider') return <div className='flex w-full items-center'><div className='divider flex w-full h-[1px]' /></div>;

                    return (
                        <div className='flex w-full h-6 px-1'>
                            <div className={'flex w-full h-full rounded-sm hovered px-1 cursor-pointer ' +((destination && destination===key) && 'selected')}
                                onClick={() => { navigate(`/account/${key}`); }}
                            >
                                <div className='flex min-w-7 w-7 h-full items-center justify-center'>
                                    { entry.icon && entry.icon }
                                </div>

                                <p className='text flex w-full h-full items-center text-sm truncate select-none'>{ entry.name }</p>
                            </div>
                        </div>
                    )
                })
            }
            </div>
        </div>
    )
});

export default FilebarAccount;