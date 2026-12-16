import { memo, useContext, useEffect, useReducer, useState } from "react";

// SCRIPTS
import { generateId } from "@/schema/generateId";
import { useNavigate } from "react-router";

// COMPONENTS
import { Menu } from "@/components/style";


// STATE
import { useUIStore, useMenusStore, useWorkflowsStore } from "@/state";
import { AppContext } from "@/App";
const { setProperty } = useUIStore.getState();
const { closeAll } = useMenusStore.getState();
const { addWorkflow } = useWorkflowsStore.getState();

import { entryStyling, entryHeight, selectorStyling, inputStyling, pStyling, labelWidth } from ".";

const CreateWorkflowModal = memo(function CreateWorkflowModal({ menu }:{ menu:any }) {
    const { loggedInUsername } = useContext(AppContext);
    const navigate = useNavigate();

    const isOpen = useMenusStore(s => {
        const menu = s.menus.get("createWorkflow");
        if (!menu) return false;

        return menu.open;
    });

    const [nameInput, setNameInput] = useState<string|null>(null);
    const [descriptionInput, setDescriptionInput] = useState<string|null>(null);
    const [colorInput, setColorInput] = useState<string>("transparent");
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

    function submitWorkflow() {
        // If we have any errors, then prevent submission
        if (
            Object.values(errors).some((error:any) => {
                return !error
            })
        ) return;

        const _id = generateId();

        const newWorkflow = {
            _id,
            name: nameInput,
            description: descriptionInput,
            color: colorInput ?? "transparent",
            author: loggedInUsername ?? "guest",
            pan: { x:0, y:0 },
            zoom: 1.0
        };

        addWorkflow(_id, newWorkflow);
        navigate("nodegraph");
        setProperty("pageNodegraphProps", { selectedWorkflow:_id });
        _on_close();
    }

    function clearMenu() {
        setErrors({
            nameError: null
        });

        setNameInput(null);
        setDescriptionInput(null);
        setColorInput("transparent");
        setTagsInput(new Set())
    };

    function _on_close() {
        clearMenu();
        closeAll();
    };

    useEffect(() => {
        if (!isOpen) clearMenu();
    }, [isOpen]);

    return (
        <Menu id={"createWorkflow"} menu={menu} isFloating={true}>
            <div className='flex flex-col w-150 h-200'>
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

                { /* SUBMIT BUTTON */ }
                <div className='flex flex-row w-full items-center justify-center'>
                    <button className='flex w-32 h-8 bg-white items-center justify-center px-2 text-black'
                        disabled={Object.values(errors).some((error) => { return error !== null })}
                        onClick={() => { submitWorkflow() }}
                    >
                        Submit
                    </button>
                </div>
            </div>
        </Menu>
    )
});

export default CreateWorkflowModal;