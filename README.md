# Lil Shop – Itens da mudança

Site estático para anunciar itens à venda na mudança. Sem backend: os visitantes entram em contato pelo WhatsApp.

## Rodar localmente

```bash
npm install
npm run dev
```

Abre em [http://localhost:5173](http://localhost:5173).

## Editar os itens

Edite o arquivo **`src/data/items.json`**:

- **whatsappNumber**: número com DDI, sem `+` (ex.: `5551995285287`).
- **items**: lista de produtos. Cada item pode ter:
  - `id`: único (ex.: `"sofa-cinza"`).
  - `title`: nome do produto.
  - `description`: texto da descrição.
  - `price`: texto exibido (ex.: `"R$ 450"` ou `"R$ 450 (negociável)"`).
  - `category`: opcional, para o filtro (ex.: `"Móveis"`, `"Eletrônicos"`).
  - `condition`: opcional (ex.: `"Bom estado"`).
  - `images`: array de URLs ou caminhos. Para fotos no projeto, coloque os arquivos em `public/produtos/` e use caminhos como `"/produtos/sofá.jpg"`.

Depois de alterar o JSON (e/ou adicionar fotos em `public/produtos/`), rode de novo `npm run dev` para ver as mudanças. Para publicar, faça um novo deploy (veja abaixo).

## Deploy grátis

### Vercel

1. Crie um repositório no GitHub e envie o projeto.
2. Acesse [vercel.com](https://vercel.com), faça login e clique em **Add New** → **Project**.
3. Importe o repositório. O Vercel detecta Vite automaticamente.
4. Clique em **Deploy**. O site ficará em `seu-projeto.vercel.app`.

A cada push no GitHub, um novo deploy é feito automaticamente.

### Netlify

1. Suba o projeto no GitHub.
2. Acesse [netlify.com](https://www.netlify.com), **Add new site** → **Import an existing project** → GitHub.
3. Selecione o repositório.
4. Configuração sugerida:
   - **Build command:** `npm run build`
   - **Publish directory:** `dist`
5. **Deploy**. O site ficará em `nome-aleatorio.netlify.app`.

Para deploys automáticos a cada push, use a opção de conexão com o GitHub.

## Build para produção

```bash
npm run build
```

A pasta `dist/` conterá os arquivos estáticos. Você pode enviar essa pasta para qualquer hospedagem de arquivos estáticos (GitHub Pages, Cloudflare Pages, etc.).

## Tecnologias

- React 19 + Vite
- Tailwind CSS
- Lucide React (ícones)
