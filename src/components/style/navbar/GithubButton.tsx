import { memo } from "react";

import { GitHub } from "@mui/icons-material";

import { buttonStyling } from ".";

const NavbarGithubButton = memo(function() {
    return (
        <a
            href="https://github.com/gmharper/invo-fe"
            target="_blank"
            rel="noopener noreferrer"
        >
            <div className={buttonStyling +'items-center justify-center'}
                onClick={() => {

                }}
                data-tooltip-id={'top_navbar_tooltip'}
                data-tooltip-content={'View Github Repo'}
            >
                <GitHub className='flex icon max-w-5 max-h-5'/>
            </div>
        </a>
    )
});

export default NavbarGithubButton;