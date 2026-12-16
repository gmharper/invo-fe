import { memo } from "react";
import { useMenusStore } from "@/state";

import { PlusIcon } from "@heroicons/react/24/outline";

import { navbarStyling } from ".";

const { toggleMenu } = useMenusStore.getState();

const CreateButton = memo(function CreateButton() {
    return (
        <div className={'panel2 flex w-6 h-6 menu_button ring-1 rounded-sm items-center cursor-pointer p-1'}
            onClick={(e:any) => {
                toggleMenu('create', { el:e.currentTarget });
            }}
        >
            <PlusIcon className='icon text flex h-full' />
        </div>
    )
});

export default CreateButton;