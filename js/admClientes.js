import {stablishConection} from "./CRMDatabaseConection.js";

export class AdmClientes{
    constructor(){
    }

    async eliminarCliente(id){
        const cnn = await stablishConection();

        return new Promise((resolve, reject)=>{
            const tx = cnn.transaction('CRM','readwrite');
            const store = tx.objectStore('CRM');

            const req = store.delete(Number(id))
            req.onsuccess = ()=> resolve(true)
            req.onerror = (e) => reject (e.target.error.message)
        })
    }

  

    async editarCliente(correo){

        const conection = await stablishConection();
        const transaccion = conection.transaction('CRM','readwrite')

        const objStore = transaccion.objectStore('CRM')
        const indexCorreo = objStore.index('correo')

        const request = indexCorreo.get(correo)        
        request.onsuccess = ()=>{

        }
    }

    async Guardar(cliente){                
        const conexion = await stablishConection()
        let request
        let error
        let existente

        if (cliente.idCliente != undefined) {
                try {
                    existente = await this.obtenerCliente(cliente.idCliente)
                } catch (error) {
                    
                }
            }
        
        return new Promise(async (resolve,reject)=>{
            const transaccion = conexion.transaction('CRM','readwrite')
            const store = transaccion.objectStore('CRM')            
            
            try {
                if(existente != undefined && existente != null )
                    request =  store.put(cliente)
                else{
                    request = store.add(cliente)
                }

                if (!request) {
                    reject("No se ejecutó ninguna operacion sobre la base de datos");
                    return;
                }

                request.onsuccess = ()=> resolve(true);
                request.onerror = (e) => reject(e.target.error)
                
            } catch (err) {
                reject("Excepción al guardar: " + err.message);
            }                    
        })
    }

    async listarClientes(){
        const conexion = await stablishConection()

        return new Promise((resolve,reject)=>{
            

            const tx = conexion.transaction('CRM','readonly')
            const store = tx.objectStore('CRM')

            const request = store.getAll();

            request.onsuccess =()=>  resolve(request.result)
            request.onerror = () => reject("Error al obtener el listado de clientes")

        })
    }

    async obtenerCliente(id){
        const conexion = await stablishConection();
        return new Promise((resolve,reject)=>{
            const tx = conexion.transaction('CRM','readwrite')
            const store = tx.objectStore('CRM')

            const request = store.get(id)

            request.onsuccess = ()=> resolve(request.result)
            request.onerror = ()=> reject("No se encontró el cliente")
        })
            
    }
}