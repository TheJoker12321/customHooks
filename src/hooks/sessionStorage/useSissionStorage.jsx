import { useState } from "react"

function useSissionStorageState(key, defVal) {
  
    const [valueSes, setValueSes] = useState(defVal)
    
        function setValSe(value) {
    
            setValueSes(value)
            sessionStorage.setItem(key, valueSes)
     
        }
        function removeSe() {
            setValueSes(defVal)
            sessionStorage.setItem(key, defVal)
        }
    return {valueSes, setValSe, removeSe}
}

export default useSissionStorageState