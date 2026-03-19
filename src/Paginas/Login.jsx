import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import '../Styles/Login.css'

function Login(){

    const [correo,setCorreo]=useState("")
    const [password,setPassword]=useState("")

    const navigate = useNavigate()

    const ingresar=(e)=>{
        e.preventDefault()

        navigate("/usuarios")
    }

    return(
        <div className='login'>

            <h1>Login</h1>

            <form onSubmit={ingresar}>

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

                <button>Ingresar</button>

            </form>

        </div>
    )
}

export default Login