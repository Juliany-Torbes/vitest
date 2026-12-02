/* ===========================================================
   Os testes do calculos.ts.

   Cada it é um teste: um exemplo de uso, com a resposta certa.
   O expect confere: expect(o que a função devolveu).toBe(o que
   deveria ser). Se não bater, o teste fica vermelho e mostra os
   dois valores, o esperado e o recebido.

   O Vitest acha sozinho os arquivos que terminam em .test.ts.
   Eles não entram no app: o navegador nunca recebe este arquivo.
   =========================================================== */
import { describe, it, expect } from 'vitest';
import { formatarReais, calcularTotal, calcularMaiorGasto, calcularPorcentagem } from './calculos.ts';
import type { Gasto } from './tipos.ts';


const LANCHE: Gasto = {
    id: 1,
    descricao: 'lanche',
    valor: 12.5,
    categoria: 'Alimentação'
};
const ONIBUS: Gasto = {
    id: 2,
    descricao: 'ônibus',
    valor: 4.35,
    categoria: 'Transporte'
};  
const CINEMA: Gasto = {
    id: 3,
    descricao: 'cinema',
    valor: 30,
    categoria: 'Lazer'
}; 
const BALA: Gasto = {
    id: 4,
    descricao: 'bala',
    valor: 0.1,
    categoria: 'Alimentação'
};
const CHICLETE: Gasto = {
    id: 5,
    descricao: 'chiclete',
    valor: 0.2,
    categoria: 'Alimentação'
};

// O describe junta os testes de uma mesma função.
describe('formatarReais', () => {
    it('mostra o valor com R$ e duas casas depois da vírgula', () => {
        expect(formatarReais(12.5)).toBe('R$ 12,50');
    });

    it('separa os milhares com ponto', () => {
        expect(formatarReais(1234.5)).toBe('R$ 1.234,50');
    });
});

describe('calcularTotal', () => {
    it('soma o valor de todos os gastos', () => {
        // Prepara: os dados do exemplo.
        const gastos: Gasto[] = [
            { id: 1, descricao: 'lanche', valor: 12.5, categoria: 'Alimentação' },
            { id: 2, descricao: 'cinema', valor: 30, categoria: 'Lazer' }
        ];

        // Executa: chama a função.
        const total = calcularTotal(gastos);

        // Confere: o resultado é o esperado?
        expect(total).toBe(42.5);
    });
it("Total igual a zero com a lista vazia", () => {
    const gastos: Gasto[] = [];
    const total: number = calcularTotal(gastos);
    expect(total).toBe(0);
});
it("A soma dos valores de bala e chiclete é próximo de 0.3", () => {
    const gastos: Gasto[] = [BALA, CHICLETE];
    const total: number = calcularTotal(gastos);
    expect(total).toBeCloseTo(0.3);
});
});
    describe("calcularMaiorGasto", () => {
        it("Maior gasto deve ser o cinema", () => {
            const gastos: Gasto[] = [LANCHE, ONIBUS, CINEMA];
            const maiorGasto: Gasto | undefined = calcularMaiorGasto(gastos);
            expect(maiorGasto).toEqual(CINEMA);
        });
        it("maior gasto deve ser undefined com a lista vazia", () => {
            const gastos: Gasto[] = [];
            const maiorGasto: Gasto | undefined = calcularMaiorGasto(gastos);
            expect(maiorGasto).toBeUndefined();
        });
});
describe("calcularPorcentagem", () => {
    it("Um total de 25 deve corresponder a porcentagem 50", () => {
        const parte:number = 25;
        const total:number = 50;
        const porcentagem: number = calcularPorcentagem(parte, total);
        expect(porcentagem).toBe(50);
    });
});

describe("calcularPorcentagem", () => {
    it("Um total de 0 deve corresponder a porcentagem 0", () => {
        const parte:number = 0;
        const total:number = 0;
        const porcentagem: number = calcularPorcentagem(parte, total);
        expect(porcentagem).toBe(0);
    });
});