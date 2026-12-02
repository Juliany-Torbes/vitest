<!--
    A moldura do app: o cabeçalho, o menu (com as setas de voltar e
    avançar) e o <RouterView>, onde aparece a página do endereço.
    O título da aba mostra o total gasto (useTitle, da VueUse).
-->
<script setup lang="ts">
import { useRouter } from 'vue-router';
import { useTitle } from '@vueuse/core';
import CabecalhoApp from './components/CabecalhoApp.vue';
import { formatarReais } from './calculos.ts';
import { useGastosStore } from './stores/gastos.ts';

const router = useRouter();
const gastosStore = useGastosStore();

// useTitle (da VueUse): o título da aba do navegador. Com uma
// função, o título acompanha o total: muda junto quando ele muda.
useTitle(() => {
    const total = formatarReais(gastosStore.total);
    return `${total} · Pra onde foi meu dinheiro?`;
});

function voltarPagina() {
    router.back();
}

function avancarPagina() {
    router.forward();
}
</script>

<template>
    <CabecalhoApp />

    <nav class="menu">
        <button type="button" class="botao-navegar" aria-label="Voltar" @click="voltarPagina">←</button>
        <RouterLink to="/">Resumo</RouterLink>
        <RouterLink to="/novo">Novo gasto</RouterLink>
        <RouterLink to="/historico">Histórico</RouterLink>
        <RouterLink to="/metas">Metas</RouterLink>
        <RouterLink to="/cambio">Câmbio</RouterLink>
        <button type="button" class="botao-navegar" aria-label="Avançar" @click="avancarPagina">→</button>
    </nav>

    <RouterView />
</template>
