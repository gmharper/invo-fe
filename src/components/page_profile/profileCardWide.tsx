import { memo, useEffect, useState } from "react";

import { getIconComponent } from "@/types/directoryTypes";

// COMPONENTS
import { CircularProgress } from "@mui/material";
import { Bars3Icon, PaperClipIcon, PencilSquareIcon } from "@heroicons/react/24/outline";
import { NavLink, useNavigate, type To } from "react-router";
import { Tooltip } from "react-tooltip";

// STATE
import { useMenusStore, useUsersStore } from "@/state";
import { GitHub, LinkedIn } from "@mui/icons-material";
const { setUser } = useUsersStore.getState();
const { toggleMenu } = useMenusStore.getState();

const linkStyling = 'panel2 flex w-8 h-8 ring-1 rounded-full items-center justify-center overflow-hidden cursor-pointer';
const linkIconStyling = 'flex w-full h-full p-[1px]';

const ProfileCardWide = memo(function ProfileCardWide({ userId, isLoggedInUser, editMode=false, }:{ 
    userId:string|null, 
    isLoggedInUser:boolean 
    editMode?:boolean
}) {
    if (!userId) return <></>

    const navigate = useNavigate();
    
    const user:any|undefined = useUsersStore(s => s.users.get(userId));

    const hydrated:boolean = useUsersStore(s => s.hydrated);

    const iconString = (user && user.country)? `fi fi-${user.country.toLowerCase()}` : ''

    useEffect(() => {
        if (hydrated) {

        };
    }, [hydrated]);

    const LinkIcon = ({ nav, icon, tooltip=null }:{ nav:any, icon:React.JSX.Element|undefined, tooltip?:string|null }) => {
        if (!nav || !icon) return <></>;

        return (
            <div className={linkStyling}
                onClick={() => navigate(nav) }
                data-tooltip-id="profile_card_tooltip" data-tooltip-content={tooltip}
            >
                { icon }
            </div>
        )
    }

    return (
        <div className='corner-frame flex min-w-200 w-200 min-h-50 h-50 p-3'
            style={{
                "--border": (user && user.color2) ?? '#434343',
            }}
            onClick={() => {
                if (editMode) return;
            }}
        >
            {
                !hydrated?
                <div className='flex w-full h-full items-center justify-center'>
                    <CircularProgress />
                </div>
                :
                !user?
                <div className='flex w-full h-full items-center justify-center'>
                    <p className='text select-none'>This user couldn't be loaded</p>
                </div>
                :
                <div className='flex flex-row w-full h-full space-x-2'>
                    { /* ICON */ }
                    <div className='flex min-w-42 w-42 h-42 ring-2 rounded-full overflow-hidden'
                        style={{
                            "--tw-ring-color": (user && user.color2) ?? '#434343'
                        }}
                    >
                        <img src={user.icon ?? ''}/>
                    </div>

                    { /* COUNTRY FLAG */ }
                    <div className={'absolute top-2 left-2 w-7 h-7 items-center ' +(editMode && 'cursor-pointer')}
                        style={{
                            borderWidth: '0px'
                        }}
                        onClick={(e:any) => {
                            if (editMode) toggleMenu('countries', { el:e.currentTarget, id:userId });
                        }}
                        data-tooltip-id={'profile_card_tooltip'} data-tooltip-content={user.country ?? ''}
                    >
                        <span className={iconString} />
                    </div>


                    <div className='flex flex-col w-4/6 h-full space-y-1'>
                        <div className='flex flex-row w-full h-8 space-x-2'>

                            { /* NAME */ }
                            <input className='input flex text-sm px-2 w-4/6 h-8 ring-1 rounded-md'
                                readOnly={!editMode}
                                value={user?.name ?? ''}
                                onChange={(e:any) => {
                                    setUser(userId, { name: e.target.value });
                                }}
                            />

                            { /* USERNAME */ }
                            <p className='text flex h-full w-2/6 text-xs items-center truncate select-none'>{ "@" +user.username }</p>
                        </div>

                        { /* BIO */ }
                        <textarea className='textarea flex w-full h-full max-h-full text-xs ring-1 p-2 rounded-md overflow-hidden'
                            readOnly={!editMode}
                            value={user?.description ?? ''}
                            placeholder={editMode? "enter a brief description of yourself..." : ''}
                            onChange={(e:any) => {
                                setUser(userId, { description: e.target.value });
                            }}
                        />

                        <div className='flex flex-row w-full h-8 space-x-1'>
                        {
                            user && user.links.map((link:any) => {
                                if (!link.type) return;
                                if (['github', 'linkedIn', 'personal_website', 'url'].includes(link.type) && !link.id) return;

                                switch (link.type) {
                                    case 'inventories':
                                        return <LinkIcon nav={`/${userId}/inventories`} icon={getIconComponent('inventories', linkIconStyling)} tooltip={`${userId}/inventories`}/>
                                    case 'items':
                                        return <LinkIcon nav={`/${userId}/items`} icon={getIconComponent('items', linkIconStyling)} tooltip={`${userId}/items`}/>
                                    case 'machines':
                                        return <LinkIcon nav={`/${userId}/machines`} icon={getIconComponent('machines', linkIconStyling)} tooltip={`${userId}/machines`}/>
                                    case 'workflows':
                                        return <LinkIcon nav={`/${userId}/workflows`} icon={getIconComponent('workflows', linkIconStyling)} tooltip={`${userId}/workflows`}/>
                                    case 'nodegroups':
                                        return <LinkIcon nav={`/${userId}/nodegroups`} icon={getIconComponent('nodegroups', linkIconStyling)} tooltip={`${userId}/nodegroups`}/>
                                    case 'github':
                                        return <div className={linkStyling} onClick={() => { window.open(`https://github.com/${link.id}`) }}><GitHub className={linkIconStyling} /></div>
                                    case 'linkedIn':
                                        return <div className={linkStyling} onClick={() => { window.open(`/https://www.linkedin.com/in/${link.id}`) }}><LinkedIn className={linkIconStyling} /></div>
                                    case 'personal_website':
                                        return <div className={linkStyling}>{ }</div>
                                    case 'url':
                                        return <div className={linkStyling} onClick={() => { window.open(link.id) }}><PaperClipIcon className={linkIconStyling}/></div>
                                }
                            })
                        }
                        </div>
                    </div>

                    <div className='flex flex-col w-2/6 h-full space-y-1'>
                        <div className='flex flex-row w-full h-6 space-x-1'>
                            <div className='flex-1'/>

                            { /* EDIT PROFILE */ }
                        { (isLoggedInUser && !editMode)?
                            <div className='panel flex w-32 ring-1 rounded-md cursor-pointer'
                                onClick={() => {
                                    navigate("/account/profile");
                                }}
                            >
                                <p className='text flex w-full h-full text-xs items-center justify-center select-none'>Edit profile</p>
                                <div className='flex-1' />
                                <PencilSquareIcon className='flex h-full items-center p-1 select-none'/>
                            </div>
                            :
                            (!isLoggedInUser && !editMode) &&
                            <div className='panel flex w-32 ring-1 rounded-md cursor-pointer bg-sky-500'>
                                <p>Follow</p>
                            </div>
                        }

                            { /* PROFILE OPTIONS */ }
                            <div className='panel2 flex w-6 h-full ring-1 rounded-sm p-1 items-center cursor-pointer'
                                onClick={(e:any) => {
                                    toggleMenu('profileCardOptions', { el:e.currentTarget });
                                }}
                            >
                                <Bars3Icon />
                            </div>
                        </div>
                        
                        { /* PROFILE STATS */ }
                        <div className='panel2 flex flex-col w-full h-full ring-1 rounded-md p-1'>
                            <div className='flex flex-row w-full h-7 items-center'>
                                <p className='text flex w-full h-full text-xs items-center'>Followers</p>
                            </div>

                            <div className='flex flex-row w-full h-7 items-center'>
                                <p className='text flex w-full h-full text-xs items-center'>Times Linked</p>
                            </div>
                        </div>
                        
                        <div className='flex-1' />
                    </div>

                    { /* BANNER */ }
                    {/* <img className='transform absolute object-cover'
                        style={{
                            transformOrigin: 'center',
                            width: '90%',
                            height: '90%',
                            zIndex: -1
                        }}
                        src={'https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExaTMyaWVsbjYyc3RvdXZzY3Y3eDJjMm11MHR0c2FvbG12dmxtbGpkNyZlcD12MV9naWZzX3NlYXJjaCZjdD1n/ceHKRKMR6Ojao/giphy.gif'}
                    /> */}
                </div>
            }

            <Tooltip id={'profile_card_tooltip'} place='bottom' />
        </div>
    )
});

export default ProfileCardWide;