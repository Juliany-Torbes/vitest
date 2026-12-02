/* ===========================================================
   A store dos gastos: os dados do app inteiro, com o Pinia.

   O estado vem do composable useLocalStorage, que carrega e salva
   a lista sozinho. Depois, os valores calculados (os getters) e
   as funções que mudam a lista (as ações). No fim, o return diz
   o que as páginas podem usar.
   =========================================================== */
import { computed } from 'vue';
import { defineStore } from 'pinia';
import { calcularTotal } from '../calculos.ts';
import { useLocalStorage } from '../composables/useLocalStorage.ts';
import type { Gasto, Categoria } from '../tipos.ts';

export const ORCAMENTO = 50;

// Cada categoria tem um limite por semana (a soma dá o ORCAMENTO).
export const CATEGORIAS: Categoria[] = [
    { nome: 'Alimentação', limite: 15 },
    { nome: 'Transporte', limite: 15 },
    { nome: 'Lazer', limite: 20 }
];

const CHAVE = 'pra-onde-foi-meu-dinheiro';

// Os gastos de exemplo, para a primeira vez que a página abre.
const GASTOS_DE_EXEMPLO: Gasto[] = [
    { id: 1, descricao: 'lanche', valor: 12.5, categoria: 'Alimentação' },
    { id: 2, descricao: 'ônibus', valor: 4.35, categoria: 'Transporte' },
    { id: 3, descricao: 'cinema', valor: 30, categoria: 'Lazer' }
];


// useGastosStore() devolve a store. O 'gastos' é o nome dela, o
// que aparece na ferramenta de inspeção do Vue.
export const useGastosStore = defineStore('gastos', () => {
    // O estado: a lista de gastos, que já se salva sozinha no
    // localStorage (o composable faz o carregar, o salvar e o watch).
    // O <Gasto[]> diz o tipo: uma lista de gastos.
    const gastos = useLocalStorage<Gasto[]>(CHAVE, GASTOS_DE_EXEMPLO);

    // Os getters: valores calculados a partir do estado, num lugar
    // só. Antes, cada página fazia a sua conta.
    const total = computed(() => calcularTotal(gastos.value));

    // Um getter que precisa de um dado (a categoria) é uma função.
    function calcularTotalDaCategoria(nome: string) {
        const daCategoria = gastos.value.filter(
            (gasto) => gasto.categoria === nome);
        return calcularTotal(daCategoria);
    }

    // As ações: as funções que mudam o estado.
    function adicionarGasto(gasto: Gasto) {
        gastos.value.push(gasto);
    }

    // Uma lista nova, com todos os gastos menos o apagado.
    function apagarGasto(gastoApagado: Gasto) {
        gastos.value = gastos.value.filter((gasto) => gasto.id !== gastoApagado.id);
    }

    function desfazerUltimoGasto() {
        gastos.value.pop();
    }

    // Tudo o que as páginas vão usar. O estado precisa estar aqui
    // inteiro, senão o Pinia não o reconhece.
    return { gastos, total, calcularTotalDaCategoria, adicionarGasto, apagarGasto, desfazerUltimoGasto };
});
