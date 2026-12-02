<!--
    A página Metas, no endereço /metas.
    O cartão virou um componente, o CartaoMeta: a página fica só
    com o título, o botão e a grade.
-->
<script setup lang="ts">
import { computed } from 'vue';
import { calcularPorcentagem } from '../calculos.ts';
import CartaoMeta from '../components/CartaoMeta.vue';
import { CATEGORIAS, useGastosStore } from '../stores/gastos.ts';
import type { Categoria, Meta } from '../tipos.ts';

const gastosStore = useGastosStore();

// Uma meta para cada categoria: o limite, quanto já foi gasto e a porcentagem.
const metas = computed(() => CATEGORIAS.map((categoria) => montarMeta(categoria)));

function montarMeta(categoria: Categoria): Meta {
    // O total da categoria vem pronto da store.
    const gasto = gastosStore.calcularTotalDaCategoria(categoria.nome);
    return {
        nome: categoria.nome,
        limite: categoria.limite,
        gasto: gasto,
        porcentagem: calcularPorcentagem(gasto, categoria.limite)
    };
}
</script>

<template>
    <main class="mx-auto max-w-5xl px-5 py-8">
        <div class="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
                <h2 class="m-0 text-2xl font-bold">Metas da semana</h2>
                <p class="mt-1 mb-0 text-gray-600">Quanto já foi gasto em cada categoria, perto do limite.</p>
            </div>
            <RouterLink to="/novo" class="rounded-lg bg-emerald-700 px-5 py-3 text-center font-bold text-white no-underline hover:bg-emerald-800 focus-visible:ring-4 focus-visible:ring-emerald-300 focus-visible:outline-none">
                Novo gasto
            </RouterLink>
        </div>

        <div class="mt-6 grid gap-6 md:grid-cols-3">
            <CartaoMeta v-for="meta in metas" :key="meta.nome" :meta="meta" />
        </div>
    </main>
</template>
