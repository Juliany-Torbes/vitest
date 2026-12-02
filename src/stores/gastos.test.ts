import {describe, it, expect, BeforeEach, beforeEach} from 'vitest';
import { setActivePinia, createPinia } from 'pinia';
import {useGastosStore} from './gastos.ts';
import type { Gasto } from '../tipos.ts';
const PASTEL : Gasto = {
    id: 4,
    descricao: 'pastel',
    valor: 8,
    categoria: 'Alimentação'
};
describe('A store dos gastos', () => {
    beforeEach(() => {
        localStorage.clear();
        setActivePinia(createPinia());
    });
    it("Comprimento da lista de gastos deve ser 3", () => {
        const storeGastos = useGastosStore();
        expect(storeGastos.gastos.length).toBe(3);
        const comprimentoListaGastos = storeGastos.gastos.length;
        expect(comprimentoListaGastos).toBe(3);
    });
    it("Adicionando o gasto do pastel o comprimento da lista deve ser 4, e o valor total R$ 54,85", () => {
        const storeGastos = useGastosStore();
        storeGastos.adicionarGasto(PASTEL);
        const comprimentoListaGastos = storeGastos.gastos.length;
        expect(comprimentoListaGastos).toBe(4);
        expect(storeGastos.total).toBe(54.85);
});

        it ("Removendo o primeiro gasto o comprimento da lista deve ser 2, e o primeiro gasto deve ser o ônibus", () => {
        //preparação
        const storeGastos = useGastosStore();

        //execução
        const primeiroGasto = storeGastos.gastos[0];
        storeGastos.apagarGasto(primeiroGasto);

        //verificação
            const comprimentoListaGastos = storeGastos.gastos.length;
        expect(comprimentoListaGastos).toBe(2);
        const descricaoPrimeiroGasto = storeGastos.gastos[0].descricao;
        expect(descricaoPrimeiroGasto).toBe('ônibus');
        expect(storeGastos.total).toBe(34.35);
    });
});
