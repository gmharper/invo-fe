import { memo, useState } from "react";

import Menu from "@/components/style/menu/Menu";

import { useMenusStore } from "@/state";
const { closeAll } = useMenusStore.getState();

const RenameModal = memo(function RenameModal({ menu }:{ menu:any }) {
    const renameModal = useMenusStore(s => s.menus.get('rename'));

    const [input, setInput] = useState<string|null>(null);

    if (!renameModal || !renameModal.props) return <></>;

    const props = renameModal.props;

    const onConfirm = () => {
        if (renameModal.onClick) renameModal.onClick(input)
        closeAll();
    };

    return (
        <Menu id={'rename'} menu={menu} isFloating={true}>
            <div className='flex flex-col w-80 justify-center space-y-2 p-4'>
                <p className='flex w-full justify-center text text-sm'>{ `Rename ${props.name ?? ""}`}</p>
                <input className='input flex w-full h-6 text-sm ring-1 rounded-xs px-1'
                    placeholder={'Rename...'}
                    value={props.name ?? ""}
                    onChange={(e:any) => { setInput(e.target.value) }}
                />

                <div className='flex flex-row w-full justify-center h-6'>
                    <div className='accent ring-1 rounded-sm w-24 h-full cursor-pointer'
                        onClick={onConfirm}
                    >
                        <p className='text flex w-full h-full items-center justify-center text-sm select-none'>Confirm</p>
                    </div>
                </div>
            </div>
        </Menu>
    )
});

export default RenameModal;