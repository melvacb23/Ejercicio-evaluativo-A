import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Menu from './componentes/Menu'
import Login from './Paginas/Login'
import Register from './Paginas/Register'
import Usuarios from './Paginas/Usuarios'

function App() {
  return (
    <BrowserRouter>
      <Menu></Menu>

      <Routes>
        <Route path="/" element={<Login></Login>}></Route>
        <Route path="/register" element={<Register></Register>}></Route>
        <Route path="/usuarios" element={<Usuarios></Usuarios>}></Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App