import { memo, useContext, useEffect, useReducer, useState } from "react";
import { AppContext } from "@/App";

// SCRIPTS
import { generateId } from "@/schema/generateId";
import { useNavigate } from "react-router";

// COMPONENTS
import { Menu, TagsBar } from "@/components/style";
import MiniInventory from "../../misc/miniInventory";
import { ArrowDropDown } from "@mui/icons-material";

// STATE
import { useMenusStore, useInventoriesStore, useUIStore } from "@/state";
const { setProperty } = useUIStore.getState();
const { closeAll, toggleMenu } = useMenusStore.getState();
const { addInventory } = useInventoriesStore.getState();

import { permissionTypes } from "@/types";
import { inventoryTypes, getIconComponent } from "@/types/inventoryTypes";
import { XMarkIcon } from "@heroicons/react/24/outline";

const inputs:any = {
    'type':         { name: 'Type', default: 'any' },
    'name':         { name: 'Name', default: '' },
    'size':         { name: 'Size', default: 32, maxValue: 120 },
    'columns':      { name: 'Columns', default: 6, maxValue: 16 },
    'tags':         { name: 'Tags', default: [] },
    'permissions':  { name: 'Permissions', default: 0 }
};

import { entryStyling, entryHeight, selectorStyling, inputStyling, pStyling, labelWidth } from ".";

const CreateInventoryModal = memo(function CreateInventoryModal({ menu }:{ menu:any }) {
    const { loggedInUsername } = useContext(AppContext);
    const navigate = useNavigate();

    const isOpen = useMenusStore(s => {
        const menu = s.menus.get("createInventory");
        if (!menu) return false;

        return menu.open;
    });

    const [selectedTemplate, _setSelectedTemplate] = useState<string|null>(null);

    const [typeInput, setTypeInput] = useState<string>('any');
    const [nameInput, setNameInput] = useState<string|null>(null);
    const [colorInput, setColorInput] = useState<string>("transparent");
    const [descriptionInput, setDescriptionInput] = useState<string|null>(null);
    const [sizeInput, setSizeInput] = useState<number>(32);
    const [columnsInput, setColumnsInput] = useState<number>(6);
    const [tagsInput, setTagsInput] = useState<Set<string>>(new Set([]));
    const [permissionsInput, setPermissionsInput] = useState<number>(0);

    const [slots, setSlots] = useState(new Array(32).fill(null));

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
        nameError: null,
        sizeError: null,
        columnsError: null
    });

    function handleSizeChange(e:any) {
        setErrors({ sizeError:null });
        
        if (Number(e.target.value) < 1)  {
            setErrors({ sizeError: "Inventory size must not be zero." });
            setSlots(new Array(1).fill({}))
        }
        if (Number(e.target.value) > inputs['size'].maxValue) {
            setErrors({ sizeError: `Inventory size must not exceed the maximum value (${inputs['size'].maxValue})`})
            setSlots(new Array(inputs['size'].maxValue).fill({}))
        } else {
            setSlots(new Array(Number(e.target.value)).fill({}))
        }

        setSizeInput(e.target.value);
    };

    function handleColumnsChange(e:any) {
        setErrors({ columnsError: null });

        if (Number(e.target.value) < 2) {
            setErrors({ columnsError: "Number of columns must not be less than 2."});
        }
        if (Number(e.target.value) > inputs['columns'].maxValue) { 
            setErrors({ columnsError: `Number of columns must not exceed the maximum value (${inputs['columns'].maxValue})`})
        }
        
        setColumnsInput(Number(e.target.value));
    };
    
    function submitInventory() {
        // If we have any errors then prevent submission
        if (
            Object.values(errors).some((error:any) => {
                return !error
            })
        ) return;

        const slots = Array.from({ length:sizeInput }, () => ({ item:null }));

        const _id:string = generateId()
        const newInventory = {
            _id,
            name: nameInput ?? "",
            type: typeInput,
            color: colorInput ?? "transparent",
            description: descriptionInput,
            permissions: permissionsInput,
            columns: columnsInput,
            slots: slots,
            tags: tagsInput,
            author: loggedInUsername ?? "guest"
        };

        addInventory(_id, newInventory);
        navigate("/inventory");
        setProperty("pageInventoryProps", { selectedInventory: _id });
        _on_close();
    };

    function clearMenu() {
        setErrors({
            nameError: null,
            sizeError: null,
            columnsError: null
        });

        setTypeInput('any');
        setNameInput(inputs['name'].default);
        setDescriptionInput(null);
        setSizeInput(32);
        setColumnsInput(6);
        setTagsInput(new Set());
        setPermissionsInput(0);
    };

    function _on_close() {
        clearMenu();

        closeAll();
    };

    useEffect(() => {
        if (!isOpen) clearMenu();
    }, [isOpen])

    return (
        <Menu id={'createInventory'} menu={menu} isFloating={true}>
            <div className='flex w-150 h-200'>
                <form className='flex flex-col w-full h-full space-y-2 py-5'
                    onSubmit={(e:any) => { 
                        e.preventDefault();

                        submitInventory();
                        closeAll();
                    }}>
                    { /* HEADING */ }
                    <div className='flex flex-row justify-center items-start px-5'>
                        <div className='flex flex-row items-center space-x-2'>
                            <h2 className='text-center'>Create new</h2>
                            <div className='flex flex-row panel2 h-6 ring-1 rounded-sm items-center px-2 space-x-1'>
                                { typeInput && getIconComponent(typeInput, 'icon flex w-4 h-4 items-center')}
                                <p className={pStyling}>{ Object.keys(inventoryTypes).includes(typeInput)? inventoryTypes[typeInput].name : "" }</p>
                            </div>
                            <h2>Inventory</h2>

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
                            id='new_inventory_open_types_menu'
                            onClick={(e) => { 
                                toggleMenu('inventoryTypes', { 
                                    el:e.currentTarget, 
                                    onClick:(props:any) => { setTypeInput(props.id); }, 
                                    keepOpen: true
                                });
                            }}
                        >
                            { typeInput && getIconComponent(typeInput, 'icon flex min-w-4 w-4 min-h-4 h-4 items-center')}
                            <p className={pStyling +'w-full'}>{ Object.keys(inventoryTypes).includes(typeInput)? inventoryTypes[typeInput].name : "" }</p>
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

                    { /* SIZE */ }
                    <div className={entryStyling +entryHeight}>
                        <p className={pStyling +labelWidth}>Size</p>
                        <input className={inputStyling +(errors.sizeError? 'error' : '')} 
                            type='number' 
                            min={1} 
                            max={inputs['size'].maxValue} 
                            step={1} 
                            value={sizeInput} 
                            onChange={(e:any) => { handleSizeChange(e) }}
                        />
                    </div>

                    { /* COLUMNS */ }
                    <div className={entryStyling +entryHeight}>
                        <p className={pStyling +labelWidth}>Columns</p>
                        <input className={inputStyling +(errors.columnsError? 'error' : '')}
                            type='number' 
                            min={2}
                            max={16} 
                            step={1}
                            value={columnsInput} 
                            onChange={(e:any) => { handleColumnsChange(e); }}
                        />
                    </div>

                    <div className='divider flex w-full h-[1px]' />

                    { /* TAGS */ }
                    <div className={entryStyling}>
                        <p className={pStyling +labelWidth}>Tags</p>
                        <TagsBar isEditor={true} _id={null} type={"inventory"} tags={tagsInput} setTags={(tags:Set<string>) => { setTagsInput(tags) }} />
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

                    <div className='panel2 flex w-full h-64 items-center justify-center ring-1 overflow-hidden'>
                        <MiniInventory slots={slots ?? []} 
                            columns={
                                (columnsInput < 2)? 2 
                                : (columnsInput > inputs['columns'].maxValue)? inputs['columns'].maxValue
                                : columnsInput
                            } 
                            styling={'w-4 h-4 '} 
                            interactable={false} 
                            onSlotClicked={() => {}}
                        />
                    </div>

                    { /* ERROR MESSAGE */ }
                    {/* <div className='flex flex-row w-full h-8 rounded-md ring-1 ring-red-500'>
                        <p className='flex w-full h-full justify-center text-xs'>{}</p>
                    </div> */}

                    { /* SUBMIT BUTTON */ }
                    <div className='flex flex-row w-full items-center justify-center'>
                        <button className='flex w-32 h-8 bg-white items-center justify-center px-2 text-black'
                            disabled={Object.values(errors).some((error) => { return error !== null })}
                            onClick={() => { submitInventory() }}
                        >
                            Submit
                        </button>
                    </div>
                </form>
            </div>
        </Menu>
    )
});

export default CreateInventoryModal;