import { memo, useEffect, useRef, useState } from "react";
// COMPONENTS
import { MagnifyingGlassIcon } from "@heroicons/react/24/outline";

// STATE
import { useMenusStore, useUIStore } from "@/state";
const { openMenu, closeMenu } = useMenusStore.getState();
const { setProperty } = useUIStore.getState();

import { navbarStyling } from ".";

const SearchBar = memo(function SearchBar() {
    const searchProps = useUIStore(s => s.searchProps);

    const [focused, setFocused] = useState<boolean>(false);

    const ref = useRef<HTMLElement|null>(null);
    const inputRef = useRef<HTMLElement|null>(null);

    useEffect(() => {
        const onPointerDown = () => {
            setFocused(false);
        };

        const onKeyDown = (e:KeyboardEvent) => {
            if (!ref.current || !inputRef.current) return;

            const isInputFocused = document.activeElement === inputRef.current;

            if (e.key === '/') {
                if (!isInputFocused) {
                    setFocused(true);
                    inputRef.current.focus();
                    e.preventDefault();
                    openMenu('search', { open:true, el:ref.current });
                }
            };
        };

        window.addEventListener('keydown', onKeyDown);
        window.addEventListener('pointerdown', onPointerDown);

        return (() => {
            window.removeEventListener('pointerdown', onPointerDown);
            window.removeEventListener('keydown', onKeyDown);
        });
    }, []);

    return (
        <div className={'bar flex flex-row w-full h-7 ring-1 items-center ring-1 rounded-sm cursor-pointer ' +(focused ? 'ring-white ' : '')}
            tabIndex={0}
            id='top_navbar_searchbar'
            ref={ref}
            onPointerDown={(e:any) => {
                if (!inputRef.current) return;

                e.stopPropagation();
                setFocused(true);
                inputRef.current.focus();
                openMenu('search', { open:true, el:e.currentTarget });
            }}
        >
            { !focused && <MagnifyingGlassIcon className='flex w-5 h-5 white ml-2 pointer-events-none select-none'/> }

            <input className={'input focus:outline-none flex w-full h-full text-sm px-2 '}
                ref={inputRef}
                style={{
                    cursor: focused? 'text' : 'pointer'
                }}
                value={searchProps.input ?? ''}
                placeholder="Search"
                onChange={(e) => {
                    setProperty('searchProps', { input: e.target.value });
                }}
            />

            { !focused &&
                <div className='flex min-w-5 min-h-5 border-1 rounded-xs items-center mr-2 pointer-events-none'>
                    <p className='text flex w-full h-full text-xs font-bold items-center justify-center select-none'>{ '/' }</p>
                </div>
            }

        </div>
    )
});

export default SearchBar;