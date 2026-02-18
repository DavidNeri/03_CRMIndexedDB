import {frmCliente as form, 
      clienteAgregadoAlert,
      main,
      divFrmNuevoCliente} from "./domElements.js"
import {AdmClientes} from "./admClientes.js"

const opClientes = new AdmClientes()
document.addEventListener('DOMContentLoaded',function(){
      form.addEventListener('submit', async function(e){
            e.preventDefault();
            let operationResultDOMElement

            const cliente = {
                  correo: form.elements["email"].value,
                  nombreCLiente: form.elements["nombre"].value,
                  telefono: form.elements["telefono"].value,
                  empresa: form.elements["empresa"].value
            }

            try {
                  const result = await opClientes.Guardar(cliente)
                  operationResultDOMElement = clienteAgregadoAlert('¡Cliente Agregado/Actualizado!','green');
                  main.insertBefore(operationResultDOMElement, divFrmNuevoCliente)

                  for (let i = 0;  i < form.elements.length; i++) {

                  if ( form.elements[i].type!= 'submit') {
                        form.elements[i].value = ''
                  }
            }
                  
            } catch (error) {

                  operationResultDOMElement = clienteAgregadoAlert(`${error.name}: ${error.message}`,'red');
                  main.insertBefore(operationResultDOMElement, divFrmNuevoCliente)
                  
            }

            setTimeout(()=>{
                  operationResultDOMElement.remove()},
                  3000
            )
            
      })
})

  


