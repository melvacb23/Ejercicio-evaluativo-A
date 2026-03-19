import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import '../Styles/Register.css'

function Register(){

    const [nombre,setNombre]=useState("")
    const [correo,setCorreo]=useState("")
    const [password,setPassword]=useState("")

    const navigate = useNavigate()

    const registrar=(e)=>{
        e.preventDefault()

        navigate("/usuarios")
    }

    return(
        <div className='register'>

            <h1>Register</h1>

            <form onSubmit={registrar}>

                <input
                type="text"
                placeholder="Ingrese su nombre"
                value={nombre}
                onChange={(e)=>setNombre(e.target.value)}
                />

                <input
                type="email"
                placeholder="Ingrese su correo"
                value={correo}
                onChange={(e)=>setCorreo(e.target.value)}
                />

                <input
                type="password"
                placeholder="Ingrese su contraseña"
                value={password}
                onChange={(e)=>setPassword(e.target.value)}
                />

                <button>Registrar</button>

            </form>

        </div>
    )
}

export default Register