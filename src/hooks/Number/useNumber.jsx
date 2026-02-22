import { useState } from "react"

function useNumber(num) {
    
    const [number, setNumber] = useState(num)

    function inc() {

        setNumber(prev => prev + 1)
    }
    function dec() {

        setNumber(prev => prev - 1)

    }
    function reset() {

        setNumber(0)
    }
  
    return {number, inc, dec, reset}
}

export default useNumber