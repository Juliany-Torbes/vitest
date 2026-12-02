/* ===========================================================
   Os tipos do app: o formato de cada coisa.

   Uma interface diz quais campos um objeto tem e o tipo de cada
   um. Ela não existe quando o app roda (o navegador nem fica
   sabendo): serve para o editor e o TypeScript avisarem quando
   algo não bate.
   =========================================================== */

// Um gasto: { id: 1, descricao: 'lanche', valor: 12.5, categoria: 'Alimentação' }
export interface Gasto {
    id: number;
    descricao: string;
    valor: number;
    categoria: string;
}

// Uma categoria, com o limite por semana.
export interface Categoria {
    nome: string;
    limite: number;
}

// Uma meta, como aparece num cartão das Metas.
export interface Meta {
    nome: string;
    limite: number;
    gasto: number;
    porcentagem: number;
}
