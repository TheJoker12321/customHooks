import { useState } from "react"

function usePrevious() {
  
    const [valNow, setValNow] = useState('')
    const [valBetween, setBetween] = useState('')
    const [valBefore, setValBefore] = useState('')
  

    function updateNow(value) {
        setBetween(valNow)
        setValNow(value)

    }
    function removeNow() {

        setValBefore(valBetween)

    }
    return {valBefore, updateNow ,removeNow}
}

export default usePrevious