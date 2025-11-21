import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Todos from './components/Todos'
import Todo from './components/todo'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div>
     <Todos></Todos> 
     <Todo></Todo>
    </div>
  )
}

export default App
