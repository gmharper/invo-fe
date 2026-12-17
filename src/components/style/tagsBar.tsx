import { memo } from "react";
import { useNavigate } from "react-router";

import { ArrowDropDown } from "@mui/icons-material";

// STATE
import { useUIStore, useMenusStore, useInventoriesStore, useItemsStore, useMachinesStore, useWorkflowsStore } from "@/state";
const { toggleMenu } = useMenusStore.getState();
const { setProperty } = useUIStore.getState();

const { setInventory } = useInventoriesStore.getState();
const { setItem } = useItemsStore.getState();
const { setMachine } = useMachinesStore.getState();
const { setWorkflow } = useWorkflowsStore.getState();

// type: inventory|item|machine|workflow
const TagsBar = memo(function TagsBar({ isEditor, type, _id, tags, setTags }:{ 
    isEditor:boolean, 
    type?:string, 
    _id:string|null, 
    tags:Set<string>, 
    setTags:(tags:Set<string>) => void
}) {
    const navigate = useNavigate();

    function onTagPressed(tag:string) {
        if (isEditor) return;

        setProperty("pageBrowseProps", { tags:new Set(tag) });
        navigate("/browse");
    };

    function onTagAdded(props:any) {
        if (!props || !props.hasOwnProperty("id")) return

        const tag = props.id;

        if (isEditor) {
            const newTags = new Set(tags);
            newTags.add(tag);
            setTags(newTags);
        } else {
            if (!type || !_id) return

            const newTags = new Set(tags);
            newTags.add(tag)

            switch (type) {
                case "inventory":
                    setInventory(_id, { tags:newTags });
                    break;
                case "item":
                    setItem(_id, { tags:newTags });
                    break;
                case "machine":
                    setMachine(_id, { tags:newTags });
                    break;
                case "workflow":
                    setWorkflow(_id, { tags:newTags });
                    break;
            }
        };
    };

    function onTagRemoved(tag:string) {
        if (isEditor) {
            const newTags = new Set(tags);
            newTags.delete(tag);
            setTags(newTags);
        } else {
            if (!type || !_id) return

            const newTags = new Set(tags);
            newTags.delete(tag);
    
            switch (type) {
                case "inventory":
                    setInventory(_id, { tags:newTags });
                    break;
                case "item":
                    setItem(_id, { tags:newTags });
                    break;
                case "machine":
                    setMachine(_id, { tags:newTags });
                    break;
                case "workflow":
                    setWorkflow(_id, { tags:newTags });
                    break;
            };
        };
    };

    const Tag = ({ tag }:{ tag:string }) => {
        return (
            <div className='panel2 flex flex-row h-full items-center ring-1 rounded-full cursor-pointer px-2 space-x-2'
                onClick={() => {
                    onTagPressed(tag);
                }}
            >
                <p className='flex h-full text text-xs items-center'>{ tag }</p>

                <button className='flex w-3 h-3 rounded-full ring-1 items-center justify-center'
                    onClick={(e:any) => {
                        e.preventDefault();
                        e.stopPropagation();
                        onTagRemoved(tag);
                    }}
                >
                    <p className='text text-xs select-none'>x</p>
                </button>
            </div>
        )
    };

    return (
        <div className='flex flex-row min-h-6 h-6 space-x-1'>
            <div className='flex flex-row w-24 h-full ring-1 rounded-sm px-2 cursor-pointer'
                onClick={(e:any) => { toggleMenu("tags", { el:e.currentTarget, onClick:onTagAdded }) }}
            >
                <p className='flex h-full text text-xs items-center select-none'>Add Tag</p>
                <div className='flex-1' />
                <ArrowDropDown className='icon' />
            </div>
        { 
            [...tags].map((tag) => {
                return <Tag tag={tag}/>
            })
        }
        </div>
    )
});

export default TagsBar;