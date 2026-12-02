/* ===========================================================
   A store da cotação do dólar.

   Os dados vêm de uma API pública (AwesomeAPI). A store guarda o
   valor, se está carregando e se deu erro: assim, quem sai da
   página Câmbio e volta encontra o último valor, e qualquer outra
   página pode usar a cotação.
   =========================================================== */
import { ref } from 'vue';
import { defineStore } from 'pinia';

const ENDERECO = 'https://economia.awesomeapi.com.br/json/last/USD-BRL';

export const useCotacaoStore = defineStore('cotacao', () => {
    // Quantos reais vale 1 dólar. null: ainda não buscamos.
    // O <number | null>: um número ou null (o | quer dizer "ou").
    const dolar = ref<number | null>(null);
    const carregando = ref(false);
    const erro = ref('');
    // Quando a cotação chegou (em milissegundos, como o Date.now()).
    const atualizadaEm = ref<number | null>(null);

    // Uma ação pode ser assíncrona: espera a resposta da API e
    // guarda o resultado no estado.
    async function buscarDolar() {
        carregando.value = true;
        erro.value = '';
        try {
            const resposta = await fetch(ENDERECO);
            if (!resposta.ok) {
                throw new Error('a API respondeu com erro');
            }
            const dados = await resposta.json();
            dolar.value = Number(dados.USDBRL.bid);
            atualizadaEm.value = Date.now();
        } catch {
            erro.value = 'Não foi possível buscar a cotação agora. Confira a internet e tente de novo.';
        }
        carregando.value = false;
    }

    return { dolar, carregando, erro, atualizadaEm, buscarDolar };
});
