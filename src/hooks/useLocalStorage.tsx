import { useState } from "react";


//edit local storage state
export function useLocalStorage(key: string, initialValue: any) {
  const [local, setLocal] = useState(() => {
    const value = localStorage.getItem(key);
    if(value){
        if (typeof value == "object") {
      return JSON.parse(value);
    } else {
      return value;
    }
    } else{localStorage.setItem(key, initialValue)
        return initialValue
    }
    
  });
   const setStoredValue= (val: string): void => {
       setLocal(val)
       if(typeof val == 'object'){
        localStorage.setItem(key,JSON.parse(val))
        }else{
            localStorage.setItem(key, val)
        }
    }
    return [local, setStoredValue]
}