import { memo } from "react";
import type { InputField, OutputField } from "@/classes/ClassNode";

const TableField = memo(function TableField({ expanded, field }:{
 expanded:boolean,
 field:InputField|OutputField|undefined
}):React.JSX.Element {
    return (
        <></>
    )
});

export default TableField;