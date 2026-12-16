import { memo } from "react";

import { Menu, MenuBasic } from "@/components/style";

const HelpMenu = memo(function HelpMenu({ menu }:{ menu:any }) {
    const entries = {
        'welcome':          { id:'welcome', name:'Welcome' },
        'walkthroughs':     { id:'walkthroughs', name:'Walkthroughs' },
        'examples':         { id:'examples', name:'Examples' },
        'helpful_monkey':   { id:'helpful_monkey', name:'Helpful monkey' },
        'all_commands':     { id:'all_commands', name:'All commands' },
        'shortcuts':        { id:'shortcuts', name:'Keyboard shortcuts' },

        'div1':             { name:'Divider' },
        'documentation':    { id:'documentation', name:'Documentation'},
        'faqs':             { id:'faqs', name:'FAQs' },
        'report_issue':     { id:'report_issue', name:'Report Issue' },
        
        'div2':             { name:'Divider' },
        'follow':           { id:'follow', name:'Follow socials' },

        'div3':             { name:'Divider' },
        'privacy_policy':   { id:'privacy_policy', name:'Privacy policy' },
        'terms_of_service': { id:'terms_of_service', name:'Terms of service' },
        'release_notes':    { id:'release_notes', name:'Release notes' },
        'about':            { id:'about', name:'About' }
    };

    return (
        <Menu id={'topNavbarHelp'} menu={menu}>
            <MenuBasic entries={entries} width='w-60' />
        </Menu>
    )
});

export default HelpMenu;