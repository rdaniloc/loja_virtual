# Doçaria da Foz

Loja virtual de demonstração para o portfólio de Danilo. A marca, o catálogo e os pedidos são fictícios. A vitrine foi feita com Next.js e TypeScript e tem seis produtos inspirados nos doces do Pará.

## Rodar pelo VS Code no Windows

Abra a pasta do projeto e selecione **Terminal → Novo Terminal**. Com o Node.js LTS instalado, execute os comandos abaixo no PowerShell.

```powershell
npm.cmd ci
npm.cmd run dev
```

Abra [localhost:3000](http://localhost:3000) com o terminal ativo. Use o endereço exibido no terminal se o Next.js escolher outra porta.

## Experimentar a loja

1. Conheça a Doçaria da Foz na página inicial e clique em **Ver catálogo**.
2. Adicione um doce à sacola pelo catálogo ou pela página de um produto.
3. Altere a quantidade na sacola e avance para o pagamento.
4. Escolha retirada ou entrega e selecione Pix ou cartão.
5. Confirme o pedido de teste. O checkout exibe um resumo da compra simulada.

A sacola fica salva no navegador. O checkout utiliza valores fictícios e mostra a aprovação simulada dentro da loja.

## Onde editar

- `lib/catalog.ts` contém o catálogo, preços em centavos, disponibilidade e os campos opcionais `seoTitle` e `seoDescription`.
- `app/globals.css` contém as cores, fontes e layouts.
- `public/images/` contém as imagens da vitrine e dos produtos.

As páginas de produto incluem informações estruturadas de preço e disponibilidade. O catálogo, as categorias e os produtos entram no `sitemap.xml`. Ao publicar, defina `SITE_URL` em `.env.local` ou no ambiente da hospedagem como o endereço público da loja. Use `.env.example` como modelo.

## Verificar alterações

```powershell
npm.cmd run lint
npm.cmd run build
```
