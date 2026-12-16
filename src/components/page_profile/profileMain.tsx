import { memo, useContext } from "react";
import { AppContext } from "@/App";

// COMPONENTS
import { ProfileCardWide, ProfileFeaturedCard } from ".";
import { useUsersStore } from "@/state";
import { Group, Panel } from "react-resizable-panels";

const PageProfileMain = memo(function ProfileMain() {
    const { loggedInUsername } = useContext(AppContext);

    const user:any|null|undefined = useUsersStore(s => {
        if (!loggedInUsername || !s.users.has(loggedInUsername)) return null;

        const User = s.users.get(loggedInUsername);
        if (!User) return null;

        return User;
    });

    if (!loggedInUsername || !user) return <></>;

    return (
        <div className='flex w-full h-full ring-1 rounded-sm overflow-hidden mr-2'>
            <Group>
                <Panel defaultSize={'10%'} minSize={'10%'}>
                </Panel>

                <Panel>
                    <div className='panel flex flex-col max-w-240 w-240 h-full space-y-3 items-center'>
                        <ProfileCardWide userId={loggedInUsername} isLoggedInUser={true} />

                        <h3 className='text flex w-full justify-left'>Featured inventories</h3>

                        <div className='grid grid-cols-2 space-2'>
                            <ProfileFeaturedCard />
                        </div>
                    </div>
                </Panel>
            </Group>
        </div>
    )
});

export default PageProfileMain;