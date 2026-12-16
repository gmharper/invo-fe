import { memo, useContext } from "react";

import { useNavigate } from "react-router";
import { AppContext } from "@/App";

// COMPONENTS
import { Menu, MenuBasic } from "@/components/style";
import { logout } from "@/scripts/auth/logout";

const SignInMenu = memo(function SignInMenu({ menu }:{ menu:any }) {
    const { isLoggedIn, setIsLoggedIn, setLoggedInUsername } = useContext(AppContext)
    const navigate = useNavigate();

    const entries:Record<string, any> = {
        'sign_in':              { name:isLoggedIn? 'Sign out' : 'Sign in', onClick:() => { 
            if (isLoggedIn) {
                logout(setIsLoggedIn, setLoggedInUsername);
                navigate('/home');
            } 
            navigate('/login')} 
        },
        'register':             { name:'Create account', onClick:() => { navigate('/register') } },

        'div1':                 { name:'Divider' },
        'continue_as_guest':    { name:'Continue as guest', onClick:() => { navigate('/dashboard')} }
    };

    return (
        <Menu id='signIn' menu={menu}>
            <MenuBasic entries={entries} />
        </Menu>
    )
});

export default SignInMenu;