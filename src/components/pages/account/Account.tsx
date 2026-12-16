import { memo, useContext, useState } from "react";
import { AppContext } from "@/App";

// COMPONENTS
import { Outlet } from "react-router";
import { ProfileCardWide } from "@/components/page_profile";
import { Group, Panel } from "react-resizable-panels";
import { FilebarAccount } from "../../filebar/index";

import {
    PageAccountProfileSettings,
    PageAccountPersonalise,
    PageAccountKeyBindings,

    PageAccountEmail,
    PageAccountAuth,
    PageAccountNotifications,

    PageAccountAutomation,
    PageAccountSecurity,

    PageAccountSettings,
    PageAccountMisc
} from ".";

const PageAccount = memo(function PageAccount({ destination }:{ destination?:string }) {
    const { loggedInUsername } = useContext(AppContext);

    const [selected, setSelected] = useState('profile');

    return (
        <div className='relative flex w-full h-full ring-1 rounded-sm overflow-hidden mr-2'>
            <Group>
                <Panel defaultSize={'10%'} minSize={'10%'}>
                    <FilebarAccount destination={destination}/>
                </Panel>

                <Panel>
                    <div className='panel flex w-full h-full items-center justify-center'>
                        <div className='flex flex-col max-w-250 h-full p-2'>
                            <ProfileCardWide userId={loggedInUsername} isLoggedInUser={true} editMode={true} />

                            {
                                destination==='appearance'? <PageAccountPersonalise />
                                : destination==='key_bindings'? <PageAccountKeyBindings />
                                
                                : destination==='email'? <PageAccountEmail />
                                : destination==='authentication'? <PageAccountAuth />
                                : destination==='notifications'? <PageAccountNotifications />
                                
                                : destination==='automation'? <PageAccountAutomation />
                                : destination==='security'? <PageAccountSecurity />

                                : destination==='settings'? <PageAccountSettings />
                                : destination==='misc'? <PageAccountMisc />
                                : <></>
                            }
                        </div>

                    </div>
                </Panel>
            </Group>
        </div>
    )
});

export {
    PageAccount,
};