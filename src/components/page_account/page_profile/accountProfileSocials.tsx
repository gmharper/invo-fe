import { memo } from "react";

// STATE
import { useUsersStore } from "@/state";
import type { UserPreferences } from "@/schema/user/userSchema";
const { setUser, setUserPreferences } = useUsersStore.getState();

const AccountProfileSocials = memo(function AccountProfileSocials({ userId, userPreferences }:{ 
    userId:string|null,
    userPreferences:UserPreferences|undefined
}) {
    if (!userId || !userPreferences) return <></>;

    const socials:Record<string,any>|null = useUsersStore(s => { 
        if (!s.users.has(userId)) return null;

        const user = s.users.get(userId);
        if (!user) return null;

        return user.socials;
    });

    const entries:Record<string, any> = {
        'social1':      { address: (socials && socials['social1']) ?? '' },
        'social2':      { address: (socials && socials['social2']) ?? '' },
        'social3':      { address: (socials && socials['social3']) ?? '' },
        'social4':      { address: (socials && socials['social4']) ?? '' }
    };

    return (
        <div className='panel2 flex flex-col w-70 h-60 ring-1 rounded-md p-2 space-y-1'>
            {
                Object.entries(entries).map(([key, value]:[key:string, value:any]) =>
                    <div className='flex flex-row w-full min-h-7 h-7'>
                        <input className='input flex w-full h-full text-xs ring-1 rounded-md px-2' 
                            value={(socials && socials[key]) ?? ''}
                            onChange={(e:any) => {
                                setUser(userId, { socials: { ...socials, [key]:e.target.value }});
                            }}
                        />
                    </div>
                )
            }

            <div className='flex flex-row w-full h-8 '>
                <input type='checkbox'
                    value={Number(userPreferences.showSocials) ?? 0}
                    onChange={() => {
                        setUserPreferences(userId, { showSocials: !userPreferences.showSocials })
                    }}
                />
                <p className='text flex w-full h-full text-xs select-none items-center px-2'>Show socials on my banner</p>
            </div>
        </div>
    )
});

export default AccountProfileSocials;