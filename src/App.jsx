import { useEffect, useState } from 'react'
import './App.css'
import useToggle from './hooks/Toggle/useToggle'
import useNumber from './hooks/Number/useNumber'
import useNumberStep from './hooks/Number/useNumberStep'
import useInput from './hooks/Input/useInput'
import useLocalStorageState from './hooks/localStorage/useLocalStorage'
import useSissionStorageState from './hooks/sessionStorage/useSissionStorage'
import usePrevious from './hooks/Previous/usePrevious'

function App() {

  const [onesSec, setOnesSec] = useState(0)
  const [tensSec, setTensSec] = useState(0)
  const [onesHo, setOnesHo] = useState(0)
  const [tensHo, setTensHo] = useState(0)

  useEffect(() => {

    setTimeout(() => {
      if (onesSec === 9) {
        setOnesSec(0)
      } else {
      
        setOnesSec(prev => prev + 1)
      }
      }, 1000)
  }, [onesSec])

  useEffect(() => {

    setTimeout(() => {

      if (tensSec === 5) {

        setTensSec(0)
        
      } else {
        setTensSec(prev => prev + 1)
      }
    }, 10000)
  }, [tensSec])
  const {value, toggle, setTrue, setFalse} = useToggle(true)
  const {number, inc, dec, reset} = useNumber(10)
  const {numbers, incr, decr, reset0} = useNumberStep(10, 1111)
  const {input, onchange, setValue, resetT} = useInput('abc')
  const {valueloc, setVal, remove} = useLocalStorageState('value', 'abcde')
  const {valueSes, setValSe, removeSe} = useSissionStorageState('value', 'abcde')
  const {valBefore, updateNow,removeNow} = usePrevious()

  return (
    <>
    <div>clock {tensHo}{onesHo}:{tensSec}{onesSec}</div>
      <div>
        <h1>Toggle: {String(value)}</h1>
        <button onClick={toggle}>toggle</button>
        <button onClick={setTrue}>Set True</button>
        <button onClick={setFalse}>Set False</button>
      </div>
      <div>------------------------------------------------------------------</div>

      <div>
        <h1>Number: {String(number)}</h1>
        <button onClick={inc}> + 1</button>
        <button onClick={dec}> - 1</button>
        <button onClick={reset}>reset</button>
      </div>
      <div>------------------------------------------------------------------</div>

      <div>
        <h1>Number: {numbers}</h1>
        <button onClick={incr}>+ step</button>
        <button onClick={decr}>- step</button>
        <button onClick={reset0}>reset</button>
      </div>
      <div>------------------------------------------------------------------</div>
      <div>
        <h1>Value: {input}</h1>
        <input type="text" onChange={(e) => onchange(e.target.value)} />
        <button onClick={setValue}>Set Value</button>
        <button onClick={resetT}>reset</button>
      </div>
      <div>------------------------------------------------------------------</div>
      <div>
        <h1>Value: {input}</h1>
        <textarea id='text' onChange={(e) => onchange(e.target.value)} ></textarea>
        <button onClick={setValue}>Set Value</button>
        <button onClick={resetT}>reset</button>
      </div>
      <div>------------------------------------------------------------------</div>
      <div>
        <h1>Value: {valueloc}</h1>
        <input type="text" onChange={e => setVal(e.target.value)} />
        <button onClick={remove}>remove</button>
      </div> 
      <div>------------------------------------------------------------------</div>
      <div>
        <h1>Value: {valueSes}</h1>
        <input type="text" onChange={e => setValSe(e.target.value)} />
        <button onClick={removeSe}>remove</button>
      </div>
      <div>------------------------------------------------------------------</div>
      <h1>Value: {valBefore}</h1>
      <input type="text" onChange={e => updateNow(e.target.value)} />
      <button onClick={removeNow}>remove</button>
      <div>------------------------------------------------------------------</div>
          

    </>
  )
}

export default App
