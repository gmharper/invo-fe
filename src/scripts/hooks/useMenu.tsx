import { useCallback, useRef } from 'react';

import { flip } from '@floating-ui/dom';

import {
    useFloating,
    useClick,
    useDismiss,
    useInteractions,
    autoUpdate,
    offset
} from '@floating-ui/react';

type Placement =
    | 'top'
    | 'top-start'
    | 'top-end'
    | 'bottom'
    | 'bottom-start'
    | 'bottom-end'
    | 'right'
    | 'right-start'
    | 'right-end'
    | 'left'
    | 'left-start'
    | 'left-end';


function useMenu(
    placement:Placement,
    Offset:number=2
):any {
    const open = useRef(false)

    const closeMenu = useCallback(() => {
        open.current = false
        if (!refs.floating.current) return;

        refs.floating.current.style.visibility = 'hidden';
    }, []);

    const floating = useFloating({
        open: open.current,
        onOpenChange:closeMenu,
        placement:placement,
        whileElementsMounted: autoUpdate,
        middleware: [
            flip(),
            offset(Offset)
        ]
    });
    
    const { context, refs, update } = floating
    
    const openMenu = useCallback((el?:Element | null) => {
        open.current = true
        if (!refs.floating.current) return;
        if (el) refs.setReference(el);
        
        refs.floating.current.style.visibility = 'visible'
        
        requestAnimationFrame(() => {
            update()
        });
    }, [refs, update]);

    const openClose = ():void => {
        if (!refs.floating.current) return;

        if (open.current) {
            refs.floating.current.style.visibility = 'hidden'
            open.current = false
        } else {
            refs.floating.current.style.visibility = 'visible'
            open.current = true
        }
        requestAnimationFrame(() => {
            update()
        })
    };

    const click = useClick(context);
    const dismiss = useDismiss(context, {
        outsidePressEvent: 'pointerdown',
        outsidePress: true,
    });

    const interactions = useInteractions([click, dismiss]);

    return {
        open, openMenu, closeMenu, openClose,
        ...floating, ...interactions
    };
};

export default useMenu