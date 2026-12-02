# Etapa 1 · o Vitest e o primeiro teste

**Arquivos modificados**

- `package.json`: o pacote de desenvolvimento `vitest` (`npm install -D
  vitest`) e o script `"test": "vitest"`.
- `src/calculos.test.ts`: **novo**. Três testes: dois do `formatarReais`
  (`'R$ 12,50'` e `'R$ 1.234,50'`) e um do `calcularTotal`, escrito com as
  três partes (prepara, executa, confere).

**Como fica:** o app não muda. `npm test` mostra `Tests 3 passed` e fica
observando: a cada vez que um arquivo é salvo, os testes rodam de novo (`q`
sai). `npm test -- --run` roda uma vez e sai.

**O que explicar** (slides 10 a 12; o Vamos codar é o 13)

- O Vitest usa o `vite.config.js` do app: já entende o TypeScript e os
  `.vue`, sem configuração.
- `describe` junta os testes de uma função; `it` é um teste; o
  `expect(...).toBe(...)` confere.
- **A demonstração:** no `calculos.ts`, troque o `0` do `reduce` por `1` e
  salve. O teste fica vermelho sozinho: `AssertionError: expected 43.5 to be
  42.5`, com o `Expected` e o `Received` e a setinha na linha 39 do teste
  (testado). No app, o total passa de R$ 46,85 para R$ 47,85, sem nenhum erro
  no console e com o `type-check` passando. Desfaça.
