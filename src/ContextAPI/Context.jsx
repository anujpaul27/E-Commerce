import { createContext } from "react";

//1. Create Context API
export const Context = createContext(null)

// 2.Wrap & accept children ContextProvider Of the full application from the main.jsx 
const ContextProvider = ({ children }) => {

    const addToCart = (e, items) => {
        e.preventDefault()
        e.stopPropagation();
        console.log(items);
        console.log(e,items);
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
    const obj = { addToCart }

    return (
        //4. Context set to the provider for the access value her children 
        <Context.Provider value={obj}>
            {children}
        </Context.Provider >
    );
};

export default ContextProvider;