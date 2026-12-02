<!--
    Um quadradinho do resumo: um rótulo e um valor.

    As props são os dados que o componente recebe de quem o usa,
    como os parâmetros de uma função. Elas são só para leitura:
    o componente mostra o que recebeu, mas não muda.

    Com a prop destino, o valor vira um link para outra página.
-->
<script setup lang="ts">
// O ? quer dizer "opcional": quem usa pode não mandar.
// valor: string | number aceita um texto ou um número.
defineProps<{
    rotulo: string;
    valor: string | number;
    estourado?: boolean;
    destino?: string;
}>();
</script>

<template>
    <div class="indicador">
        <span class="rotulo">{{ rotulo }}</span>
        <strong :class="{ estourado: estourado }">
            <RouterLink v-if="destino" :to="destino">{{ valor }}</RouterLink>
            <span v-else>{{ valor }}</span>
        </strong>
    </div>
</template>
