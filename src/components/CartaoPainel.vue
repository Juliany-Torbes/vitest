<!--
    A moldura de um cartão do painel: a caixa branca e o título.

    O <slot> é um buraco no template: tudo o que for escrito entre
    <CartaoPainel> e </CartaoPainel>, lá na página, aparece no lugar
    dele.

    O <slot name="rodape"> é um segundo buraco, com nome. A página
    o preenche com <template #rodape>...</template>. O cartão decide
    onde ele fica (embaixo, depois de uma linha) e a página decide o
    que vai nele (os botões). Sem rodapé, o <footer> nem aparece:
    o $slots.rodape só existe quando a página manda um.

    E a class que o App coloca no <CartaoPainel> (class="resumo",
    por exemplo) vai parar sozinha na <section>, junto com a
    class="cartao". O CSS do grid continua funcionando.
-->
<script setup lang="ts">
defineProps<{
    titulo: string;
}>();
</script>

<template>
    <section class="cartao">
        <h2>{{ titulo }}</h2>
        <slot></slot>

        <footer v-if="$slots.rodape" class="mt-5 flex flex-wrap gap-3 border-t border-gray-200 pt-4">
            <slot name="rodape"></slot>
        </footer>
    </section>
</template>
