# Site da Borracharia e Oficina Móvel do GG

Site de uma página para a Borracharia e Oficina Móvel do GG (Nova Andradina – MS), atendimento 24 horas.

## O que tem no site

- Botões de ligar e de WhatsApp para (67) 98105-0751, no topo, no meio da página e numa barra fixa no celular.
- Pedido de socorro: a pessoa marca o problema, o veículo e pode mandar a localização do celular. O site monta a mensagem e abre o WhatsApp.
- Serviços, como funciona o atendimento, dicas de segurança enquanto espera, nota 4,9 com 56 avaliações do Google, dúvidas e contato.
- Sem fotos por enquanto.

## Onde mudar os dados

Telefone, WhatsApp, endereço, nota, total de avaliações e serviços ficam no começo de `publico/app.js`, no objeto `PADRAO`.
O mesmo telefone também aparece escrito em `publico/index.html` (para quem abre sem JavaScript).

## Publicar no Cloudflare

1. No painel do Cloudflare, abra **Workers & Pages** e clique em **Create**.
2. Escolha importar um repositório do GitHub e selecione `Oficinamecanicaaa`.
3. Deixe o comando de deploy como `npx wrangler deploy`. Não precisa de comando de build.
4. Depois de cada envio para a branch `main`, o Cloudflare publica de novo sozinho.

As configurações ficam em `wrangler.jsonc` (só arquivos estáticos da pasta `publico`, sem banco de dados).
