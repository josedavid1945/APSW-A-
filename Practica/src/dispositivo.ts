import  {type Cliente} from "./cliente";

export interface Phone {
    id:number;
    nombre:string;
    marca:string;
    precio:number;
    cliente: Cliente;
}