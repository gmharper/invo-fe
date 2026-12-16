import { memo, useContext, useEffect, useReducer, useState } from "react";
import { AppContext } from "@/App";

// SCRIPTS
import { generateId } from "@/schema/generateId";
import { useNavigate } from "react-router";

// COMPONENTS
import { Menu, TagsBar } from "@/components/style";

// STATE
import { useUIStore, useMenusStore, useMachinesStore } from "@/state"; 
const { setProperty } = useUIStore.getState();
const { closeAll } = useMenusStore.getState();
const { addMachine } = useMachinesStore.getState();


import { entryStyling, entryHeight, selectorStyling, inputStyling, pStyling, labelWidth } from ".";

const CreateMachineModal = memo(function CreateMachineModal({ menu }:{ menu:any }) {
    const { loggedInUsername } = useContext(AppContext);
    const navigate = useNavigate();
    
    const isOpen = useMenusStore(s => { 
        const menu = s.menus.get("createMachine");
        if (!menu) return false

        return menu.open
    });
    
    const [selectedTemplate, setSelectedTemplate] = useState<string|null>(null);

    const [nameInput, setNameInput] = useState<string|null>(null);
    const [colorInput, setColorInput] = useState<string>("transparent");
    const [descriptionInput, setDescriptionInput] = useState<string|null>(null);
    const [tagsInput, setTagsInput] = useState<Set<string>>(new Set());
    const [permissionsInput, setPermissionsInput] = useState<number>(0);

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

    function submitMachine() {
        // If we have any errors, then prevent submission
        if (
            Object.values(errors).some((error:any) => {
                return !error
            })
        ) return;

        const _id = generateId();

        const newMachine = {
            _id,
            name: nameInput ?? "",
            color: colorInput ?? "transparent",
            description: descriptionInput,
            author: loggedInUsername ?? "guest"
        };

        addMachine(_id, newMachine);
        navigate("/automation");
        setProperty("pageAutomationProps", { selectedMachine: _id });
        _on_close();
    };

    function clearMenu() {
        setErrors({
            nameError: null
        });

        setNameInput(null);
        setColorInput("transparent");
        setDescriptionInput(null);
        setTagsInput(new Set())
    };

    function _on_close() {
        clearMenu()

        closeAll();
    };

    useEffect(() => {
        if (!isOpen) clearMenu();
    }, [isOpen]);

    return (
        <Menu id={"createMachine"} menu={menu} isFloating={true}>
            <div className='flex flex-col w-150 h-50 p-4'>
                { /* NAME */ }
                <div className={entryStyling +entryHeight}>
                    <p className={pStyling +labelWidth}>Name</p>
                    <input className={inputStyling +(errors.nameError? 'error' : '')}
                        spellCheck={false}
                        value={nameInput ?? ""} 
                        placeholder={'enter a name...'}
                        onChange={(e:any) => { 
                            setErrors({ nameError: null });
                            if (e.target.value.length < 1) setErrors({ nameError: "Name input must not be empty."})

                            setNameInput(e.target.value);
                        }}
                    />
                </div>

                { /* TAGS */ }
                <div className={entryStyling}>
                    <p className={pStyling +labelWidth}>Tags</p>
                    <TagsBar isEditor={true} _id={null} type={"inventory"} tags={tagsInput} setTags={(tags:Set<string>) => { setTagsInput(tags) }} />
                </div>

                { /* SUBMIT BUTTON */ }
                <div className='flex flex-row w-full items-center justify-center'>
                    <button className='flex w-32 h-8 bg-white items-center justify-center px-2 text-black'
                        disabled={Object.values(errors).some((error) => { return error !== null })}
                        onClick={() => { submitMachine() }}
                    >
                        Submit
                    </button>
                </div>
            </div>
        </Menu>
    )
});

export default CreateMachineModal;