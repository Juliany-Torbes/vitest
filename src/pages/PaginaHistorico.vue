<!--
    A página Histórico, no endereço /historico.
    O filtro, a tabela e o desfazer. Apagar pede confirmação, num
    modal.
-->
<script setup lang="ts">
import { ref, computed } from 'vue';
import { storeToRefs } from 'pinia';
import { formatarReais, calcularTotal, montarTextoDoFiltro, passaNoFiltro } from '../calculos.ts';
import LinhaGasto from '../components/LinhaGasto.vue';
import CartaoPainel from '../components/CartaoPainel.vue';
import ModalConfirmacao from '../components/ModalConfirmacao.vue';
import { useGastosStore } from '../stores/gastos.ts';
import { useLocalStorage } from '../composables/useLocalStorage.ts';
import type { Gasto } from '../tipos.ts';

const gastosStore = useGastosStore();

// O estado sai com storeToRefs, para continuar reativo.
const { gastos } = storeToRefs(gastosStore);

// As ações são funções: saem direto da store, sem storeToRefs.
const { apagarGasto, desfazerUltimoGasto } = gastosStore;

// A categoria escolhida no filtro, ligada com v-model. Com o
// useLocalStorage, o filtro é lembrado ao recarregar a página.
const categoriaEscolhida = useLocalStorage('filtro-historico', 'Todas');

// Os gastos que aparecem na tabela.
const mostrados = computed(() =>
    gastos.value.filter((gasto) => passaNoFiltro(gasto, categoriaEscolhida.value)));

// O modal: se está aberto, e qual gasto vai ser apagado.
const modalAberto = ref(false);
// Um gasto, ou null enquanto ninguém clicou no X.
const gastoEscolhido = ref<Gasto | null>(null);

// O X de uma linha não apaga mais: guarda o gasto e abre o modal.
function pedirParaApagar(gasto: Gasto) {
    gastoEscolhido.value = gasto;
    modalAberto.value = true;
}

// Fechar pelo Cancelar, pelo fundo ou pelo Esc é com o próprio
// modal (o v-model muda o modalAberto). O Apagar é nosso: vai no
// slot "botoes" do modal.
function apagarEscolhido() {
    // O TypeScript não deixa passar um possível null para o apagarGasto.
    if (gastoEscolhido.value !== null) {
        apagarGasto(gastoEscolhido.value);
    }
    modalAberto.value = false;
}
</script>

<template>
    <main class="painel">

        <CartaoPainel titulo="Histórico" class="historico-cartao">
            <p class="filtro">
                <label for="filtro">Mostrar</label>
                <select id="filtro" class="campo-filtro" v-model="categoriaEscolhida">
                    <option value="Todas">Todas as categorias</option>
                    <option value="Alimentação">Só Alimentação</option>
                    <option value="Transporte">Só Transporte</option>
                    <option value="Lazer">Só Lazer</option>
                </select>
            </p>
            <table class="tabela-historico">
                <caption class="legenda-historico">{{ montarTextoDoFiltro(mostrados.length, gastos.length) }}</caption>
                <thead>
                    <tr>
                        <th>#</th>
                        <th>Descrição</th>
                        <th>Categoria</th>
                        <th>Valor</th>
                        <th>Apagar</th>
                    </tr>
                </thead>
                <tbody class="historico">
                    <LinhaGasto
                        v-for="(gasto, posicao) in mostrados"
                        :key="gasto.id"
                        :gasto="gasto"
                        :numero="posicao + 1"
                        @apagar="pedirParaApagar"
                    />
                </tbody>
                <tfoot>
                    <tr>
                        <th colspan="3">Total</th>
                        <td class="total-rodape">{{ formatarReais(calcularTotal(mostrados)) }}</td>
                        <td></td>
                    </tr>
                </tfoot>
            </table>

            <!-- O botão vai para o rodapé do cartão -->
            <template #rodape>
                <button type="button" class="botao-desfazer" :disabled="gastos.length === 0" @click="desfazerUltimoGasto">Desfazer último gasto</button>
            </template>
        </CartaoPainel>

        <ModalConfirmacao v-model="modalAberto" titulo="Apagar este gasto?">
            <p v-if="gastoEscolhido" class="m-0">O gasto <strong>{{ gastoEscolhido.descricao }}</strong>, de {{ formatarReais(gastoEscolhido.valor) }}, vai sumir do histórico.</p>

            <template #botoes>
                <button type="button" class="w-auto cursor-pointer rounded-lg border-0 bg-red-700 px-4 py-2 text-base font-bold text-white hover:bg-red-800" @click="apagarEscolhido">Apagar</button>
            </template>
        </ModalConfirmacao>

    </main>
</template>
