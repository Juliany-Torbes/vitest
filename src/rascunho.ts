/* ===========================================================
   O rascunho do gasto que está sendo preenchido.

   O Novo gasto virou três páginas: descrição e valor, categoria
   e confirmação. As três precisam do mesmo gasto pela metade,
   então ele mora num módulo. (Um módulo simples continua valendo
   para dados pequenos como este; a lista de gastos foi para o Pinia.)

   Ele não é salvo no localStorage: recarregou, o rascunho some.
   =========================================================== */
import { ref } from 'vue';

// O gasto pela metade. O valor começa como texto vazio ('') e vira
// número quando a pessoa digita no campo.
interface Rascunho {
    descricao: string;
    valor: number | string;
    categoria: string;
}

function criarRascunhoVazio(): Rascunho {
    return { descricao: '', valor: '', categoria: '' };
}

export const rascunho = ref(criarRascunhoVazio());

export function limparRascunho() {
    rascunho.value = criarRascunhoVazio();
}
