import { createContext, useContext } from "react";
import { useState } from "react";
import { useUser } from "./UserContext";
import axios from "axios";
import { useEffect } from "react";

const accountContext = createContext();

export const AccountContextProvider = ({ children }) => {
    let [account, setAccount] = useState(null);
    let { user } = useUser();
    console.log('user is', user)
    async function runner(id) {
        let AccountDetails = await axios.get(`http://localhost:3001/account/fetchAccount/${id}/api`, {
            withCredentials: true
        })
        if (AccountDetails) {
            setAccount(AccountDetails.data.account);
        }
    }
    useEffect(() => {
        if (!user || user.length === 0) return;
        let id = user[0].demateAccountId;
        runner(id);
    }, [user])
    return (
        <accountContext.Provider value={{ account, setAccount }}>{children}</accountContext.Provider>
    )
}
export function useAccount() {
    return useContext(accountContext)
}
