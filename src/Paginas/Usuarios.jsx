import { useState } from "react"
import '../Styles/usuarios.css'

function Usuarios(){
    const Usuarios = [
        {id: 1, nombre: 'Melva', correo: 'melva@gmail.com'},
        {id: 2, nombre: 'Tatiana', correo: 'tatiana@gmail.com'},
        {id: 3, nombre: 'Cristian', correo: 'cistian@gmail.com'}

    ]
    return(
        <div className="usuarios">
            <h1>Tabla de usuarios</h1>

            <table border='1'>
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Nombre</th>
                        <th>Correo</th>
                    </tr>
                </thead>

                <tbody>
                    {Usuarios.map((usuario) =>(
                        <tr key={usuario.id}>
                            <td>{usuario.id}</td>
                            <td>{usuario.nombre}</td>
                            <td>{usuario.correo}</td>
                        </tr>
                    ))}

                    
                </tbody>

            </table>

        </div>
    )
}
export default Usuarios