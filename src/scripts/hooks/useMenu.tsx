import { useCallback, useRef } from 'react';

import { flip } from '@floating-ui/dom';

import {
    useFloating,
    useClick,
    useHover,
    useDismiss,
    useInteractions,
    autoUpdate,
    offset,
    safePolygon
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
    placement:Placement='bottom',
    Offset:number=2,
    trigger:string='click'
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
        placement:placement ?? 'bottom',
        whileElementsMounted: autoUpdate,
        middleware: [
            flip(),
            offset(Offset ?? 2)
        ]
    });
    
    const { context, refs, update } = floating
    
    const openMenu = (el?:Element | null) => {
        open.current = true;
        if (!refs.floating.current) return;

        requestAnimationFrame(() => {
            if (el) refs.setReference(el);
        });
        
        refs.floating.current.style.visibility = 'visible'
        
        requestAnimationFrame(() => {
            update();
        });
    };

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

    const click = useClick(context, {
        enabled: trigger==='click' || trigger==='both'
    });

    const hover = useHover(context, {
        enabled: trigger==='hover' || trigger==='both',
        handleClose: safePolygon()
    });

    const dismiss = useDismiss(context, {
        outsidePressEvent: 'pointerdown',
        outsidePress: true,
    });

    const interactions = useInteractions([click, hover, dismiss]);

    return {
        open, openMenu, closeMenu, openClose,
        ...floating, ...interactions
    };
};

export default useMenu