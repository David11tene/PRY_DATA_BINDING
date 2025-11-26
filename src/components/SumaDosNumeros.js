import { LitElement,html } from "lit";

export class SumaDosNumeros extends LitElement{

    static properties={
        valor1:{type:Number},
        valor2:{type:Number},
        euler:{type:Number}
    }

    constructor(){
        super();
        this.valor1=4;
        this.valor2=7;
        this.euler= 2.72;
    }

    actualizarValor = (e) => {
        const { name, value } = e.target;

        let n;
        if (value=== 'e') {
            n = this.euler;
        } else {
            n = Number(value);
        }

        if (name === 'valor1') this.valor1 = n;
        else if (name === 'valor2') this.valor2 = n;
    }

    render(){
        const v1 = Number.isNaN(this.valor1) ? null : this.valor1;
        const v2 = Number.isNaN(this.valor2) ? null : this.valor2;
        const suma = (v1 !== null && v2 !== null) ? v1 + v2 : null;
        return html`
        <input type="text" name="valor1" .value=${v1 ?? ''} @input=${this.actualizarValor} /> 
        <input type="text" name="valor2" .value=${v2 ?? ''} @input=${this.actualizarValor} /> 
        <p>${suma === null ? 'dato incorrecto' : `la suma es: ${suma}`}</p>
        `;
    }

}

customElements.define('suma-dos-numeros', SumaDosNumeros);
