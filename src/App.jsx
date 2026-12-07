
import { Route, Routes } from 'react-router-dom'
import './App.css'
import Add from './pages/Add'
import Display from './pages/Display'
import Search from './pages/Search'
import Header from './component/Header'

function App() {


  return (
    <>
    <Header/>
   <Routes>
    <Route path='/' element={<Add/>} />
     <Route path='/display' element={<Display/>} />
      <Route path='/search' element={<Search/>} />

   </Routes>
    </>
  )
}

export default App
