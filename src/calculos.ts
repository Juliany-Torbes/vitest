/* ===========================================================
   As funções que só devolvem, agora em TypeScript: cada
   parâmetro diz o seu tipo, e depois do ) vem o tipo do que a
   função devolve.

   O calcularTotal trocou o for pelo reduce. A filtrarGastos e a
   calcularTotalDaCategoria saíram: quem precisa filtra com o
   filter, usando a passaNoFiltro como regra, e soma com o
   calcularTotal.
   =========================================================== */
import type { Gasto } from './tipos.ts';

export function formatarReais(valor: number): string {
    return 'R$ ' + valor.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

// montarTextoDoTempo(2000) → 'agora mesmo'
// montarTextoDoTempo(90000) → 'há 1 minuto'
export function montarTextoDoTempo(milissegundos: number): string {
    const segundos = Math.floor(milissegundos / 1000);
    if (segundos < 5) {
        return 'agora mesmo';
    }
    if (segundos < 60) {
        return `há ${segundos} segundos`;
    }
    const minutos = Math.floor(segundos / 60);
    if (minutos === 1) {
        return 'há 1 minuto';
    }
    return `há ${minutos} minutos`;
}

// formatarDolares(8.6) → 'US$ 8,60'
export function formatarDolares(valor: number): string {
    return 'US$ ' + valor.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

export function calcularMedia(total: number, quantidade: number): number {
    if (quantidade === 0) {
        return 0;
    }
    return total / quantidade;
}

export function montarTextoDoGasto(gasto: Gasto): string {
    return gasto.descricao + ' — ' + formatarReais(gasto.valor);
}

export function montarMensagemDoOrcamento(restante: number): string {
    if (restante >= 0) {
        return formatarReais(restante) + ' disponíveis';
    }
    return 'Passou ' + formatarReais(-restante) + ' do orçamento';
}

export function passouDoOrcamento(total: number, orcamento: number): boolean {
    return total > orcamento;
}

// calcularTotal([{ valor: 12.5 }, { valor: 30 }]) → 42.5
// O reduce passa por cada gasto levando uma soma, que começa em 0.
export function calcularTotal(gastos: Gasto[]): number {
    return gastos.reduce((soma, gasto) => soma + gasto.valor, 0);
}

// Com a lista vazia, não há maior gasto: por isso o | undefined.
export function calcularMaiorGasto(gastos: Gasto[]): Gasto | undefined {
    let maior = gastos[0];
    for (let i = 1; i < gastos.length; i++) {
        if (gastos[i].valor > maior.valor) {
            maior = gastos[i];
        }
    }
    return maior;
}

export function calcularMenorGasto(gastos: Gasto[]): Gasto | undefined {
    let menor = gastos[0];
    for (let i = 1; i < gastos.length; i++) {
        if (gastos[i].valor < menor.valor) {
            menor = gastos[i];
        }
    }
    return menor;
}

// Quanto a parte é do total, de 0 a 100.
// calcularPorcentagem(25, 50) → 50
// calcularPorcentagem(0, 0)   → 0   (sem isso, 0 / 0 dá NaN)
export function calcularPorcentagem(parte: number, total: number): number {
    if (total === 0) {
        return 0;
    }
    return parte / total * 100;
}

// O gasto aparece com este filtro?
// passaNoFiltro({ descricao: 'lanche', valor: 12.5, categoria: 'Alimentação' }, 'Lazer') → false
// Usada com o filter: gastos.filter((gasto) => passaNoFiltro(gasto, 'Lazer'))
export function passaNoFiltro(gasto: Gasto, categoria: string): boolean {
    return categoria === 'Todas' || gasto.categoria === categoria;
}

// montarTextoDoFiltro(0, 0) → 'Nenhum gasto ainda'
// montarTextoDoFiltro(4, 4) → 'Todos os 4 gastos'
// montarTextoDoFiltro(2, 4) → 'Mostrando 2 de 4 gastos'
export function montarTextoDoFiltro(mostrados: number, total: number): string {
    if (total === 0) {
        return 'Nenhum gasto ainda';
    }
    if (total === 1 && mostrados === 1) {
        return '1 gasto';
    }
    if (mostrados === total) {
        return 'Todos os ' + total + ' gastos';
    }
    return 'Mostrando ' + mostrados + ' de ' + total + ' gastos';
}

// O required e o min já barram o campo vazio e o valor zero
// ou negativo. Sobrou só uma descrição feita só de espaços.
export function montarErroDoGasto(gasto: Gasto): string {
    if (gasto.descricao === '') {
        return 'Só espaços não vale.';
    }
    return '';
}
