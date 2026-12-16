import { memo } from "react";

// COMPONENTS
import { Menu } from "@/components/style";
import { useMenusStore } from "@/state";

const { closeAll } = useMenusStore.getState();

const ConfirmModal = memo(function ConfirmModal({ menu }:{ menu:any }) {
    const confirmMenu = useMenusStore(s => s.menus.get('confirm'));

    return (
        <Menu id={'confirm'} menu={menu} isFloating={true} >
            <div className='flex flex-col w-100 p-8 space-y-4'>
                <div>
                    <p className='text flex w-full h-full text-xl items-center justify-center text-center select-none'
                        style={{ whiteSpace:"pre-line" }}
                    >
                        { confirmMenu?.props?.heading && confirmMenu.props.heading }
                    </p>
                </div>

                <div>
                    <p className='text flex w-full h-full text-sm items-center justify-center text-center select-none'
                        style={{ whiteSpace:"pre-line" }}
                    >
                        { confirmMenu?.props?.msg && confirmMenu.props.msg }
                    </p>
                </div>

                <div className='flex flex-row w-full h-7 px-6 items-center justify-center'>
                    <div className='hovered flex w-24 h-full ring-1 rounded-sm bg-green-700 cursor-pointer'
                        onClick={() => {
                            if (!confirmMenu || !confirmMenu.props || !confirmMenu.onClick) return;

                            confirmMenu.onClick(confirmMenu.props);
                            closeAll();
                        }}
                    >
                        <p className='text flex w-full h-full text-sm items-center justify-center text-center select-none'>Confirm</p>
                    </div>

                    <div className='flex-1' />

                    <div className='hovered flex w-24 h-full ring-1 rounded-sm cursor-pointer'
                        onClick={(e:any) => { 
                            e.stopPropagation();
                            e.preventDefault();
                            closeAll();
                        }}
                    >
                        <p className='text flex w-full h-full text-sm items-center justify-center select-none'>Cancel</p>
                    </div>
                </div>
            </div>
        </Menu>
    )
});

export default ConfirmModal;