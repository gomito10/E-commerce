'use client'

import {createContext,useEffect,useState} from 'react';

const crearContexto=createContext(null);
function CountCart({children}){
  const[userId,setUserId]=useState(null);
  const[token,setToken]=useState(null)
  const[refreshToken,setRefreshToken]=useState(null);
  const[countCart,setCountCart]=useState(0);
  const[precioTotal,setPrecioTotal]=useState(()=>{return JSON.parse(localStorage.getItem("pagar"))||0});
  return(
      <>
        <crearContexto.Provider value={{countCart,setCountCart,token,setToken,refreshToken,setRefreshToken,precioTotal,setPrecioTotal,userId,setUserId}}>
          {children}
        </crearContexto.Provider>
      </>
    )
}
export {crearContexto,CountCart};