import { createContext, useContext } from "react";
import data from './Data.json';

 export const MyContext=createContext();

export const ContextProvide=({children})=>{
    return(
        <MyContext.Provider value={data}>
            {children}
        </MyContext.Provider>
    );
};

export const useData=()=>{
    return useContext(MyContext);
};