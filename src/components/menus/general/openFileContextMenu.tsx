import { memo } from "react";

import { Menu, MenuBasic } from "@/components/style";

// STATE
import { useMenusStore, useUIStore } from "@/state";
const { setProperty } = useUIStore.getState(); 

const OpenFileContextMenu = memo(function OpenFileContextMenu({ menu }:{ menu:any }) {
    const openFileContextMenu = useMenusStore(s => s.menus.get('openFileContext'));

    if (!openFileContextMenu || !openFileContextMenu.props) return <></>;

    const props = openFileContextMenu.props;

    const entries = {
        'close':        { name:'Close', 
            onClick:() => {
                if (!props || !props.hasOwnProperty("id") || !props.id) return;

                const _id:string = props.id
                const openFiles = useUIStore.getState().openFiles;

                const newOpenFiles = new Map(openFiles)
                newOpenFiles.delete(_id)

                setProperty('openFiles', newOpenFiles);
            } 
        },
        'close_others': { name:'Close others', 
            onClick:() => {
                if (!props || !props.hasOwnProperty("id") || !props.id) return;

                const _id:string = props.id;
                const openFiles = useUIStore.getState().openFiles;
                if (!openFiles) return;
                const file = openFiles?.get(_id)
                if (!file) return;

                const newOpenFiles = new Map()
                newOpenFiles.set(_id, file);
                setProperty('openFiles', newOpenFiles);
            } 
        },
        'close_to_right':   { name:'Close to the right', 
            onClick:() => {
                if (!props.id) return;
                //const newOpenFiles = new Map(props.id, {})
            } 
        },
        'close_all':    { name:'Close all',
            onClick:() => {
                setProperty('openFiles', new Map())
            }
        },

        'div1':         { name:'Divider' },
        'pin':          { name:'Pin',
            onClick:(props:any) => {
                if (!props || !props.hasOwnProperty("id") || !props.id) return;

                const _id:string = props.id;
                const openFiles = useUIStore.getState().openFiles;
                if (!openFiles) return;

                const newOpenFiles = new Map(openFiles);
                const file = { ...openFiles?.get(_id) };
                if (!file) return;
                file.pinned = !file.pinned;

                // to_do: fix whatever this is
                // @ts-ignore
                newOpenFiles.set(_id, file);
                setProperty('openFiles', newOpenFiles);
            }
        }
    };

    return (
        <Menu id={'openFileContext'} menu={menu}>
            <MenuBasic entries={entries} />
        </Menu>
    )
});

export default OpenFileContextMenu;