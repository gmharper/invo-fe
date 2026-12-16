import type { Dispatch, SetStateAction } from "react";

// SCRIPTS
import { getUser } from "../api/get";
import { authenticate } from "./validation";

import { formatUser } from "@/schema/user/userSchema";

import { hydrateUserStore } from "../../state/hydrate/hydrateStore";
import { populateIndexedDBStore, setCurrentDB } from "../../db/indexedDB";

export async function login(
    username:string,
    password:string,
    setIsLoggedIn:Dispatch<SetStateAction<boolean>>, 
    setLoggedInUsername:Dispatch<SetStateAction<string|null>>,
    status:{ state:string, msg:string }|null, 
    setStatus:Dispatch<SetStateAction<{ state:string, msg:string }|null>>
):Promise<any|null> {
    // check if auth 
    //setStatus({ state:"loading", msg:"Authenticating user" });
    
    const response = await authenticate(username, password);

    if (!response) return;
    const { success, user } = response;
    if (!success) return;
    
    setIsLoggedIn(true);
    setCurrentDB("user");

    setLoggedInUsername(user._id);
    const formattedUser = formatUser(user);

    // 2. Hydrate Zustand stores
    await hydrateUserStore(formattedUser); // Need to be in regular object form { name:"", description:""... }

    // 3. Hydrate IndexedDB
    await populateIndexedDBStore("user", Object.entries(formattedUser)); // Needs to be in entries form ["name", "gmharper"]

    return formattedUser;
};