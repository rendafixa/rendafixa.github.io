<template>
  <section class="prose prose-slate dark:prose-invert max-w-3xl mx-auto my-8 px-4 sm:px-8">
    <BreadcrumbNav current="Como Calcular Imposto de Renda" />
    <h1>Como calcular o Imposto de Renda sobre investimentos</h1>

    <p>
      Esta página explica, de forma clara e prática, como o Imposto de Renda (IR) incide sobre as principais aplicações financeiras no Brasil
      (CDB/RDB, LCI/LCA, fundos e poupança), com as regras vigentes para 2027. As regras e tabelas aqui citadas seguem a legislação e normas
      oficiais (Receita Federal, Planalto, Banco Central e CVM). Veja os links no final da página. Para aplicar as regras abaixo com seus próprios
      números, use a
      <NuxtLink
        to="/"
        class="text-emerald-700 dark:text-emerald-400 hover:text-emerald-800 dark:hover:text-emerald-300 underline"
      >calculadora de renda fixa</NuxtLink>.
    </p>

    <h3>Tabela regressiva do IR para aplicações de renda fixa</h3>
    <p>
      Para a maioria das aplicações de renda fixa (CDB, RDB, títulos privados e públicos e fundos de longo prazo), o IR é cobrado de forma
      regressiva conforme o prazo de investimento:
    </p>
    <ul>
      <li>Até 180 dias: <strong>22,5%</strong></li>
      <li>181 a 360 dias: <strong>20%</strong></li>
      <li>361 a 720 dias: <strong>17,5%</strong></li>
      <li>Acima de 720 dias: <strong>15%</strong></li>
    </ul>

    <h3>IR sobre LCI e LCA a partir de 2027</h3>
    <p>
      A partir de 1º/01/2027, os rendimentos de LCI, LCA, CRI, CRA e LIG emitidos e integralizados a partir dessa data ficam sujeitos ao
      Imposto de Renda Retido na Fonte (IRRF) à alíquota de <strong>5%</strong>. Os títulos emitidos e integralizados até 31/12/2026 continuam
      isentos até o vencimento, inclusive se forem vendidos depois no mercado secundário (Lei nº 15.588/2026, arts. 36 a 38).
    </p>

    <h3>IOF (resgates em menos de 30 dias)</h3>
    <p>
      Se o resgate ocorrer antes de 30 dias do aporte (do 1º ao 29º dia), incide IOF regressivo sobre os rendimentos. Este projeto usa a tabela
      padrão (dia 1 → 96%, dia 29 → 3%, dia 30 → 0%). O IOF é calculado sobre os rendimentos e reduz o ganho antes da aplicação do IR.
    </p>
    <p>
      A LCA tem alíquota zero de IOF (Decreto nº 6.306/2007, art. 32, § 2º, V). A LCI segue a tabela geral do art. 32, que zera a partir do
      30º dia.
    </p>

    <h3>Investimentos isentos</h3>
    <ul>
      <li>
        <strong>LCI / LCA (títulos até 2026):</strong> Letras de Crédito Imobiliário e do Agronegócio emitidas e integralizadas até 31/12/2026 são
        isentas de IR para pessoa física até o vencimento. Para títulos emitidos e integralizados a partir de 2027, veja a seção acima.
      </li>
      <li>
        <strong>Poupança:</strong> Rendimentos de cadernetas de poupança são isentos de IR para pessoa física conforme legislação vigente.
      </li>
    </ul>

    <h3>Como realizar o cálculo (passo a passo)</h3>
    <ol>
      <li>Calcule o rendimento bruto (juros) do investimento no período.</li>
      <li>Se houver resgate antes de 30 dias, aplique a taxa de IOF sobre o rendimento bruto e subtraia o IOF do rendimento.</li>
      <li>Determine a alíquota de IR conforme o regime do título: tabela regressiva para CDB/RDB ou 5% para LCI/LCA/CRI/CRA/LIG emitidos e integralizados a partir de 2027.</li>
      <li>Calcule o IR sobre o rendimento líquido após IOF (quando aplicável) e subtraia do rendimento líquido para obter o rendimento final.</li>
    </ol>

    <h3>Exemplos práticos</h3>
    <ContentGradientBox>
      Exemplos com valores reais e cálculos passo a passo para você entender como o IR e IOF afetam seus ganhos.
    </ContentGradientBox>

    <h4>Exemplo 1: CDB resgatado em 120 dias (sem IOF)</h4>
    <p>
      <strong>Dados:</strong> Aporte de R$ 10.000 em CDB. Resgate após 120 dias com rendimento bruto de R$ 600.
    </p>
    <ol>
      <li><strong>Dias de aplicação:</strong> 120 dias → alíquota de IR = <strong>22,5%</strong> (conforme tabela regressiva).</li>
      <li><strong>IOF:</strong> Resgate após 30 dias → IOF = <strong>0%</strong> (sem penalidade de IOF).</li>
      <li><strong>Cálculo do IR:</strong> 22,5% × R$ 600 = <strong>R$ 135,00</strong>.</li>
      <li><strong>Rendimento líquido:</strong> R$ 600 − R$ 135 = <strong>R$ 465,00</strong>.</li>
      <li><strong>Saldo final:</strong> R$ 10.000 + R$ 465 = <strong>R$ 10.465,00</strong>.</li>
    </ol>

    <h4>Exemplo 2: CDB resgatado em 15 dias (com IOF)</h4>
    <p>
      <strong>Dados:</strong> Mesmo aporte de R$ 10.000 em CDB. Resgate em apenas 15 dias com rendimento bruto de R$ 75.
    </p>
    <ol>
      <li><strong>IOF (dia 15):</strong> Conforme a tabela regressiva do IOF (ver <code>app/src/finance.ts</code>) → <strong>50%</strong> sobre o rendimento bruto.</li>
      <li><strong>Cálculo do IOF:</strong> 50% × R$ 75 = <strong>R$ 37,50</strong>.</li>
      <li><strong>Rendimento após IOF:</strong> R$ 75 − R$ 37,50 = <strong>R$ 37,50</strong>.</li>
      <li><strong>Dias de aplicação:</strong> 15 dias → alíquota de IR = <strong>22,5%</strong>.</li>
      <li><strong>Cálculo do IR:</strong> 22,5% × R$ 37,50 = <strong>R$ 8,44</strong> (arredondado).</li>
      <li><strong>Rendimento líquido:</strong> R$ 37,50 − R$ 8,44 = <strong>R$ 29,06</strong>.</li>
      <li><strong>Saldo final:</strong> R$ 10.000 + R$ 29,06 = <strong>R$ 10.029,06</strong>.</li>
    </ol>
    <p>
      <em>Observe:</em> O resgate antecipado (dia 15) resultou em um ganho líquido de apenas R$ 29,06 contra R$ 465,00 no exemplo anterior.
      Esta é a razão pela qual aplicações de longo prazo tendem a ser mais vantajosas: menores alíquotas de IR e sem IOF.
    </p>

    <h4>Exemplo 3: LCI/LCA nova com IR de 5% (a partir de 2027)</h4>
    <p>
      <strong>Dados:</strong> Mesmo aporte de R$ 10.000 em LCI emitida e integralizada em 2027. Resgate após 120 dias com rendimento bruto de R$ 600.
    </p>
    <ol>
      <li><strong>Rendimento bruto:</strong> R$ 600.</li>
      <li><strong>IR:</strong> 5% × R$ 600 = <strong>R$ 30,00</strong> (IRRF para títulos emitidos e integralizados a partir de 2027).</li>
      <li><strong>IOF:</strong> <strong>R$ 0,00</strong> (resgate após 30 dias; a LCA tem alíquota zero e a LCI segue a tabela geral, que zera no 30º dia).</li>
      <li><strong>Rendimento líquido:</strong> R$ 600 − R$ 30 = <strong>R$ 570,00</strong>.</li>
      <li><strong>Saldo final:</strong> R$ 10.000 + R$ 570 = <strong>R$ 10.570,00</strong>.</li>
    </ol>
    <p>
      <em>Comparação:</em> Com a LCI nova, você fica com R$ 570 de rendimento. Com CDB em 120 dias, ficou com R$ 465. A diferença (R$ 105) reflete
      o IR de 5% da LCI (R$ 30) frente ao IR de 22,5% do CDB (R$ 135). Se a LCI tivesse sido emitida e integralizada até 31/12/2026, continuaria
      isenta e o rendimento líquido seria R$ 600,00.
    </p>

    <h4>Exemplo 4: Poupança (totalmente isenta)</h4>
    <p>
      <strong>Dados:</strong> R$ 10.000 em caderneta de poupança. Após 120 dias, rendimento bruto de R$ 60 (conforme índice da poupança vigente).
    </p>
    <ol>
      <li><strong>Rendimento bruto:</strong> R$ 60.</li>
      <li><strong>IR:</strong> <strong>0%</strong> (poupança é isenta de IR para pessoa física).</li>
      <li><strong>Rendimento líquido:</strong> R$ 60 − 0 = <strong>R$ 60,00</strong>.</li>
      <li><strong>Saldo final:</strong> R$ 10.000 + R$ 60 = <strong>R$ 10.060,00</strong>.</li>
    </ol>
    <p>
      <em>Nota:</em> Embora isenta de IR, a poupança geralmente oferece rentabilidade menor que CDB ou LCI. A escolha depende do seu objetivo (liquidez, segurança ou rentabilidade). Para entender como a poupança é remunerada, confira o guia
      <NuxtLink
        to="/como-calcular-juros-da-poupanca/"
        class="text-emerald-700 dark:text-emerald-400 hover:text-emerald-800 dark:hover:text-emerald-300 underline"
      >como calcular juros da poupança</NuxtLink>.
    </p>

    <h3>Perguntas frequentes</h3>
    <h4>Quais são as alíquotas do IR em aplicações de renda fixa?</h4>
    <p>
      Para CDB, RDB e demais aplicações de renda fixa em geral, o IR é cobrado de forma regressiva conforme o prazo de aplicação: 22,5% até
      180 dias, 20% de 181 a 360 dias, 17,5% de 361 a 720 dias e 15% acima de 720 dias. Para LCI, LCA, CRI, CRA e LIG emitidos e integralizados
      a partir de 1º/01/2027, a alíquota é de 5% retida na fonte sobre os rendimentos; títulos emitidos e integralizados até 31/12/2026 permanecem
      isentos.
    </p>
    <h4>Quando incide IOF sobre os rendimentos?</h4>
    <p>
      Em resgates feitos antes de 30 dias do aporte (do 1º ao 29º dia) incide IOF regressivo sobre os rendimentos (96% no primeiro dia, chegando
      a 0% no dia 30). O IOF reduz o ganho antes da aplicação do IR. A LCA tem alíquota zero; a LCI segue a tabela geral.
    </p>
    <h4>Quais investimentos são isentos de IR para pessoa física?</h4>
    <p>
      A poupança é isenta de IR para pessoa física. LCI, LCA, CRI, CRA e LIG também ficam isentos quando emitidos e integralizados até 31/12/2026,
      inclusive se vendidos depois no mercado secundário. Títulos emitidos e integralizados a partir de 2027 pagam 5% de IRRF.
    </p>
    <h4>LCI e LCA pagam imposto de renda em 2027?</h4>
    <p>
      Sim, para os títulos emitidos e integralizados a partir de 1º/01/2027. Os rendimentos de LCI, LCA, CRI, CRA e LIG ficam sujeitos a IRRF de
      5% na fonte. Os títulos emitidos e integralizados até 31/12/2026 continuam isentos até o vencimento.
    </p>

    <h3>Observações importantes</h3>
    <ul>
      <li>As regras tributárias podem mudar; use sempre fontes oficiais para confirmar alíquotas e procedimentos.</li>
      <li>
        Alguns fundos de investimento têm regime de tributação diferente: fundos de curto prazo têm tabela própria (22,5% até 180 dias e 20%
        acima de 180 dias), fundos de longo prazo seguem a tabela regressiva e há cobrança antecipada (come-cotas) em maio e novembro. Consulte a
        documentação do fundo e a CVM.
      </li>
      <li>Para declarar no Imposto de Renda anual, verifique as orientações da Receita Federal sobre rendimentos e IRRF.</li>
    </ul>

    <h3>Fontes oficiais</h3>
    <ul>
      <li>
        <a
          href="https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2026/lei/l15588.htm"
          target="_blank"
          rel="noopener noreferrer"
        >
          Lei nº 15.588/2026: IRRF de 5% sobre LCI, LCA, CRI, CRA e LIG a partir de 2027 (Planalto)
        </a>
      </li>
      <li>
        <a
          href="https://www.planalto.gov.br/ccivil_03/_ato2004-2006/2004/lei/l11033.htm"
          target="_blank"
          rel="noopener noreferrer"
        >
          Lei nº 11.033/2004: Tabela regressiva do IR e isenções (Planalto)
        </a>
      </li>
      <li>
        <a
          href="https://www.planalto.gov.br/ccivil_03/_ato2007-2010/2007/decreto/d6306compilado.htm"
          target="_blank"
          rel="noopener noreferrer"
        >
          Decreto nº 6.306/2007: Regulamento do IOF (Planalto)
        </a>
      </li>
      <li>
        <a
          href="https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2025/lei/L15191.htm"
          target="_blank"
          rel="noopener noreferrer"
        >
          Lei nº 15.191/2025: Tabela progressiva mensal do IRPF (Planalto)
        </a>
      </li>
      <li>
        <a
          href="https://www.planalto.gov.br/ccivil_03/leis/l9250.htm"
          target="_blank"
          rel="noopener noreferrer"
        >
          Lei nº 9.250/1995: IRPF e base de cálculo (Planalto)
        </a>
      </li>
      <li>
        <a
          href="https://www.gov.br/receitafederal/pt-br"
          target="_blank"
          rel="noopener noreferrer"
        >
          Receita Federal do Brasil: Orientações sobre Imposto de Renda
        </a>
      </li>
      <li>
        <a
          href="https://www.gov.br/receitafederal/pt-br/assuntos/meu-imposto-de-renda/tabelas"
          target="_blank"
          rel="noopener noreferrer"
        >
          Receita Federal: Tabelas do Imposto de Renda
        </a>
      </li>
      <li>
        <a
          href="https://www.bcb.gov.br/estatisticas/remuneradepositospoupanca"
          target="_blank"
          rel="noopener noreferrer"
        >
          Banco Central: Remuneração dos Depósitos de Poupança
        </a>
      </li>
      <li>
        <a
          href="https://www.bcb.gov.br/"
          target="_blank"
          rel="noopener noreferrer"
        >
          Banco Central do Brasil: Índices oficiais (DI, SELIC, Poupança)
        </a>
      </li>
      <li>
        <a
          href="https://www.cvm.gov.br/"
          target="_blank"
          rel="noopener noreferrer"
        >
          CVM: Comissão de Valores Mobiliários (orientações sobre fundos e tributação)
        </a>
      </li>
    </ul>
  </section>
</template>

<script setup lang="ts">
useSeoMeta({
  title: 'Como Calcular Imposto de Renda sobre Investimentos',
  description: 'Guia prático para calcular IR e IOF em aplicações financeiras (CDB, LCI/LCA, Poupança) com as regras de 2027 e referências oficiais',
  twitterCard: 'summary_large_image',
  ogImageAlt: 'Cartão de compartilhamento do guia Como Calcular Imposto de Renda sobre Investimentos.',
})

useSchemaOrg([
  {
    '@type': 'FAQPage',
    'mainEntity': [
      {
        '@type': 'Question',
        'name': 'Quais são as alíquotas do IR em aplicações de renda fixa?',
        'acceptedAnswer': {
          '@type': 'Answer',
          'text': 'Para CDB, RDB e demais aplicações de renda fixa em geral, o IR é cobrado de forma regressiva conforme o prazo de aplicação: 22,5% até 180 dias, 20% de 181 a 360 dias, 17,5% de 361 a 720 dias e 15% acima de 720 dias. Para LCI, LCA, CRI, CRA e LIG emitidos e integralizados a partir de 1º/01/2027, a alíquota é de 5% retida na fonte sobre os rendimentos; títulos emitidos e integralizados até 31/12/2026 permanecem isentos.',
        },
      },
      {
        '@type': 'Question',
        'name': 'Quando incide IOF sobre os rendimentos?',
        'acceptedAnswer': {
          '@type': 'Answer',
          'text': 'Em resgates feitos antes de 30 dias do aporte (do 1º ao 29º dia) incide IOF regressivo sobre os rendimentos (96% no primeiro dia, chegando a 0% no dia 30). O IOF reduz o ganho antes da aplicação do IR. A LCA tem alíquota zero; a LCI segue a tabela geral.',
        },
      },
      {
        '@type': 'Question',
        'name': 'Quais investimentos são isentos de IR para pessoa física?',
        'acceptedAnswer': {
          '@type': 'Answer',
          'text': 'A poupança é isenta de IR para pessoa física. LCI, LCA, CRI, CRA e LIG também ficam isentos quando emitidos e integralizados até 31/12/2026, inclusive se vendidos depois no mercado secundário. Títulos emitidos e integralizados a partir de 2027 pagam 5% de IRRF.',
        },
      },
      {
        '@type': 'Question',
        'name': 'LCI e LCA pagam imposto de renda em 2027?',
        'acceptedAnswer': {
          '@type': 'Answer',
          'text': 'Sim, para os títulos emitidos e integralizados a partir de 1º/01/2027. Os rendimentos de LCI, LCA, CRI, CRA e LIG ficam sujeitos a IRRF de 5% na fonte. Os títulos emitidos e integralizados até 31/12/2026 continuam isentos até o vencimento.',
        },
      },
    ],
  },
  defineBreadcrumb({
    itemListElement: [
      { name: 'Início', item: '/' },
      { name: 'Como Calcular Imposto de Renda', item: '/como-calcular-imposto-de-renda/' },
    ],
  }),
])
</script>
