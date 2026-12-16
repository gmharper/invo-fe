import { memo, useEffect, useState } from "react";

// COMPONENTS
import { Menu } from "@/components/style";
import { SketchPicker } from 'react-color';

import { useMenusStore } from "@/state";

const ColorPickerModal = memo(function ColorPickerModal({ menu }:{ menu:any }) {
    const colorPickerModal:any|null|undefined = useMenusStore(s => {
        if (!s.menus.has('colorPicker')) return null;

        const modal = s.menus.get('colorPicker');
        if (!modal) return null;

        return modal;
    });

    const [bg, setBg] = useState<string>("#fff");

    useEffect(() => {
        if (colorPickerModal?.open && colorPickerModal.props) setBg(colorPickerModal.props?.color ?? "#fff");
    }, [colorPickerModal.open]);

    return (
        <Menu id="colorPicker" menu={menu} >
            <SketchPicker 
                color={bg}
                onChange={(color:any) => setBg(color)}
                onChangeComplete={(color:any, e:any) => { colorPickerModal.onClick({ color:color }) }}
            />
        </Menu>
    )
});

export default ColorPickerModal;