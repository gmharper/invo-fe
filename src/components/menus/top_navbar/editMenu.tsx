import { memo } from "react";

import { Menu, MenuBasic } from "@/components/style";

const EditMenu = memo(function EditMenu({ menu }:{ menu:any }) {
    const entries:Record<string, any> = {
        'cut':          { name:'Cut' },
        'copy':         { name:'Copy' },
        'paste':        { name:'Paste' },

        'div1':         { name:'Divider' },
        'find':         { name:'Find', onClick:(_props:any) => {} },
        'replace':      { name:'Replace', onClick:(_props:any) => {} },

        'div2':         { name:'Divider' },
        'find_all':     { name:'Find all', onClick:(_props:any) => {} },
        'replace_all':  { name:'Replace all', onClick:(_props:any) => {} }
    };

    return (
        <Menu id={'topNavbarEdit'} menu={menu}>
            <MenuBasic entries={entries} />
        </Menu>
    )
});

export default EditMenu;