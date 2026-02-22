import { useState } from "react"

function useToggle(val) {

    const [value, setValue] = useState(val)

    function toggle() {

        setValue(!value)
    }

    function setTrue() {

        setValue(true)
    }
    function setFalse() {

        setValue(false)
    }

  return { value, toggle, setTrue, setFalse }

}

export default useToggle