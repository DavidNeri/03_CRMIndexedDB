import { frmCliente } from "./domElements.js";
import {AdmClientes} from "./admClientes.js"

const params = new URLSearchParams(window.location.search);
const idCliente = params.get('id')

document.addEventListener('DOMContentLoaded', async function(){   
    const admClientes = new AdmClientes();
    const cliente = await admClientes.obtenerCliente(Number(idCliente))

    try{        
        frmCliente.elements['nombre'].value = cliente.nombreCLiente
        frmCliente.elements['email'].value = cliente.correo
        frmCliente.elements['telefono'].value = cliente.telefono
        frmCliente.elements['empresa'].value = cliente.empresa  

    }catch(error){
        alert(`Error: ${error}`)
    }

    frmCliente.addEventListener('submit', async (e)=>{
        e.preventDefault()        
        cliente.nombreCLiente = frmCliente.elements['nombre'].value
        cliente.correo = frmCliente.elements['email'].value
        cliente.telefono = frmCliente.elements['telefono'].value
        cliente.empresa = frmCliente.elements['empresa'].value

        const result = await admClientes.Guardar(cliente)

        if (result != true) {
            alert(result)
        }
        
    })



})