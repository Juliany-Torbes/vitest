/* ===========================================================
   useLocalStorage: um ref que se salva sozinho no localStorage.

   É um composable: uma função que usa os recursos do Vue (aqui,
   ref e watch) e devolve algo reativo. Quem chama recebe um ref
   comum; a diferença é que ele já começa com o valor salvo, e
   toda mudança nele é salva.

   useLocalStorage('chave', valorInicial) → um ref

   O <T> é um tipo genérico: "qualquer tipo, que quem chama
   escolhe". Com uma lista de gastos, T é Gasto[]; com um texto,
   T é string. O ref devolvido tem o mesmo tipo do valor inicial.
   =========================================================== */
import { ref, watch } from 'vue';

// O valor salvo na chave, ou o valor inicial se ainda não houver.
function lerDoLocalStorage<T>(chave: string, valorInicial: T): T {
    const salvo = localStorage.getItem(chave);
    if (salvo === null) {
        return structuredClone(valorInicial);
    }
    return JSON.parse(salvo);
}

export function useLocalStorage<T>(chave: string, valorInicial: T) {
    const valor = ref(lerDoLocalStorage(chave, valorInicial));

    // Toda mudança é salva (o deep: true vale também para listas e objetos).
    watch(valor, (novoValor) => {
        localStorage.setItem(chave, JSON.stringify(novoValor));
    }, { deep: true });

    return valor;
}
