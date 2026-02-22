import { useState } from "react"

function useInput(val) {

    const [input, setInput] = useState(val)
    function onchange(text) {

        setInput(text)
    }
    function setValue() {

        setInput(val)
    }
    function resetT() {

        setInput("")
    }

  return {input, onchange, setValue, resetT}
}

export default useInput