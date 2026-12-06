# Prévia do site Polla Coelho

Base `38f6928`, igual a `origin/main` quando a cópia de trabalho foi aberta. Implementação isolada no branch `preview/polla-coelho-rebranding`. A prévia usa o domínio e os caminhos canônicos existentes no HTML e é servida em localhost com noindex.

## Direção aplicada

- Marca vetorial, favicon, imagem institucional de compartilhamento, azul-marinho e branco do Kit Site de 26/11. Cinzel para títulos e Inter para leitura e controles. A frente de identidade confirmou que a alteração para Cormorant Garamond se referia à capa do YouTube.
- Home com oferta de contabilidade empresarial, consultoria financeira e projeto integrado. MEI, desenquadramento, regularização e ferramentas continuam acessíveis. Os textos são proposta editorial com base nos documentos internos 23 e 25 da estratégia.
- A demonstração de receita e custos mostra como um aumento de receita pode vir acompanhado de uma redução da diferença para os custos. A série pode ser trocada e os valores estão disponíveis em tabela. Os números são fictícios.
- Cabeçalho e rodapé compartilhados, painel e login com a nova marca. A demonstração do painel usa o mesmo componente com respostas sintéticas de leitura servidas exclusivamente pelo servidor local. O login, as operações privadas e a captação continuam com seus contratos originais. O servidor de prévia bloqueia as operações reais.

## Código reaproveitado

| Aplicação | Fonte |
| --- | --- |
| Rodapé | [Shadcn Space Footer 02](https://github.com/shadcnspace/shadcnspace/tree/main/src/components/shadcn-space/blocks/footer-02), adaptação MIT já existente. Licença em `LICENSES/Shadcn-Space.md`. |
| Gráfico da home | Apache ECharts 6.1.0. A escolha de Rodrigo substitui as colunas iniciais de Charts.css. O [código do Line Race](https://github.com/apache/echarts-examples/blob/gh-pages/public/examples/ts/line-race.ts) orienta o aparecimento das linhas e os rótulos finais. As séries e os valores são da demonstração local. Licenças e avisos em `public/assets/polla/licencas/`. |
| Navegação recente | [Modern Web Guidance](https://developer.chrome.com/docs/modern-web-guidance/guides/ui-behaviors/cross-document-transitions), transição nativa entre documentos públicos que optam pelo efeito. A opção de movimento reduzido desativa a transição. |
| Menu móvel | [W3C ARIA APG](https://www.w3.org/WAI/ARIA/apg/patterns/disclosure/examples/disclosure-navigation/), conferência dos controles existentes, uso de Escape e retorno de foco. |

As quatro fontes WOFF2 foram recortadas para cobertura latina, acentos portugueses e pontuação, com licenças OFL preservadas. O total caiu de 375.804 para 210.260 bytes, cerca de 44%. O aplicativo geral ainda entrega código e estilos comuns de várias rotas. Esse é um ponto para otimização separada por página, a partir de uma medição comparável.

## Executar a prévia

```powershell
$env:PORTAL_VERIFY_REAL = 'false'
$env:VITE_PREVIEW_MODE = 'true'
npm.cmd run build
$env:PORT = '57208'
$env:PREVIEW_POLLA_PORTAL = 'true'
npm.cmd run preview:local
```

O checkout de revisão inclui arquivos selecionados para a interface, o build e os testes. Atlas, páginas estáticas independentes, prévias históricas e material individual ficam fora do recorte. As páginas que usam cabeçalho e rodapé compartilhados recebem a marca. A revisão editorial integral e a identidade interna das páginas independentes ficam para a próxima etapa. Gráficos reais no painel dependem de uma fonte de dados por empresa e do vínculo autorizado correspondente. O rebranding desta cópia não foi publicado.

## Conferências

- TypeScript, build e 82 testes existentes aprovados. O build gerou 34 páginas públicas pré-renderizadas.
- No Edge, a home foi inspecionada em 1440 e 390 px. Conferidos o menu por teclado, os dois modos do gráfico, a tabela de valores, a passagem entre páginas com e sem movimento reduzido, o formulário até a etapa 2 e a tela de acesso e o painel de demonstração. A execução final não registrou erros JavaScript nem requisições POST no navegador.
- As páginas da prévia responderam com noindex. A rota de material de clientes devolveu 404 e a tentativa local de POST no endpoint de atendimento devolveu 503. O login e a entrega real não foram testados nesta prévia.

Na revisão do ECharts, o gráfico foi verificado no Edge em 1440, 390 e 320 px. Foram testados troca de séries por teclado, valores finais, preferência por movimento reduzido, falha no carregamento com acesso à tabela e ausência de requisição à biblioteca na página de contabilidade empresarial. O arquivo separado do gráfico mediu cerca de 178 kB em gzip. O build avisa que esse arquivo supera 500 kB sem gzip. O gráfico é solicitado quando sua região se aproxima da área visível da home.

## Referências para a próxima revisão do site

- [shadcn/ui Card](https://ui.shadcn.com/docs/components/card) mostra a estrutura de uma peça. Título, descrição, ação, conteúdo e rodapé são partes que podem ser combinadas.
- [Tailark Dusk](https://github.com/tailark/blocks/blob/main/registry/bases/base/dusk/pages/landing/one/landing-page.tsx) mostra a página montada com seções separadas, como abertura, benefícios, chamada e rodapé. A Polla Coelho pode aproveitar a separação das seções e manter conteúdo e visual próprios. O catálogo OSS tem licença MIT no código consultado.
- [Mainline](https://mainline-nextjs-template.vercel.app/) mostra como o conjunto fica para o visitante. [Arquivo da home](https://github.com/shadcnblocks/mainline-nextjs-template/blob/master/src/app/page.tsx). O [termo de licença](https://github.com/shadcnblocks/mainline-nextjs-template/blob/master/LICENSE) permite uso em aplicações e restringe revenda do template original ou substancialmente igual.

A revisão consultou as fontes, sem migrar a aplicação React/Vite ou aplicar outra estrutura visual. A próxima escolha é quais seções devem compor cada família de página da Polla Coelho.

## Prévia inspirada no Flowbite

- `/preview/polla-flowbite` segue a sequência de apresentação e serviços da [Agency Landing](https://flowbite.com/marketing-ui/demo/landing/agency/), com um exemplo financeiro demonstrativo antes dos recursos e do contato.
- `/preview/polla-flowbite/consultoria` combina a composição lado a lado de [Services com conteúdo visual](https://flowbite.com/marketing-ui/demo/services/services-2/) com as perguntas antes do contato de [Services com FAQ](https://flowbite.com/marketing-ui/demo/services/services-4/).
- Implementação própria em React e CSS sobre os componentes do site. As rotas requerem `VITE_PREVIEW_MODE=true`. O gráfico reutiliza a demonstração em ECharts, com dados fictícios.
- Foto ilustrativa da home por [Jakub Żerdzicki](https://unsplash.com/photos/office-desk-with-smartphone-and-financial-charts-heiYgqp0Tsk), sob a [licença Unsplash](https://unsplash.com/license).

## Versão para produção

Rodrigo autorizou a publicação e pediu que o cadastro de leads e as demais telas seguissem o padrão da prévia. A home e a consultoria usam a composição aprovada nas URLs canônicas. Cabeçalho, rodapé, logotipo, tipografia, cores, bordas e ações seguem a identidade nas páginas institucionais, conteúdos, ferramentas e telas de acesso. As aplicações independentes e os materiais individuais usam suas próprias interfaces.

O cadastro de atendimento apresenta Contato, Empresa, CNPJ e Pedido como etapas visíveis. Os dados solicitados, a consulta cadastral, a alternativa sem CNPJ, a ciência de privacidade e o contrato do endpoint foram preservados. Nenhum lead de teste foi entregue aos canais reais. O ECharts apresenta um caso ilustrativo identificado e carrega em um arquivo separado.

O código foi integrado sobre a versão que inclui a revisão da calculadora da consultoria e o roteamento do emissor. A migração de marca usa o domínio existente. A razão social, o CNPJ, as rotas, as integrações operacionais e as regras de autenticação não foram alterados por esta versão.

Validação local feita no Edge com o build de produção em um servidor isolado. Foram conferidos 22 endereços, leitura do gráfico, navegação até a consultoria, campos do formulário, ida e volta entre etapas, alternativa sem CNPJ, confirmação cadastral, falha de envio e reenvio com respostas simuladas. Também passaram TypeScript, 85 testes e a prerenderização de 34 páginas. O bundle separado do gráfico mantém o aviso de tamanho do Vite.
