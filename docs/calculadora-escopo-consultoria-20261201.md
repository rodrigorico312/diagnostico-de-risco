# Apresentação padronizada da consultoria na calculadora

Pedido de Rodrigo em 01/12/2026: adaptar a apresentação enviada anteriormente a um cliente para outros clientes e disponibilizá-la em `/caucu`. O pedido inclui a atualização da calculadora publicada.

## Conteúdo e comportamento

- Oito tópicos do guia financeiro, com títulos e descrições reutilizáveis em `src/consultation-scope.ts`. Inclui vendas e recebimentos, além dos sete tópicos transcritos na última mensagem do cliente.
- Removida a sigla sem significado confirmado do exemplo anterior. A conciliação identifica as contas e períodos definidos na proposta, sem prometer um universo indeterminado.
- Nova seção “O que será feito na empresa”, com os oito serviços selecionados inicialmente e seleção independente para cada proposta. Selecionar serviços compõe o texto; os percentuais financeiros continuam controlados pelos campos existentes.
- Botão para copiar apresentação sem valores ou proposta com os valores da simulação válida e o nome opcional da empresa. Serviço desmarcado não entra no texto.
- Texto completo disponível para consulta e cópia manual quando o navegador bloquear a área de transferência. Sem serviço selecionado, a cópia fica desabilitada.
- Texto contempla o escopo a delimitar, inclusão expressa dos serviços técnicos adicionais e nova proposta para continuidade após o término do projeto.
- Nome, valores e seleção ficam apenas no estado da página. Nada é enviado, persistido, incluído em URL ou eventos de analytics.
- Fórmula, percentuais, cinco parcelas, páginas restantes, integrações e marca atual da aplicação preservados.

## Validação

- TypeScript aprovado, 85 testes aprovados e build com pré-render de 34 páginas. Três novos testes cobrem composição dos valores, exclusão de serviços e apresentação sem valor calculado.
- Edge instalado, perfil efêmero, sem download de navegador. Conferidos seleção, texto e valores, área de transferência, alternativa de cópia manual, bloqueio sem seleção e ausência de persistência após recarregar.
- Larguras 1280, 390 e 320 sem transbordamento horizontal. Capturas inspecionadas; zero erros JavaScript e zero requisições de escrita nos cenários.
- Evidências: `%LOCALAPPDATA%/CodexWork/Nacional/Calculadora-Escopo-20261201/`. O script de navegador normaliza CRLF na comparação da área de transferência do Windows.
- A integração Vercel retornou 403 ao listar implantações. A alternativa CLI, usando suas credenciais e o mesmo projeto/equipe, funcionou. A publicação será conferida pelo CLI e pelo domínio.

## Publicação

Publicação autorizada pelo pedido e confirmada em 01/12/2026: aplicação `24da2c0`, implantação `dpl_EHRrmvVyvts37HBtPCsruWKG3UUQ`, **Ready / Production**, com aliases `nacionalcon.com` e `www.nacionalcon.com`. URL da implantação: `https://diagnostico-de-risco-6m4hukytu-rodrigorico312s-projects.vercel.app`.

O mesmo roteiro foi executado em `https://www.nacionalcon.com/caucu`: **PASS**, oito serviços, 1280/390/320 sem transbordamento, cópia e alternativa manual funcionando, valores conferidos, nenhum erro JavaScript ou envio de dados nos cenários. Não equivale a ensaio em aparelho físico/Safari.
