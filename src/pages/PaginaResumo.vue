<!--
    A página Resumo, no endereço /.
    O resumo e o gráfico. (O formulário foi para a página Novo gasto.)
    O maior e o menor gasto são links para a página de cada um.
    O botão Copiar resumo usa o useClipboard, da VueUse.
-->
<script setup lang="ts">
import { computed } from 'vue';
import { storeToRefs } from 'pinia';
import { useClipboard } from '@vueuse/core';
import {
    formatarReais,
    calcularMedia,
    montarTextoDoGasto,
    montarMensagemDoOrcamento,
    passouDoOrcamento,
    calcularMaiorGasto,
    calcularMenorGasto
} from '../calculos.ts';
import IndicadorResumo from '../components/IndicadorResumo.vue';
import GraficoCategorias from '../components/GraficoCategorias.vue';
import CartaoPainel from '../components/CartaoPainel.vue';
import { ORCAMENTO, CATEGORIAS, useGastosStore } from '../stores/gastos.ts';
import type { Gasto } from '../tipos.ts';

const gastosStore = useGastosStore();

// storeToRefs tira o estado e os getters da store sem perder a
// reatividade. Eles voltam a ser refs: no script, com .value.
const { gastos, total } = storeToRefs(gastosStore);

const media = computed(() => calcularMedia(total.value, gastos.value.length));
const estourou = computed(() => passouDoOrcamento(total.value, ORCAMENTO));
const mensagemDoOrcamento = computed(() => montarMensagemDoOrcamento(ORCAMENTO - total.value));

// O maior e o menor viram texto aqui, para o indicador só mostrar.
// O maior e o menor gasto: undefined se a lista estiver vazia.
const maior = computed(() => calcularMaiorGasto(gastos.value));
const menor = computed(() => calcularMenorGasto(gastos.value));

const textoDoMaior = computed(() => {
    if (maior.value === undefined) {
        return '—';
    }
    return montarTextoDoGasto(maior.value);
});
const textoDoMenor = computed(() => {
    if (menor.value === undefined) {
        return '—';
    }
    return montarTextoDoGasto(menor.value);
});

// O maior e o menor também levam para a página do gasto.
const destinoDoMaior = computed(() => montarDestinoDoGasto(maior.value));
const destinoDoMenor = computed(() => montarDestinoDoGasto(menor.value));

// useClipboard (da VueUse): copy copia um texto, e copied fica
// true por um instante (1,5 segundo) depois de copiar.
const { copy, copied } = useClipboard();

function copiarResumo() {
    copy(`Gastei ${formatarReais(total.value)} esta semana, em ${gastos.value.length} gastos. Orçamento: ${formatarReais(ORCAMENTO)}.`);
}

function montarTextoDoBotaoCopiar(copiou: boolean): string {
    if (copiou) {
        return 'Copiado!';
    }
    return 'Copiar resumo';
}

// Sem gastos, não tem para onde ir: o indicador fica sem link.
function montarDestinoDoGasto(gasto: Gasto | undefined): string {
    if (gasto === undefined) {
        return '';
    }
    return `/gasto/${gasto.id}`;
}
</script>

<template>
    <main class="painel">

        <CartaoPainel titulo="Resumo" class="resumo">
            <div class="indicadores">
                <IndicadorResumo rotulo="Total gasto" :valor="formatarReais(total)" :estourado="estourou" />
                <IndicadorResumo rotulo="Gastos registrados" :valor="gastos.length" />
                <IndicadorResumo rotulo="Média por gasto" :valor="formatarReais(media)" />
                <IndicadorResumo rotulo="Maior gasto" :valor="textoDoMaior" :destino="destinoDoMaior" />
                <IndicadorResumo rotulo="Menor gasto" :valor="textoDoMenor" :destino="destinoDoMenor" />
            </div>

            <div class="orcamento">
                <span class="rotulo">Orçamento da semana: {{ formatarReais(ORCAMENTO) }}</span>
                <strong class="restante" :class="{ estourado: estourou }">{{ mensagemDoOrcamento }}</strong>
            </div>

            <button type="button" class="mt-3 w-auto px-5" @click="copiarResumo">{{ montarTextoDoBotaoCopiar(copied) }}</button>
        </CartaoPainel>

        <CartaoPainel titulo="Por categoria" class="categorias-cartao">
            <GraficoCategorias :gastos="gastos" :categorias="CATEGORIAS" />
        </CartaoPainel>

    </main>
</template>
