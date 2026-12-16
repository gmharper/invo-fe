import { memo, useContext } from "react";
import { AppContext } from "@/App";

import countries from "@/assets/data/countries";
import { getIconComponent } from "@/types/directoryTypes";

// COMPONENTS
import { AccountProfileMenus, AccountProfileSocials } from ".";
import { ArrowDropDown, GitHub, LinkedIn } from "@mui/icons-material";
import { MinusCircleIcon } from "@heroicons/react/24/outline";

// STATE
import { useMenusStore, useUsersStore } from "@/state";
import type { StoredUser } from "@/schema/user/userSchema";
const { toggleMenu } = useMenusStore.getState();
const { setUser } = useUsersStore.getState();

const headingStyling = 'flex w-full justify-start px-2 select-none ';
const inputStyling = 'input flex w-full h-full ring-1 rounded-md text-sm px-2 ';

const PageAccountProfile = memo(function PageAccountProfile() {
    const { loggedInUsername } = useContext(AppContext);

    const links:Record<string, any> = {
        'inventories':          { name: 'Inventories', icon: getIconComponent('inventories') },
        'items':                { name: 'Items', icon: getIconComponent('items') },
        'machines':             { name: 'Machines', icon: getIconComponent('machines') },
        'workflows':            { name: 'Workflows', icon: getIconComponent('workflows') },
        'nodegroups':           { name: 'Nodegroups', icon: getIconComponent('nodegroups') },
        'github':               { name: 'Github', icon: <GitHub /> },
        'linkedIn':             { name: 'LinkedIn', icon: <LinkedIn /> },
        'personal_website':     { name: 'Personal Website', icon: <></> },
        'url':                  { name: 'External url', icon: <></> }
    };

    const user:StoredUser|null|undefined = useUsersStore(s => { 
        if (!loggedInUsername || !s.users.has(loggedInUsername)) return null;

        const user = s.users.get(loggedInUsername);
        if (!user) return null;

        return user;
    });

    if (!loggedInUsername) return <></>;

    return (
        <div className='flex flex-col w-full h-full justify-start space-y-2'>
            <h3 className={headingStyling}>Profile Colors</h3>
            <input type='color' 
                value={user?.color ?? ''}
                onChange={(e:any) => {
                    setUser(loggedInUsername, { color:e.target.value });
                }}
            />

            <div className='divider h-[1px] my-2'/>

            <h3 className={headingStyling}>Username</h3>
            <input className={inputStyling}
                value={user?.username ?? ''}
                onChange={() => {}}
            />

            <div className='divider h-[1px] my-2'/>

            <h3 className={headingStyling}>Email</h3>
            <input className={inputStyling} 
                type={'email'}
                value={user?.email ?? ''}
                onChange={() => {

                }}
            />

            <div className='divider h-[1px] my-2' />

            { /* COUNTRY */ }
            <h3 className={headingStyling}>Country</h3>
            <div className='panel2 flex w-50 h-8 ring-1 rounded-md items-center cursor-pointer'
                onClick={(e:any) => { toggleMenu('countries', { el:e.currentTarget, id:loggedInUsername }); }}
            >
                <p className='text flex w-full h-full text-xs items-center justify-center select-none'>{ (user && user.country && countries[user?.country]) ?? 'None selected' }</p>
                <div className='flex-1'/>
                <ArrowDropDown className='icon flex h-full select-none'/>
            </div>

            <div className='divider h-[1px] my-2' />

            <h3 className={headingStyling}>My Links</h3>
            {
                user && user.links && user.links.map((link:any, idx:number) =>
                    <div className='flex flex-row w-full h-6 space-x-2'>
                        <p className='text flex h-full text-xs items-center select-none'>{ idx +1 }</p>
                        <div className='panel2 flex min-w-40 w-40 h-full items-center ring-1 rounded-md px-2 cursor-pointer'
                            onClick={() => {

                            }}
                        >
                            <p className='text flex w-full h-full text-sm items-center justify-left select-none'>{ (link.type && links[link.type].name) ?? '' }</p>
                            <ArrowDropDown />

                        </div>
                        {
                            ['github', 'linkedIn', 'personal_website', 'url'].includes(link.type) && 
                                <input className={inputStyling} 
                                    value={link.id ?? ''}
                                    onChange={() => {

                                    }}
                                />
                        }

                        <div className='flex-1' />

                        <MinusCircleIcon className='flex min-w-5 w-5 h-full items-center cursor-pointer'
                            onClick={() => {
                                if (!user || !user.links) return;

                                const newLinks = user.links;
                                newLinks.splice(idx, 1);

                                setUser(loggedInUsername, { links: newLinks });
                            }}
                        />
                    </div>
                )
            }

            <div className='divider h-[1px] my-2' />

            <AccountProfileMenus />
        </div>
    )
});

export default PageAccountProfile;