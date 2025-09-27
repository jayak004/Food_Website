// import { createContext, useEffect, useState } from "react";
// import { food_list } from "../assets/assets";

// export const StoreContext = createContext(null);

// const StoreContextProvider = (props) => {

// const[carItems,setCartItems]=useState({})

// const addToCart=(itemId)=>{
//   if(!carItems[itemId]){
//     setCartItems(prev=>({...prev,[itemId]:1}))
//   }
//   else{
//     setCartItems(prev=>({...prev,[itemId]:prev[itemId]+1}))
//   }
// }

// const removeFromCart=(itemId)=>{
//   setCartItems(prev=>({...prev,[itemId]:prev[itemId]-1}))

// }


// useEffect(()=>{
//   console.log(carItems)
// },[carItems])


//   const contextValue = {
//     food_list,
//     carItems,
//     setCartItems,
//     addToCart,
//     removeFromCart

//   };

//   return (
//     <StoreContext.Provider value={contextValue}>
//       {props.children}
//     </StoreContext.Provider>
//   );
// };

// export default StoreContextProvider;


import { createContext, useEffect, useState } from "react";
import { food_list } from "../assets/assets";

export const StoreContext = createContext(null);

const StoreContextProvider = (props) => {
  const [cartItems, setCartItems] = useState({}); // ✅ fixed name

  const addToCart = (itemId) => {
    if (!cartItems[itemId]) {
      setCartItems((prev) => ({ ...prev, [itemId]: 1 }));
    } else {
      setCartItems((prev) => ({ ...prev, [itemId]: prev[itemId] + 1 }));
    }
  };

  const removeFromCart = (itemId) => {
    setCartItems((prev) => ({
      ...prev,
      [itemId]: Math.max((prev[itemId] || 0) - 1, 0), // ✅ avoid negatives
    }));
  };

  // useEffect(() => {
  //   console.log(cartItems);
  // }, [cartItems]);

  const getTotalCartAmount = () => {
    let totalAmount = 0;
    for (const item in cartItems) {
      if (cartItems[item] > 0) { // Skip items with zero quantity
        let itemInfo = food_list.find((product) => product._id === item);
        totalAmount += itemInfo.price * cartItems[item];
      }
    }
    return totalAmount;
  }

  const contextValue = {
    food_list,
    cartItems, // ✅ fixed spelling
    setCartItems,
    addToCart,
    removeFromCart,
    getTotalCartAmount
  };

  return (
    <StoreContext.Provider value={contextValue}>
      {props.children}
    </StoreContext.Provider>
  );
};

export default StoreContextProvider;
