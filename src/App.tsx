import {useEffect, useState} from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
import './App.css'

function App() {
   const [count, setCount] = useState(0)

   // const fetchData = () => {console.log('fetch')}

   useEffect(() => {
   //    fetchData()
   }, [])

   return (
      <button onClick={() => setCount(count + 1)}>
         Click
         {count}
      </button>
   )
}

export default App
