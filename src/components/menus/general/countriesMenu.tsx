import { memo } from "react";

import countries from "@/assets/data/countries";

// COMPONENTS
import { Menu, MenuEntry } from "@/components/style";

import { useUsersStore } from "@/state";
const { setUser } = useUsersStore.getState();

const CountriesMenu = memo(function CountriesMenu({ menu }:{ menu:any }) {
    return (
        <Menu id={'countries'} menu={menu}>
            <div className='flex flex-col w-60 max-h-100 h-100 overflow-y-scroll'>
            {
                Object.entries(countries).map(([key, value]) => {
                    const iconString:string = `fi fi-${key.toLowerCase()}`;

                    return (
                        <MenuEntry 
                            id={'countries'} 
                            text={value} 
                            icon={<span className={iconString}></span>}
                            onClick={(props:any) => { 
                                setUser(props.id, { country: key });
                            }}
                        />
                    )
                })
            }
            </div>
        </Menu>
    )
});

export default CountriesMenu;