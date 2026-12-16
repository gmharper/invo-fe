import { memo } from "react";
import Menu from "../style/menu/Menu";

const ProfileCardOptionsMenu = memo(function ProfileCardOptionsMenu({ menu }:{ menu:any }) {
    return (
        <Menu id={'profileCardOptions'} menu={menu}>
            <div className='flex flex-col w-40 h-60'>

            </div>
        </Menu>
    )
});

export default ProfileCardOptionsMenu;