import { memo } from "react";

import { MenuEntry } from "@/components/style";

const MenuBasic = memo(function MenuBasic({ entries, width='w-40 ', height='' }:{ entries:Record<string, any>, width?:string, height?:string }) {
    return (
        <div className={'flex flex-col ' +width +height}>
        {
            Object.entries(entries).map(([_key, value]:[key:string, value:any]) => {
                if (value.name==='Divider') return <div className='divider flex w-full h-[1px]' />

                return (
                    <MenuEntry 
                        text={value.name}
                        hint={value.hint}
                        icon={value.icon}
                        icon2={value.icon2}
                        hoverable={value.hoverable ?? false}
                        onClick={value.onClick}
                        onHover={value.onHover}
                    />
                )
            })
        }
        </div>
    )
});

export default MenuBasic;