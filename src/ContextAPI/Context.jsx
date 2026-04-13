import { createContext, useEffect, useState } from "react";
import { onAuthStateChanged } from "firebase/auth";
import {auth} from '../Authentication/Firebase.Config'
import { LucidePanelTopDashed } from "lucide-react";

//1. Create Context API
export const Context = createContext(null)

// 2.Wrap & accept children ContextProvider Of the full application from the main.jsx 
const ContextProvider = ({ children }) => {
    const [loading, setLoading] = useState(true)
    const [user,setUser] = useState(false)

    // Check User Present Or Not 
    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, (user) => {
            if(user)
            {
                console.log('User Log in');
                setUser(true)
            }
            else 
            {
                console.log('User LogOut');
            }
            setLoading(false)
        })
        return ()=> unsubscribe(); 
    }, [])

    const addToCart = (e, items) => {
        e.preventDefault()
        e.stopPropagation();
        // 1. Retrieve existing products from localStorage, or start with an empty array if none exist
        const cartData = JSON.parse(localStorage.getItem('cart')) || [];

        // 2. Push the new product object into the array
        cartData.push(items)

        // 3. Convert the update array back into a json string
        const updatedItem = JSON.stringify(cartData)

        // 4. Repaid items save to the localStorage
        localStorage.setItem('cart', updatedItem)
    }

    // 3. Create and insert value for access to the any component 
    const obj = { 
        addToCart,
        loading,
        user,
        setUser,
     }

    return (
        //4. Context set to the provider for the access value her children 
        <Context.Provider value={obj}>
            {children}
        </Context.Provider >
    );
};

export default ContextProvider;