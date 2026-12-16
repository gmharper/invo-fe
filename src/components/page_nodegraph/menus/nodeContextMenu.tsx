import { memo, useContext } from "react";

import { CanvasContext } from "../nodegraphMain";

// COMPONENTS
import { Menu, MenuBasic } from "@/components/style";
import { ContentCopy, ContentPaste } from "@mui/icons-material";

// STATE
import { useNodesStore, useMenusStore, useCanvasStore, type StoredNode, useDomStore } from "@/state";
import { XMarkIcon } from "@heroicons/react/24/outline";
const { openMenu, closeMenu } = useMenusStore.getState();
const { setProperty } = useCanvasStore.getState();
const { deleteNode } = useNodesStore.getState();

const NodeContextMenu = memo(function NodeContextMenu({ menu }:{
    menu:any, 
}):React.JSX.Element {
    const { focusNode } = useContext(CanvasContext);
    
    const selectedNodeId:string|null|undefined = useCanvasStore(s => s.selectedNode);
    const clipboard:string|null = useCanvasStore(s => s.nodeClipboard);

    const selectedNode:StoredNode|null|undefined = useNodesStore(s => {
        if (!selectedNodeId || !s.nodes || !s.nodes.has(selectedNodeId)) return null;

        const selectedNode = s.nodes.get(selectedNodeId);

        if (!selectedNode) return null;

        return selectedNode;
    });

    const selectedNodeEl:Element|null|undefined = useDomStore(s => { 
        if (!selectedNodeId || !s.nodes || !s.nodes.has(selectedNodeId)) return null;

        const selectedNodeEl = s.nodes.get(selectedNodeId);

        if (!selectedNodeEl) return null;

        return selectedNodeEl;
    });

    function openRename() {

    };
    
    function renameNode(inputString:string) {

    };

    function onFocus(props:any, e:any) {
        if (!selectedNodeId) return;
        focusNode(selectedNodeId);
    };

    function onDeleteNode(props:any, e:any) {
        if (!selectedNodeId) return;

        deleteNode(selectedNodeId);
        setProperty('selectedNode', null);
    };

    function createGroup(e:any) {
        if (!selectedNodeId) return;

        // Set node isGroup to true
        // remove node from workflow
        // create new workflow
        // add node to new workflow
        // select new workflow
    };

    const entries:any = {
        'copy':             { name: 'Copy', hint:'Ctrl+C', icon: <ContentCopy className='flex h-full py-[5px]'/>, onClick: ()=>{} },
        'paste':            { name: 'Paste', hint:'Ctrl+V', icon: <ContentPaste className='flex h-full py-[5px]'/>, onClick: ()=>{} },
        'duplicate':        { name: 'Duplicate', hint: 'Shift-D', function:()=>{} },
        'div1':             { name: 'Divider'},
        'rename':           { name: 'Rename', onClick:() => openMenu('rename', { open:true, el:null, onClick:renameNode }) },
        'change_type':      { name: 'Change Type', onClick:(props:any, e:any)=>{ 
            if (!selectedNodeId) return;

            openMenu('addNode', { open:true, el:e.currentTarget, type:'set', id:selectedNodeId })
        } },
        'create_group':     { name: 'Create Group', hint: 'Shift-G', onClick: createGroup },
        'focus':            { name: 'Focus', hint: 'F', onClick: onFocus },
        'remove_links':     { name: 'Remove Links', onClick:()=>{} },
        'div2':             { name: 'Divider' },
        'delete':           { name: 'Delete', hint: 'X', onClick: onDeleteNode, icon: <XMarkIcon className='flex h-full py-[5px]'/> },
        'documentation':    { name: 'Documentation', onClick:()=>{} },
    };

    if (!selectedNode) return <></>;

    return (
        <Menu id={'nodeContext'} menu={menu}>
            <MenuBasic width={'w-50 '}
                entries={entries}
            />
        </Menu>
    )
});

export default NodeContextMenu