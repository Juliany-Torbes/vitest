/* ===========================================================
   useAgora: a hora atual, que se atualiza sozinha.

   Um composable com ciclo de vida: quando o componente aparece
   (onMounted), liga um relógio que atualiza o ref a cada
   "intervalo" milissegundos; quando o componente sai da tela
   (onUnmounted), desliga o relógio. Sem o onUnmounted, o relógio
   continuaria rodando para sempre, mesmo em outra página.

   const agora = useAgora(1000);   // a hora, atualizada a cada segundo
   =========================================================== */
import { ref, onMounted, onUnmounted } from 'vue';

export function useAgora(intervalo: number) {
    const agora = ref(Date.now());
    // O número que o setInterval devolve (undefined até ligar).
    let relogio: number | undefined;

    onMounted(() => {
        relogio = setInterval(() => {
            agora.value = Date.now();
        }, intervalo);
    });

    onUnmounted(() => {
        clearInterval(relogio);
    });

    return agora;
}
