import { memo } from "react";

import { Menu, MenuEntry } from "@/components/style";
import { useMenusStore, useUIStore, useUserStore } from "@/state";
const { setProperty } = useUIStore.getState();

const SavedUrlsMenu = memo(function SavedUrlsMenu({ menu }:{ menu:any }) {
    const savedUrlsMenu = useMenusStore(s => s.menus.get('savedUrls'));

    const savedUrls:Map<string, any>|undefined = useUserStore(s => s.savedUrls);

    return (
        <Menu id={'savedUrls'} menu={menu} >
            <div className='flex flex-col w-64 max-h-120 overflow-y-scroll'>
            {
                savedUrls && [...savedUrls].map(([_id, url]:[_id:string, url:any]) =>
                    <MenuEntry 
                        text={url.name} 
                        props={{ id:url }}
                        onClick={() => {
                            const props = { ...useUIStore.getState().pageToolsProps };
                            const newProps = { ...props, 'api_assistant': { ...props?.api_assistant, selected:_id }};
                            setProperty('pageToolsProps', newProps);
                        }}
                    />
                )
            }
            </div>
        </Menu>
    )
});

export default SavedUrlsMenu;