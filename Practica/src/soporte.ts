import {type Phone}  from "./dispositivo";
import {type Servicio} from "./servicio"
import {type Tecnico} from "./tecnico";

export interface Soporte {
    id:number;
    fecha:Date;
    precio:number;
    estado:boolean;
    Dispositivo: Phone[]
    servicios: Servicio[];
    tecnico: Tecnico[];
}