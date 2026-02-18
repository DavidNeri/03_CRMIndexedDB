    export function stablishConection(){
        return new Promise((resolve,reject)=>{

        const dbConection = indexedDB.open('CRMDatabase',1)

        dbConection.onerror = ()=> reject('Error al conectarse a al base de datos')

        dbConection.onsuccess = ()=> resolve(dbConection.result)

        dbConection.onupgradeneeded = () =>{
            const CRMDatabase = dbConection.result

            const CRM = CRMDatabase.createObjectStore('CRM',{keyPath: 'idCliente', autoIncrement: true})

            CRM.createIndex('correo', 'correo',{unique: true})
            CRM.createIndex('ix_nombrecliente', 'nombreCLiente',{unique: false})
            CRM.createIndex('telefono', 'telefono',{unique: false})
            CRM.createIndex('empresa', 'empresa',{unique: false})                       
        }

        })

    }
