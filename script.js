const obterElemento = (e) => document.querySelector(e);
const obterValor = () => parseFloat(obterElemento("#valor").value);
const resetarInput = () => obterElemento("#valor").value = "";
const mostrarResultado = (resultado) => obterElemento("#resultado").innerText = resultado;

class Parquimetro {
    #valor = 0;
    #tabelaValores = [
        {valor: 1.0, tempo: 30},
        {valor: 1.75, tempo: 60},
        {valor: 3.0, tempo: 120},
    ];
    #resultado = "Valor insuficiente";
    #pago = 0.00;
    #troco = 0.00;
    #tempo = 0;

    constructor() { }

    obterResultado() {
        return this.#resultado;
    }

    inserirValor(valor) {
        if (valor < 1) {
            this.#resultado = "Valor insuficiente";
        } else {
            this.#calcularTempo(valor);
            this.#calcularTroco(valor);
            this.#resultado = `Você adquiriu ${this.#tempo} minutos, o seu troco é de R$ ${this.#troco}.`;
        }
    }

    #calcularTempo(valorInserido) {
        // Itera do fim ao inicio a tabela de valores
        for (let i = this.#tabelaValores.length - 1; i >= 0; i--) {
            const valorTabela = this.#tabelaValores[i];
            if (valorInserido >= valorTabela.valor) {
                this.#pago = valorTabela.valor;
                this.#tempo = valorTabela.tempo;
                break;
            }
        }
    }

    #calcularTroco(valorInserido) {
        this.#troco = (valorInserido - this.#pago).toFixed(2);
    }
}

const parquimetro = new Parquimetro();

obterElemento("form").addEventListener("submit", (event) => {
    event.preventDefault();
    const valor = obterValor();
    parquimetro.inserirValor(valor);
    mostrarResultado(parquimetro.obterResultado());
    resetarInput();
});
