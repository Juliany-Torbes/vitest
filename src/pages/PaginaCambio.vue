<!--
    A página Câmbio, no endereço /cambio: quanto os gastos da semana
    valem em dólar.

    Usa duas stores: a dos gastos (o total e o total de cada
    categoria) e a da cotação. O onMounted busca a cotação quando a
    página aparece na tela. O useAgora mostra há quanto tempo a
    cotação chegou. O useOnline (da VueUse) avisa quando a internet
    cai.
-->
<script setup lang="ts">
import { onMounted } from 'vue';
import { storeToRefs } from 'pinia';
import { formatarReais, formatarDolares, montarTextoDoTempo } from '../calculos.ts';
import { CATEGORIAS, useGastosStore } from '../stores/gastos.ts';
import { useCotacaoStore } from '../stores/cotacao.ts';
import { useAgora } from '../composables/useAgora.ts';
import { useOnline } from '@vueuse/core';

const gastosStore = useGastosStore();
const cotacaoStore = useCotacaoStore();
const { total } = storeToRefs(gastosStore);
const { dolar, carregando, erro, atualizadaEm } = storeToRefs(cotacaoStore);

// A hora atual, atualizada a cada segundo, para o "atualizada há...".
const agora = useAgora(1000);

// useOnline (da VueUse): true com internet, false sem. Muda sozinho
// quando a conexão cai ou volta.
const online = useOnline();

// onMounted: roda uma vez, quando a página aparece na tela.
onMounted(() => {
    cotacaoStore.buscarDolar();
});

// O dólar pode ser null (ainda não chegou): aí não dá para converter.
function converterParaDolares(reais: number): number {
    if (dolar.value === null) {
        return 0;
    }
    return reais / dolar.value;
}

// A hora da cotação também pode ser null.
function montarTextoDaAtualizacao(agoraEmMs: number, chegouEm: number | null): string {
    if (chegouEm === null) {
        return '';
    }
    return 'atualizada ' + montarTextoDoTempo(agoraEmMs - chegouEm);
}

function montarTextoDoBotao(estaCarregando: boolean): string {
    if (estaCarregando) {
        return 'Atualizando...';
    }
    return 'Atualizar';
}
</script>

<template>
    <main class="mx-auto max-w-3xl px-5 py-8">
        <div class="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
                <h2 class="m-0 text-2xl font-bold">Câmbio</h2>
                <p class="mt-1 mb-0 text-gray-600">Quanto os gastos da semana valem em dólar.</p>
            </div>
            <button type="button" class="w-auto rounded-lg bg-emerald-700 px-5 py-3 text-base font-bold text-white hover:bg-emerald-800 disabled:cursor-wait disabled:opacity-60" :disabled="carregando || !online" @click="cotacaoStore.buscarDolar">
                {{ montarTextoDoBotao(carregando) }}
            </button>
        </div>

        <!-- Sem internet: o aviso, e o Atualizar desligado -->
        <p v-if="!online" class="mt-6 mb-0 rounded-xl border border-amber-200 bg-amber-50 p-4 text-amber-800">Sem internet: a cotação pode estar desatualizada.</p>

        <!-- Erro: a mensagem e o botão Atualizar, para tentar de novo -->
        <p v-if="erro" class="mt-6 mb-0 rounded-xl border border-red-200 bg-red-50 p-4 text-red-700">{{ erro }}</p>

        <!-- Primeira vez, carregando: blocos cinza que piscam -->
        <div v-else-if="dolar === null" class="mt-6 animate-pulse space-y-4">
            <div class="h-24 rounded-xl bg-gray-200"></div>
            <div class="h-44 rounded-xl bg-gray-200"></div>
        </div>

        <!-- Os valores -->
        <div v-else class="mt-6 space-y-4">
            <div class="grid gap-4 sm:grid-cols-2">
                <div class="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
                    <p class="m-0 text-xs font-bold tracking-wider text-gray-500 uppercase">1 dólar</p>
                    <p class="mt-2 mb-0 text-2xl font-bold">{{ formatarReais(dolar) }}</p>
                    <p class="mt-1 mb-0 text-sm text-gray-500">{{ montarTextoDaAtualizacao(agora, atualizadaEm) }}</p>
                </div>
                <div class="rounded-xl bg-linear-to-br from-emerald-600 to-emerald-800 p-5 text-white shadow-md">
                    <p class="m-0 text-xs font-bold tracking-wider text-emerald-100 uppercase">Gastos da semana</p>
                    <p class="mt-2 mb-0 text-2xl font-bold">{{ formatarDolares(converterParaDolares(total)) }}</p>
                    <p class="mt-1 mb-0 text-sm text-emerald-100">{{ formatarReais(total) }}</p>
                </div>
            </div>

            <ul class="m-0 list-none divide-y divide-gray-200 rounded-xl border border-gray-200 bg-white p-0">
                <li v-for="categoria in CATEGORIAS" :key="categoria.nome" class="flex items-center justify-between px-5 py-3">
                    <span class="font-bold">{{ categoria.nome }}</span>
                    <span class="text-right">
                        <span class="text-sm text-gray-500">{{ formatarReais(gastosStore.calcularTotalDaCategoria(categoria.nome)) }}</span>
                        <strong class="ml-3 tabular-nums">{{ formatarDolares(converterParaDolares(gastosStore.calcularTotalDaCategoria(categoria.nome))) }}</strong>
                    </span>
                </li>
            </ul>
        </div>
    </main>
</template>
