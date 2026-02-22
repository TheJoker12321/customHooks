import { useState } from "react"


function useNumberStep(num, step) {
  
    const [numbers, setNumber] = useState(num)
    
    function incr() {

        setNumber(prev => prev + step)
    }
    function decr() {

        setNumber(prev => prev - step)

    }
    function reset0() {

        setNumber(0)
    }
    
    return {numbers, incr, decr, reset0}
    
}

export default useNumberStep