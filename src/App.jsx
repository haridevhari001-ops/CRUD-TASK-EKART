import Home from './pages/Home'
import Cart from './pages/Cart'
import './App.css'

import {Routes,Route} from  'react-router-dom'
import Header from './components/Header'
import Wishlist from './pages/Wishlist'

function App() {

  return (
    <>
    <Header/>
    <Routes>
      <Route path='' element={<Home/>}/>
      <Route path='cart' element={<Cart/>}/>
      <Route path='wishlist' element={<Wishlist/>}/>
    </Routes>
    </>
  )
}

export default App
