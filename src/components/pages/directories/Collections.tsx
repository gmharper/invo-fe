import { memo } from "react";

import { DirectoryOptionsBar } from "@/components/page_directories";

const PageCollections = memo(function PageCollections() {
    return (
        <>
            <DirectoryOptionsBar directory={'favourites'} view={'General'} length={0} selected={0} />
        </>
    )
});

export default PageCollections;