import { memo, useEffect, useState } from "react";

import { tagTypes } from "@/types";

// COMPONENTS
import { Menu, MenuEntry } from "@/components/style";
import { useMenusStore } from "@/state";

const TagsMenu = memo(function TagsMenu({ menu }:{ menu:any }) {
    const [searchInput, setSearchInput] = useState<string|null>(null);

    const tagsMenu = useMenusStore(s => {
        const menu = s.menus.get("tags")

        return menu;
    })

    const filterTags = () => {
        if (searchInput) {
            const newTags = [...tagTypes].filter((tag:string) => {
                return tag.toLowerCase().includes(searchInput.toLowerCase())
            });

            return new Set(newTags);
        }

        else return tagTypes;
    };

    const filteredTags = filterTags();

    return (
        <Menu id={'tags'} menu={menu}>
            <div className='flex flex-col w-40 max-h-100 h-100 overflow-y-scroll'>
                <input className='flex h-6 rounded-full ring-1 text-xs text px-2'
                    value={searchInput ?? ""}
                    placeholder={"search tags..."}
                    onChange={(e:any) => {
                        setSearchInput(e.target.value);
                    }}
                />
            {
                [...filteredTags].map((tag) => {
                    return (
                        <MenuEntry 
                            id={'tags'} 
                            text={tag}
                            props={{ id:tag }}
                            onClick={tagsMenu?.onClick ?? null}
                            keepOpen
                        />
                    )
                })
            }
            </div>
        </Menu>
    )
});

export default TagsMenu;