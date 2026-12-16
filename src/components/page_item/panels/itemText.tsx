import BBCodeEditor from "@/components/style/bbcodeEditor";
import { memo } from "react";

const ItemText = memo(function ItemText({ _id }:{ _id:string }) {
    function onTextChanged() {
        return {}
    };

    return (
        <div className='flex w-full min-h-180 h-180'>
            <BBCodeEditor value={""} onChange={onTextChanged} />
        </div>
    )
});

export default ItemText;