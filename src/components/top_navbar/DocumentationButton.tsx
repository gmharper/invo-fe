import { memo } from "react";
import { useNavigate } from "react-router";

import { QuestionMarkCircleIcon } from "@heroicons/react/24/outline";

import { navbarStyling, navbarButton } from ".";

const DocumentationButton = memo(function DocumentationButton() {
    const navigate = useNavigate();
    return (
        <div className={navbarButton}
            onClick={() => {
                navigate('/documentation');
            }}
            data-tooltip-id={'top_navbar_tooltip'} data-tooltip-content='Documentation'
        >
            <QuestionMarkCircleIcon className='icon flex w-full h-full'/>
        </div>
    )
});

export default DocumentationButton;