import { memo, useContext, useEffect, useReducer, useState } from "react";

import { itemTypes, getIconComponent } from "@/types/itemTypes";
import { permissionTypes } from "@/types";

// SCRIPTS
import { generateId } from "@/schema/generateId";
import { useNavigate } from "react-router";

// COMPONENTS
import { Menu, TagsBar } from "@/components/style";
import { XMarkIcon } from "@heroicons/react/24/outline";
import { ArrowDropDown } from "@mui/icons-material";
import { Chip } from "@mui/material";

// STATE
import { useMenusStore, useItemsStore, useUIStore } from "@/state";
import { AppContext } from "@/App";
const { closeAll, toggleMenu } = useMenusStore.getState();
const { setProperty } = useUIStore.getState();
const { addItem } = useItemsStore.getState();

import { entryStyling, entryHeight, selectorStyling, inputStyling, pStyling, labelWidth } from ".";

const CreateItemModal = memo(function CreateItemModal({ menu }:{ menu:any }) {
    const { loggedInUsername } = useContext(AppContext);
    const navigate = useNavigate();

    const isOpen = useMenusStore(s => {
        const menu = s.menus.get("createItem");
        if (!menu) return false

        return menu.open;
    })

    const [selectedTemplate, setSelectedTemplate] = useState<string|null>(null);

    const [typeInput, setTypeInput] = useState<string>('any');
    const [nameInput, setNameInput] = useState<string|null>(null);
    const [colorInput, setColorInput] = useState<string>("transparent");
    const [descriptionInput, setDescriptionInput] = useState<string|null>(null);
    const [permissionsInput, setPermissionsInput] = useState<number>(0);
    const [tagsInput, setTagsInput] = useState<Set<string>>(new Set());

    const errorsReducer = (state:any, action:any) => {
        const next = { ...state };

        for (const key in action) {
            if (key in next) {
                next[key] = action[key]
            }
        };

        return next;
    };

    const [errors, setErrors] = useReducer(errorsReducer, {
        nameError: null
    });

    const handleDeleteTag = (tag:string) => {
        const newTags = new Set(tagsInput);
        newTags.delete(tag);

        setTagsInput(newTags);
    };

    function submitItem() {
        // If we have any errors, then prevent submission
        if (
            Object.values(errors).some((error:any) => {
                return !error
            })
        ) return;

        const _id = generateId();

        const newItem = {
            _id,
            name: nameInput ?? "",
            type: typeInput,
            description: descriptionInput,
            color: colorInput ?? "transparent",
            tags: tagsInput,
            author: loggedInUsername ?? "guest"
        };

        addItem(_id, newItem);
        navigate("/item");
        setProperty("pageItemProps", { selectedItem: _id });
        _on_close();
    };

    function clearMenu() {
        setErrors({
            nameError: null
        });

        setTypeInput('any');
        setNameInput(null);
        setColorInput("transparent");
        setDescriptionInput(null);
        setTagsInput(new Set())
    };

    function _on_close() {
        clearMenu();
        closeAll();
    };

    useEffect(() => {
        if (!isOpen) clearMenu();
    }, [isOpen])

    return (
        <Menu id={'createItem'} menu={menu} isFloating={true}>
            <div className='flex flex-col w-150 h-200 space-y-2 py-5'>
                { /* HEADING */ }
                <div className='flex flex-row justify-center items-start px-5'>
                    <div className='flex flex-row items-center space-x-2'>
                        <h2 className='text-center'>Create new</h2>
                        <div className='flex flex-row panel2 h-6 ring-1 rounded-sm items-center px-2 space-x-1'>
                            { typeInput && getIconComponent(typeInput, 'icon flex w-4 h-4 items-center')}
                            <p className={pStyling}>{ Object.keys(itemTypes).includes(typeInput)? itemTypes[typeInput].name : "" }</p>
                        </div>
                        <h2>Item</h2>

                    </div>

                    <div className='flex-1' />
                    
                    <div className='panel2 flex w-5 h-5 ring-1 rounded-sm cursor-pointer p-[2px]'
                        onClick={() => { closeAll(); }}>
                        <XMarkIcon className='icon flex w-full h-full items-center justify-center' />
                    </div>
                </div>

                <div className={entryStyling +entryHeight}>
                    <p className={pStyling +labelWidth}>Template</p>
                    <div className={selectorStyling}>
                        <p className={pStyling +'w-full'}>{ selectedTemplate ?? "None" }</p>
                        <ArrowDropDown />
                    </div>

                    <p className='gray flex h-full text-xs items-center'>Create from a template or json file</p>
                </div>

                <div className='divider flex w-full h-[1px]' />

                { /* NAME */ }
                <div className={entryStyling +entryHeight}>
                    <p className={pStyling +labelWidth}>Name</p>
                    <input className={inputStyling +(errors.nameError? 'error' : '')}
                        spellCheck={false}
                        value={nameInput ?? ""} 
                        placeholder={'enter a name...'}
                        onChange={(e:any) => { 
                            setErrors({ nameError:null });
                            if (e.target.value.length < 1) setErrors({ nameError: 'Name input must not be empty.' })

                            setNameInput(e.target.value) 
                        }}
                    />
                </div>

                { /* TYPE */ }
                <div className={entryStyling +entryHeight}>
                    <p className={pStyling +labelWidth}>Type</p>
                    <div className={selectorStyling}
                        id='new_item_open_types_menu'
                        onClick={(e) => { 
                            toggleMenu('itemTypes', { 
                                el:e.currentTarget, 
                                onClick:(props:any) => { setTypeInput(props.id); }, 
                                keepOpen: true
                            });
                        }}
                    >
                        { typeInput && getIconComponent(typeInput, 'icon flex min-w-4 w-4 min-h-4 h-4 items-center')}
                        <p className={pStyling +'w-full'}>{ Object.keys(itemTypes).includes(typeInput)? itemTypes[typeInput].name : "" }</p>
                        <ArrowDropDown />
                    </div>
                </div>

                { /* DESCRIPTION */ }
                <div className={entryStyling +'h-16'}>
                    <p className={pStyling +labelWidth}>Description</p>
                    <input className={inputStyling}
                        placeholder="enter a description..."
                        value={descriptionInput ?? ""}
                        onChange={(e:any) => {
                            setDescriptionInput(e.target.value);
                        }}
                    />
                </div>

                { /* COLOR */ }
                <div className={entryStyling +entryHeight}>
                    <p className={pStyling +labelWidth}>Color</p>
                    <div className='panel2 flex w-4 h-4 ring-1 rounded-full cursor-pointer' 
                        style={{
                            backgroundColor: colorInput ?? "transparent"
                        }}
                        onClick={(e:any) => {
                            toggleMenu('colorPicker', { 
                                el:e.currentTarget, 
                                onClick:(props:any) => { 
                                    if (!props || !props.hasOwnProperty('color') || !props.color) return;

                                    setColorInput(props.color);
                                },
                                keepOpen: true
                            });
                        }}
                    />
                </div>

                <div className='divider flex w-full h-[1px]'/>

                { /* TAGS */ }
                <div className={entryStyling +entryHeight}>
                    <p className={pStyling +labelWidth}>Tags</p>
                    <TagsBar isEditor={true} _id={null} type={"item"} tags={tagsInput} setTags={(tags:Set<string>) => { setTagsInput(tags) }} />
                </div>

                { /* PERMISSIONS */ }
                <div className={entryStyling +entryHeight}>
                    <p className={pStyling +labelWidth}>Permissions</p>
                    <div className={selectorStyling}
                        id='new_inventory_open_permissions_menu'
                        onClick={(e:any) => { 
                            toggleMenu('permissions', { 
                                el:e.currentTarget, 
                                onClick:(props:any) => { setPermissionsInput(props.id); },
                                keepOpen:true
                            }); 
                        }}
                    >
                        <p className={pStyling +'w-full'}>{ permissionTypes[permissionsInput].name ?? "" }</p>
                        <ArrowDropDown />
                    </div>
                </div>

                <div className='flex-1' />

                { /* SUBMIT BUTTON */ }
                <div className='flex flex-row w-full items-center justify-center'>
                    <button className='flex w-32 h-8 bg-white items-center justify-center px-2 text-black'
                        disabled={Object.values(errors).some((error) => { return error !== null })}
                        onClick={() => { submitItem() }}
                    >
                        Submit
                    </button>
                </div>
            </div>
        </Menu>
    )
});

export default CreateItemModal;