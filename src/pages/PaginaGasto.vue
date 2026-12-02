<!--
    A página de um gasto, no endereço /gasto/3 (ou /gasto/7...).

    A rota é /gasto/:id. O :id é um pedaço do endereço que muda,
    e o useRoute() o entrega em route.params.id. Com ele, a página
    procura o gasto na lista.

    Dá para chegar aqui por dois caminhos: pela tabela do histórico
    ou pelo maior e menor gasto do resumo. Por isso o Voltar usa o
    router.back(): ele volta para onde a pessoa estava.

    Apagar pede confirmação, com o mesmo ModalConfirmacao do
    Histórico.
-->
<script setup lang="ts">
import { ref, computed } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { formatarReais, calcularPorcentagem } from '../calculos.ts';
import CartaoPainel from '../components/CartaoPainel.vue';
import ModalConfirmacao from '../components/ModalConfirmacao.vue';
import { useGastosStore } from '../stores/gastos.ts';

// useRoute(): o endereço atual. useRouter(): o router, para mudar de página.
const route = useRoute();
const router = useRouter();
const gastosStore = useGastosStore();

// O :id chega como texto ('3'), e o id dos gastos é número (3).
// O find devolve o primeiro gasto que passa no teste, ou undefined.
const gasto = computed(() =>
    gastosStore.gastos.find((cadaGasto) => cadaGasto.id === Number(route.params.id)));

// O gasto pode não existir (um endereço com um id que não está na
// lista): aí a porcentagem é 0.
const porcentagem = computed(() => {
    if (gasto.value === undefined) {
        return 0;
    }
    return calcularPorcentagem(gasto.value.valor, gastosStore.total);
});

// O mesmo modal do Histórico, com outra mensagem.
const modalAberto = ref(false);

function voltarPagina() {
    router.back();
}

function pedirParaApagar() {
    modalAberto.value = true;
}

// O replace TROCA a página atual no histórico do navegador, em vez de
// empilhar uma nova. Assim, o voltar não cai na página de um gasto
// que não existe mais.
function apagarEsteGasto() {
    modalAberto.value = false;
    if (gasto.value !== undefined) {
        gastosStore.apagarGasto(gasto.value);
    }
    router.replace('/historico');
}
</script>

<template>
    <main class="painel">

        <CartaoPainel v-if="gasto" titulo="Detalhes do gasto" class="detalhe-cartao" :data-categoria="gasto.categoria">
            <p class="detalhe-descricao">{{ gasto.descricao }}</p>
            <p class="detalhe-valor">{{ formatarReais(gasto.valor) }}</p>
            <p><span class="etiqueta">{{ gasto.categoria }}</span></p>
            <p>{{ Math.round(porcentagem) }}% de tudo o que foi gasto.</p>

            <template #rodape>
                <button type="button" class="botao-voltar" @click="voltarPagina">Voltar</button>
                <button type="button" class="botao-apagar-gasto" @click="pedirParaApagar">Apagar este gasto</button>
            </template>
        </CartaoPainel>

        <!-- Um endereço com um id que não existe: /gasto/999 -->
        <CartaoPainel v-else titulo="Gasto não encontrado" class="detalhe-cartao">
            <p>Esse gasto não existe, ou já foi apagado.</p>

            <template #rodape>
                <RouterLink to="/historico" class="botao-voltar">Ir para o histórico</RouterLink>
            </template>
        </CartaoPainel>

        <ModalConfirmacao v-model="modalAberto" titulo="Apagar este gasto?">
            <p class="m-0">Depois de apagar, você volta para o histórico.</p>

            <template #botoes>
                <button type="button" class="w-auto cursor-pointer rounded-lg border-0 bg-red-700 px-4 py-2 text-base font-bold text-white hover:bg-red-800" @click="apagarEsteGasto">Apagar</button>
            </template>
        </ModalConfirmacao>

    </main>
</template>
