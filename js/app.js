import {clientsTable as CuerpoTablaClientes,
    modEliminarCliente,
    spnCliente,
    btnCancelar,
    btnEliminar,
    getFilaCliente} from "./domElements.js";

import {AdmClientes} from "./admClientes.js";


document.addEventListener("DOMContentLoaded", async function(){

    const OpClientes = new AdmClientes()
    const listadoClientes = await OpClientes.listarClientes()
    mostrarClientes(listadoClientes)    

    btnCancelar.addEventListener("click",function(e){
        e.preventDefault();
        modEliminarCliente.classList.add('hidden')
    })

    btnEliminar.addEventListener('click', async function(e){
        e.preventDefault();
        const result = await OpClientes.eliminarCliente(spnCliente.dataset.id);

        if(result!=true){
            alert(`Error: ${result}`)
        }

        modEliminarCliente.classList.add('hidden')
        const filaEliminada = getFilaCliente(spnCliente.dataset.id)
        while (filaEliminada.firstElementChild) {
            filaEliminada.removeChild(filaEliminada.firstElementChild)
        }

        const celdaFilaEliminada = document.createElement("td")
        filaEliminada.appendChild(celdaFilaEliminada)
        celdaFilaEliminada.setAttribute('colspan','4')
        
        celdaFilaEliminada.className="bg-red-500"
        celdaFilaEliminada.textContent = "registro eliminado"
        celdaFilaEliminada.style.textAlign = "center"

        const listadoClientes = await OpClientes.listarClientes();

        setTimeout(()=>{
            limpiarGrillaClientes(CuerpoTablaClientes)
            mostrarClientes(listadoClientes)
        },1000)   

    })

})

function mostrarClientes(listadoClientes){
    let numeroFila = 1
    listadoClientes.forEach(cliente => {

        const colName = document.createElement('td')
        colName.innerHTML = `<span style="font-weight: Bold">${cliente.nombreCLiente}</span><br>${cliente.correo}`

        const colTel = document.createElement('td')
        colTel.textContent = cliente.telefono

        const colCompany = document.createElement('td')
        colCompany.textContent = cliente.empresa        

        const hrefEditar = document.createElement("a")
        hrefEditar.textContent = "Editar"
        hrefEditar.href="#"
        hrefEditar.className ="text-blue-600"

        const hrefEliminar = document.createElement("a")
        hrefEliminar.href="#"
        hrefEliminar.textContent="Eliminar"
        hrefEliminar.className="text-red-600"

        const colAcciones  = document.createElement('td')
        colAcciones.className= "flex flex-col"
        colAcciones.appendChild(hrefEditar)
        colAcciones.appendChild(hrefEliminar)        

        const fila = document.createElement('tr')
        fila.dataset.id = cliente.idCliente
        fila.classList.add("border-2","border-solid","border-white", "rounded-xl") 

        if (numeroFila % 2 == 0) {
            fila.classList.add("bg-teal-100")
        }

        fila.appendChild(colCompany)
        fila.insertBefore(colTel,colCompany)
        fila.insertBefore(colName,colTel)
        fila.appendChild(colAcciones)

        if(CuerpoTablaClientes != null){
            CuerpoTablaClientes.appendChild(fila)
        }

        numeroFila += 1

        hrefEditar.onclick = (e)=>{
            e.preventDefault();      
            window.location.href = `editar-cliente.html?id=${cliente.idCliente}`            
        }

        hrefEliminar.onclick = (e)=>{
            e.preventDefault();
            spnCliente.textContent = cliente.nombreCLiente
            spnCliente.dataset.id = cliente.idCliente
            modEliminarCliente.classList.remove("hidden")
        }
    
});

}

function limpiarGrillaClientes(nodoPadre){
    while(nodoPadre.firstElementChild){
        nodoPadre.removeChild(nodoPadre.firstElementChild);
    }
}