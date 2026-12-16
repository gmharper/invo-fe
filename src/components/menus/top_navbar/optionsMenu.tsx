import { useContext } from "react";

import { logout } from "@/scripts/auth/logout";

// COMPONENTS
import { useNavigate } from "react-router";
import { Menu, MenuEntry } from "@/components/style";
import { ArrowRightStartOnRectangleIcon, PaintBrushIcon, Cog6ToothIcon, LockClosedIcon, UserIcon } from "@heroicons/react/24/outline";

import { colStyling, entryStyling, pStyling } from "@/components/style/menuStyling";
import { AppContext } from "@/App";

// STATE
import { useMenusStore, useUIStore } from "@/state";
const { closeMenu, closeAll } = useMenusStore.getState();

const iconStyling = 'icon flex h-full p-[6px] min-w-7';

function OptionsMenu({ menu }:{ menu:any }):React.JSX.Element {
    const { isLoggedIn, loggedInUsername, setIsLoggedIn, setLoggedInUsername } = useContext(AppContext);

    const navigate = useNavigate();

    const entries:Record<string,any> = {
        'profile':      { name: 'Profile', icon:<UserIcon className={iconStyling} />,
            onClick:(props:any) => { navigate(`${loggedInUsername}` )}
        },

        'div1':         { name: 'Divider' },

        'account':      { name: 'Account', 
            onClick:(props:any) => { navigate(`account/profile`)} },
        'appearance':  { name: 'Appearance', icon:<PaintBrushIcon className={iconStyling} />, 
            onClick:(props:any) => { navigate(`account/appearance`) }
        },
        'settings':     { name: 'Settings', icon:<Cog6ToothIcon className={iconStyling}/>, 
            onClick:(props:any) => { navigate('account/settings')} 
        },

        'div2':         { name: 'Divider' },

        'div3':         { name: 'Divider'},

        'automation':   { name: 'Automation', goto:'/account/automation',
            onClick:(props:any) => { navigate('account/automation') }
        },
        'security':     { name: 'Security', goto:'/account/security', icon:<LockClosedIcon className={iconStyling}/>,
            onClick:(props:any) => { navigate('account/security') }
        },

        'div4':         { name: 'Divider' },

        'signin':      { name: isLoggedIn? 'Sign Out' : 'Sign in', icon: <ArrowRightStartOnRectangleIcon className={iconStyling} />,
            onClick: (props:any) => {
                if (isLoggedIn) { 
                    logout(setIsLoggedIn, setLoggedInUsername)
                    navigate("/");
                } else {
                    navigate("/login")
                }
            } }
    };

    return (
        <Menu id={'options'} menu={menu}>
            <div className={colStyling +'w-60'}>
            { Object.entries(entries).map(([key, value]:[key:string, value:any]) => {
                if (value.name==='Divider') return <div className='divider my-[1px]' />;

                return (
                    <MenuEntry id={"options"}
                        onClick={value.onClick} 
                        icon={value.icon} 
                        text={ value.name } 
                        styling={'h-7'} 
                        textStyling='text-sm'
                    />
                )
            })}
            </div>
        </Menu>
    )
};

export default OptionsMenu;