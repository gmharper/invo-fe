import { useUIStore } from "@/state";
import { memo } from "react";

const PageSearch = memo(function PageSearch() {
    const searchProps = useUIStore(s => s.searchProps);
    
    return (
        <div>

        </div>
    )
});

export default PageSearch;