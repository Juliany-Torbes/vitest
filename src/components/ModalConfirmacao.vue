<!--
    O modal de confirmação: uma caixa por cima da página, com o
    fundo escurecido.

    O <Teleport to="body"> manda o HTML do modal para o fim do
    <body>, fora do #app. No código, o modal continua dentro da
    página (com as variáveis e os eventos dela); na tela, fica por
    cima de tudo, sem ser cortado por nenhum cartão.

    O defineModel liga o modal ao v-model de quem o usa:
    <ModalConfirmacao v-model="modalAberto">. O modal lê o valor
    (aberto ou fechado) e também o muda: o Cancelar, o clique no
    fundo e a tecla Esc fecham o modal sozinhos, e a página fica
    sabendo, como num <input> com v-model.

    O que vai dentro vem de quem usa o modal: o título por prop (é
    só um texto), a mensagem pelo slot (pode ter HTML, como um
    <strong>) e o botão de confirmar pelo slot "botoes" (quem usa
    decide o texto do botão e o que ele faz). Assim, o mesmo modal
    serve para qualquer confirmação.

    O <Transition> anima o v-if: o fundo aparece aos poucos e a
    caixa cresce um pouco. As classes da animação estão no <style>,
    no fim do arquivo.
-->
<script setup lang="ts">
import { onMounted, onUnmounted } from 'vue';

defineProps<{
    titulo: string;
}>();

// aberto é um ref ligado ao v-model de quem usa o modal.
const aberto = defineModel<boolean>();

function fechar() {
    aberto.value = false;
}

// O evento do teclado tem um tipo pronto: KeyboardEvent.
function fecharComEsc(evento: KeyboardEvent) {
    if (evento.key === 'Escape') {
        fechar();
    }
}

// Quem liga no onMounted, desliga no onUnmounted.
onMounted(() => {
    window.addEventListener('keydown', fecharComEsc);
});

onUnmounted(() => {
    window.removeEventListener('keydown', fecharComEsc);
});
</script>

<template>
    <Teleport to="body">
        <Transition name="modal">
            <!-- O fundo escuro. O .self: só fecha no clique no próprio fundo, não na caixa -->
            <div v-if="aberto" class="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-5" @click.self="fechar">
                <!-- A caixa branca no meio -->
                <div class="caixa-modal w-full max-w-sm rounded-xl bg-white p-6 shadow-xl" role="dialog" aria-modal="true">
                    <h2 class="m-0 text-lg font-bold">{{ titulo }}</h2>
                    <div class="mt-2 text-gray-600">
                        <slot></slot>
                    </div>

                    <div class="mt-6 flex justify-end gap-3">
                        <button type="button" class="w-auto cursor-pointer rounded-lg border border-gray-300 bg-white px-4 py-2 text-base font-bold text-gray-700 hover:bg-gray-100" @click="fechar">Cancelar</button>
                        <slot name="botoes"></slot>
                    </div>
                </div>
            </div>
        </Transition>
    </Teleport>
</template>

<style>
/* O <Transition name="modal"> põe estas classes no fundo, na hora
   certa: modal-enter-* quando ele aparece, modal-leave-* quando sai. */

/* Enquanto anima: quanto tempo leva */
.modal-enter-active,
.modal-leave-active {
    transition: opacity 0.2s ease;
}

/* O começo da entrada e o fim da saída: invisível */
.modal-enter-from,
.modal-leave-to {
    opacity: 0;
}

/* A caixa, ao mesmo tempo, cresce de 95% para 100% */
.modal-enter-active .caixa-modal,
.modal-leave-active .caixa-modal {
    transition: transform 0.2s ease;
}

.modal-enter-from .caixa-modal,
.modal-leave-to .caixa-modal {
    transform: scale(0.95);
}

/* Os botões com a mesma letra do resto da página */
.caixa-modal button {
    font-family: inherit;
}
</style>
