# Calculadora Renda Fixa

[![Website](https://img.shields.io/website?down_message=offline&label=rendafixa.github.io&up_message=online&url=https%3A%2F%2Frendafixa.github.io)](https://rendafixa.github.io)
[![Quality Gate Status](https://sonarcloud.io/api/project_badges/measure?project=rendafixa_rendafixa.github.io&metric=alert_status)](https://sonarcloud.io/summary/new_code?id=rendafixa_rendafixa.github.io)
[![Maintainability Rating](https://sonarcloud.io/api/project_badges/measure?project=rendafixa_rendafixa.github.io&metric=sqale_rating)](https://sonarcloud.io/summary/new_code?id=rendafixa_rendafixa.github.io)
[![Security Rating](https://sonarcloud.io/api/project_badges/measure?project=rendafixa_rendafixa.github.io&metric=security_rating)](https://sonarcloud.io/summary/new_code?id=rendafixa_rendafixa.github.io)
[![Vulnerabilities](https://sonarcloud.io/api/project_badges/measure?project=rendafixa_rendafixa.github.io&metric=vulnerabilities)](https://sonarcloud.io/summary/new_code?id=rendafixa_rendafixa.github.io)
[![Technical Debt](https://sonarcloud.io/api/project_badges/measure?project=rendafixa_rendafixa.github.io&metric=sqale_index)](https://sonarcloud.io/summary/new_code?id=rendafixa_rendafixa.github.io)

💰 A calculadora de renda fixa que te ajuda a entender quanto você realmente ganha após impostos no Brasil!

Simule e compare CDB/RDB, LCI/LCA e Poupança com foco em impostos, IOF e índices reais do mercado brasileiro.

## O que esta calculadora faz para você

- Simula CDB/RDB com cálculo automático de IR (Imposto de Renda) e IOF (quando aplicável), mostrando valores brutos e líquidos;
- Simula CDB/RDB e LCI/LCA prefixados com uma taxa anual informada pelo usuário;
- Simula LCI/LCA com IR de 5% para títulos emitidos ou integralizados a partir de 2027 e opção para simular títulos isentos até 2026;
- Simula Poupança com as regras da caderneta atualizadas segundo a prática do mercado;
- Converte períodos entre Dias / Meses / Anos seguindo as regras adotadas pelo Banco Central (meses = 365/12, anos = 365);
- Mostra um detalhamento claro: montante final, juros obtidos, impostos pagos e percentuais (IR% e IOF%);
- Permite comparar dois cenários lado a lado para decidir qual investimento rende mais no seu prazo;
- Usa índices de referência atualizáveis (DI, SELIC e taxa da poupança) para simulações mais realistas.

## Principais benefícios para o investidor

- Transparência: entenda exatamente quanto você paga de imposto e quanto fica no bolso;
- Decisão mais rápida: compare opções (CDB vs LCI vs Poupança) sem precisar fazer contas complexas;
- Planejamento de curto e longo prazo: veja efeitos do IR e do IOF em resgates antecipados;
- Ferramenta gratuita e acessível pelo navegador — não precisa instalar nada.

## Dados Oficiais

- As simulações seguem as regras fiscais brasileiras (tabela regressiva de IR por prazo e tabela de IOF para resgates em menos de 30 dias);
- Índices de referência (DI, SELIC e taxa da poupança) são obtidos a partir de fontes oficiais que são atualizadas várias vezes ao dia, automaticamente.

## Premissas das simulações prefixadas

- Os resultados são estimativas que preservam a aproximação de 365 dias corridos usada nas demais simulações da calculadora. Contratos podem adotar bases de 252 dias úteis ou 360 dias corridos; confirme a convenção no contrato do emissor. Consulte os manuais da B3 para [CDB](https://www.b3.com.br/data/files/E9/24/20/40/0D331610D1820216790D8AA8/Manual-do-Produto-Certificado-de-Deposito-Bancario-CDB.pdf) e [LCI](https://www.b3.com.br/data/files/1E/00/80/73/5E331610C2BD3316790D8AA8/Manual-do-Produto-Letra-de-Credito-Imobiliario-LCI.pdf).
- A calculadora não valida vencimento, liquidez nem condições de resgate de LCI/LCA. O prazo mínimo atual para títulos não indexados a índice de preços é de seis meses, conforme a [Resolução CMN nº 5.215](https://www.bcb.gov.br/estabilidadefinanceira/exibenormativo?numero=5215&tipo=Resolu%C3%A7%C3%A3o+CMN).

## Observações finais

- Esta ferramenta foi projetada para ajudar na tomada de decisões, mas não substitui um assessor financeiro; considere impostos locais e custos adicionais do seu banco antes de tomar decisões.
- Quer melhorar alguma simulação ou adicionar um produto? Abra uma issue com sua sugestão.

---

Séries: https://www3.bcb.gov.br/sgspub/localizarseries/localizarSeries.do?method=prepararTelaLocalizarSeries
