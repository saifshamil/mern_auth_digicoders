import { BrowserRouter as Router,Routes,Route} from 'react-router-dom'
import './App.css'
import Signup from './pages/Signup'
import Login from './pages/Login'
import Profile from './pages/Profile'
import Products from './pages/Products'

function App() {


  return (
    <>
   <Router>
    <Routes>
      <Route path='/' element={<Signup/>}/>
      <Route path='/login' element={<Login/>}/>
      <Route path='/profile' element={<Profile/>}/>
      <Route path='/products' element={<Products/>}/>
    </Routes>
   </Router>
    </>
  )
}

export default App
