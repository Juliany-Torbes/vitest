<!--
    O cartão de uma meta: o nome, a porcentagem, quanto foi gasto,
    a barra de progresso, a situação e, com o botão, os gastos da
    categoria. O abre e fecha vem do composable useAbreFecha.

    As classes do Tailwind moram aqui. Quem usa o cartão escreve só
    <CartaoMeta :meta="meta" />, e a aparência vem junto.
-->
<script setup lang="ts">
import { computed } from 'vue';
import { formatarReais } from '../calculos.ts';
import { useGastosStore } from '../stores/gastos.ts';
import { useAbreFecha } from '../composables/useAbreFecha.ts';
import type { Meta } from '../tipos.ts';

const props = defineProps<{
    meta: Meta;
}>();

const gastosStore = useGastosStore();

// Cada cartão chama o useAbreFecha: cada um tem o seu "aberto".
const { aberto, alternar } = useAbreFecha(false);

const gastosDaCategoria = computed(() =>
    gastosStore.gastos.filter((gasto) => gasto.categoria === props.meta.nome));

function montarTextoDoBotao(estaAberto: boolean, quantidade: number): string {
    if (estaAberto) {
        return 'Esconder gastos';
    }
    return `Ver gastos (${quantidade})`;
}

// montarSituacao({ gasto: 12.5, limite: 15 }) → 'Ainda dá para gastar R$ 2,50'
function montarSituacao(meta: Meta): string {
    if (meta.gasto > meta.limite) {
        return `Passou ${formatarReais(meta.gasto - meta.limite)} do limite`;
    }
    return `Ainda dá para gastar ${formatarReais(meta.limite - meta.gasto)}`;
}

// O nome da classe vai inteiro no código: o Tailwind só cria as
// classes que encontra escritas nos arquivos.
function escolherCorDaBarra(porcentagem: number): string {
    if (porcentagem > 100) {
        return 'bg-red-500';
    }
    if (porcentagem >= 80) {
        return 'bg-amber-400';
    }
    return 'bg-emerald-500';
}

function escolherCorDaSituacao(meta: Meta): string {
    if (meta.gasto > meta.limite) {
        return 'font-bold text-red-700';
    }
    return 'text-gray-600';
}
</script>

<template>
    <section class="rounded-xl border border-gray-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
        <div class="flex items-baseline justify-between">
            <h3 class="m-0 text-lg font-bold">{{ meta.nome }}</h3>
            <p class="m-0 text-sm text-gray-500">{{ Math.round(meta.porcentagem) }}%</p>
        </div>
        <p class="mt-2 mb-0 text-2xl font-bold">{{ formatarReais(meta.gasto) }} <span class="text-base font-normal text-gray-500">de {{ formatarReais(meta.limite) }}</span></p>

        <!-- O trilho cinza e, dentro dele, a barra colorida -->
        <div class="mt-4 h-3 overflow-hidden rounded-full bg-gray-200">
            <div class="h-full rounded-full" :class="escolherCorDaBarra(meta.porcentagem)" :style="{ width: Math.min(meta.porcentagem, 100) + '%' }"></div>
        </div>

        <p class="mt-3 mb-0 text-sm" :class="escolherCorDaSituacao(meta)">{{ montarSituacao(meta) }}</p>

        <!-- Os gastos da categoria, que abrem e fecham -->
        <button type="button" class="mt-4 w-auto cursor-pointer bg-transparent p-0 text-sm font-bold text-emerald-700 hover:bg-transparent hover:underline" @click="alternar">
            {{ montarTextoDoBotao(aberto, gastosDaCategoria.length) }}
        </button>
        <ul v-if="aberto" class="mt-2 mb-0 list-none divide-y divide-gray-100 p-0 text-sm">
            <li v-if="gastosDaCategoria.length === 0" class="py-1.5 text-gray-500">Nenhum gasto nesta categoria.</li>
            <li v-for="gasto in gastosDaCategoria" :key="gasto.id" class="flex justify-between py-1.5">
                <span>{{ gasto.descricao }}</span>
                <span class="tabular-nums">{{ formatarReais(gasto.valor) }}</span>
            </li>
        </ul>
    </section>
</template>
