export const frmCliente = document.getElementById("formulario");
export const clientsTable = document.getElementById("listado-clientes");
export const modEliminarCliente = document.getElementById("modalOverlay");
export const spnCliente = document.getElementById("spanCliente");
export const btnCancelar = document.getElementById("btnCancelar");
export const btnEliminar = document.getElementById("btnConfirmar");
export const main = document.querySelector('main')
export const divFrmNuevoCliente = document.querySelector('div .flex.flex-col.mt-10.items-center')


export function getFilaCliente(idCliente){
    return document.querySelector(`#listado-clientes [data-id="${idCliente}"]`)
}
export function clienteAgregadoAlert (texto,color) {
    const div = document.createElement('div');
    div.className=`flex items-center p-4 mb-4 text-sm text-${color}-800 border border-${color}-300 
    rounded-lg bg-${color}-50 dark:bg-gray-800 dark:text-${color}-400 dark:border-${color}-800 mx-auto w-fit`

    div.setAttribute('role','alert')

    div.innerHTML =`<svg class="shrink-0 inline w-4 h-4 me-3" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 20 20">
    <path d="M10 .5a9.5 9.5 0 1 0 9.5 9.5A9.51 9.51 0 0 0 10 .5ZM9.5 4a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3ZM12 15H8a1 1 0 0 1 0-2h1v-3H8a1 1 0 0 1 0-2h2a1 1 0 0 1 1 1v4h1a1 1 0 0 1 0 2Z"/>
    </svg>
    <span class="sr-only">Info</span>
    <div>
    <span class="font-medium">${texto}</span>
    </div>`

    return div

}
    
    




