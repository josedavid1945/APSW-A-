import  {type Phone} from "./dispositivo";

export interface Cliente {
    idCliente: number  ;
    nombre: string;
    apellido: string;
    phone?: Phone[];
}
export interface Banco {

}