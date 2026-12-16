import { useMenusStore } from '@/state';
import type { Menu, MenuProps } from '@/state/menus';
import { ArrowRight } from '@mui/icons-material';
import { memo } from 'react';

const { closeMenu, closeAll } = useMenusStore.getState();

const MenuEntry = memo(function MenuEntry({ id, props, hoverable=false, onClick=()=>{}, onHover=()=>{}, text, icon, icon2, hint, isSelected, styling='', textStyling='', keepOpen=false }:{
    id?:string|null,
    props?:MenuProps,
    hoverable?: boolean,
    onClick?:(props:any, e?:any) => void,
    onHover?:(props:any, e?:any) => void,
    text?:string,
    icon?:React.JSX.Element,
    icon2?:React.JSX.Element,
    hint?:string,
    isSelected?:boolean,
    styling?:string,
    textStyling?:string,
    keepOpen?:boolean
}) {
    return (
        <div className={'menu_button flex flex-row w-full h-6 rounded-sm cursor-pointer ' +(isSelected? 'selected ' : 'hovered ') +styling}
            onPointerDown={(e:any) => {
                e.preventDefault();
                e.stopPropagation();

                if (!keepOpen) closeAll();

                if (!hoverable && onClick) {
                    if (props) onClick(props, e)
                    else onClick({}, e);
                }
            }}
            onPointerEnter={(e:any) => {
                e.stopPropagation();

                if (hoverable && onHover) {
                    if (props) onHover(props, e)
                    else onHover({}, e);
                }
            }}
        >
            <div className='flex min-w-7 h-full items-center justify-center'>
                { icon && icon }
            </div>

            <p className={'text text-xs flex w-full h-full items-center truncate pointer-events-none select-none px-1 ' +textStyling}>{ text ?? '' }</p>

            <p className={'text text-xs flex justify-end h-full items-center truncate pointer-events-none select-none px-1 ' +textStyling}>{ hint ?? '' }</p>

            { icon2 &&
                <div className='flex min-w-7 h-full items-center justify-center'>
                    { icon2 }
                </div>
            }

            {
                hoverable && <ArrowRight />
            }
        </div>
    )
});

export default MenuEntry;