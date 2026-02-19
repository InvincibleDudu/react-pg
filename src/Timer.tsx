import { type ChangeEvent, useEffect, useRef, useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
import './App.css'

function App() {
   const [time, setTime] = useState('')
   const timer = useRef(0)
   const [timeLeft, setTimeLeft] = useState(0)
   const [paused, setPaused] = useState(false)
   // const fetchData = () => {console.log('fetch')}

   useEffect(() => {
   //    fetchData()
   }, [])

   function changeTime (e: ChangeEvent<HTMLInputElement>) {
      setTime(e.target.value)
   }

   function startTimer (seconds = parseInt(time) * 60) {
      // let seconds = time * 60
      console.log(seconds)
      setTimeLeft(seconds)
      timer.current = setInterval(() => {
         seconds--
         setTimeLeft(prev => prev - 1)
      }, 1000)
   }

   function pauseTime () {
      if (paused) {
         startTimer(timeLeft)
         setPaused(false)
         return
      }
      clearInterval(timer.current)
      setPaused(true)
   }

   return (
      <div>
         <input onInput={changeTime} />
         <button onClick={() => startTimer()}>
            确定
         </button>
         <button onClick={pauseTime}>{paused ? '继续' : '暂停'}</button>
         {Math.floor(timeLeft / 60)}:{timeLeft % 60}
      </div>
         // 确定 暂停
   )
}

export default App
