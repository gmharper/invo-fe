import { setCurrentDB } from "@/db/indexedDB";
import type { Dispatch, SetStateAction } from "react";

export async function logout(
    setIsLoggedIn:Dispatch<SetStateAction<boolean>>,
    setLoggedInUsername:Dispatch<SetStateAction<string|null>>
) {
    setIsLoggedIn(false);
    setLoggedInUsername(null);
    setCurrentDB("guest");

    // rehydrate zustand with the guest indexedDB
};