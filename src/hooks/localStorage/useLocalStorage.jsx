import { useState } from "react"


function useLocalStorageState(key, defVal) {

    const [valueloc, setValueloc] = useState(defVal)

    function setVal(value) {

        setValueloc(value)
        localStorage.setItem(key, valueloc)
 
    }
    function remove() {
        setValueloc(defVal)
        localStorage.setItem(key, defVal)
    }
  return {valueloc, setVal, remove}
}

export default useLocalStorageState