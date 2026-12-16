import { memo } from "react";

import { BrowseOptionsBar } from '.';
import BrowsePanel from "./browsePanel";
import BrowseMenus from "./browseMenus";

const PageBrowseMain = memo(function PageBrowseMain() {
    return (
        <div className='flex flex-col w-full h-full py-3'>
            <BrowseOptionsBar />

            <BrowsePanel />

            <BrowseMenus />
        </div>
    )
});

export default PageBrowseMain;