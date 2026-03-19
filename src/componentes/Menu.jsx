import { Link } from 'react-router-dom'
import '../Styles/Menu.css'

function Menu() {
  return (
    <nav className='menu'>
      <Link to="/">Login</Link>
      <Link to="/register">Register</Link>
      <Link to="/usuarios">Usuarios</Link>
    </nav>
  )
}

export default Menu