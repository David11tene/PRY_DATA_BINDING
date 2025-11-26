import { LitElement,html,css } from "lit";

export class HolaMundo extends LitElement{
    nombre = "david rodrigo";
    apellido = "teneguzñay viracocha";
    completo = this.nombre+" "+this.apellido;
    nombreCompleto = `${this.nombre + "" + this.apellido}`
    render(){
        return html `
        
        <p>hola mundo ${this.nombreCompleto}</p>

        `
    }
}

customElements.define('hola-mundo',HolaMundo);