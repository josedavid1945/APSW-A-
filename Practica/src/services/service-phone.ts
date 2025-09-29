
import  {type Cliente} from "../cliente";
import { type Phone } from "../dispositivo";
const dispositivos:Phone[]= []

export class Dispositivo{
    public dispositivo:Phone | null =null 
    constructor(){
    }
    create(i:number, nomb:string, marc:string, prec:number,Client:Cliente){
        const nuevoTelefono: Phone ={
            id: i,
            nombre:nomb,
            marca: marc,
            precio: prec,
            cliente:Client
        }
        this.dispositivo= nuevoTelefono;
        dispositivos.push(this.dispositivo)
        
    }
    modificar (element:Phone){
        let phoneModificado= dispositivos.find((elemento)=> elemento.id===element.id)
        if (!phoneModificado) {
            throw new Error("no hay");
        }
        dispositivos.splice
        return phoneModificado= element;

        
    }
    eliminar(elementId:number):void{
        let phoneModificado= dispositivos.find((elemento)=> elemento.id===elementId)
        if (!phoneModificado) {
            throw new Error("no hay");
        }
        for (let i = 0; i < dispositivos.length; i++) {
            let telefonoEliminar= dispositivos[i];
            if (telefonoEliminar?.id=== elementId) {
                dispositivos.splice(i,1)
                return console.log("eliminacion exitosa")
            }
            
        }
    }
}
