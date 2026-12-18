# Site da Borracharia e Oficina Móvel do GG

Cópia exata do site de oficina do portfólio (mesmo visual, textos e fotos), só com as informações da Borracharia e Oficina Móvel do GG:
nome, telefone e WhatsApp (67) 98105-0751, endereço em Nova Andradina – MS, nota 4,9 com 56 avaliações do Google e horário 24 horas todos os dias.

Não tem o painel do dono nem banco de dados: os pedidos de agendamento e orçamento vão só pelo WhatsApp.

## Onde mudar os dados

No começo de `publico/app.js`, no objeto `OFICINA`. Alguns textos também aparecem escritos em `publico/index.html`.

## Publicar no Cloudflare

1. No painel do Cloudflare, abra **Workers & Pages** e clique em **Create**.
2. Escolha importar um repositório do GitHub e selecione `Oficinamecanicaaa`.
3. Deixe o comando de deploy como `npx wrangler deploy`. Não precisa de comando de build.
4. Depois de cada envio para a branch `main`, o Cloudflare publica de novo sozinho.
