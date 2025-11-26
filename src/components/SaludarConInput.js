import { LitElement,html } from "lit";

export class SaludarConInput extends LitElement{

    static properties={
        nombre:{type:String},
        valor1:{type:Number},
        valor2:{type:Number}
    }
    constructor(){
        super();
        this.nombre="david";
    }

    actualizarNombre(e){this.nombre=e.target.value;}
    render(){
        return html `
        <input type="text" .value=${this.nombre} @input=${this.actualizarNombre} "> 
            <p>tu nombre es: ${this.nombre}</p>
        </input>
        <img src="${this.nombre}">
        `;
    }

}
customElements.define('saludar-con-input',SaludarConInput);