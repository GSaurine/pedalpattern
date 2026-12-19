# PedalPattern · site de download

Página pública de apresentação e download da aplicação. HTML, CSS e JavaScript simples, sem compilação nem dependências: a pasta inteira pode ser publicada como está em qualquer alojamento estático (Cloudflare Pages, Netlify, GitHub Pages, Vercel ou um servidor próprio).

## Ver no computador

Abrir `index.html` no navegador funciona. Para um servidor local (recomendado, para as fontes e caminhos se comportarem como em produção):

```bash
cd site
npx serve .            # ou: python -m http.server 8080
```

## Estrutura

```text
site/
├── index.html        # a página (secções pela ordem do guia de marca, secção 14)
├── privacidade.html  # política de privacidade (RGPD), ligada no rodapé e nas Perguntas
├── termos.html       # termos de utilização e de venda (planos, teste grátis, pagamentos)
├── css/styles.css    # tokens da marca + estilos
├── js/main.js        # versão, links de download e deteção do sistema operativo
├── assets/           # símbolo, favicon e ícone (copiados da app)
└── fonts/            # Inter (OFL), servida localmente, sem pedidos a terceiros
```

## Publicar uma versão

Os botões de download mostram **Em breve** enquanto não houver instaladores. Quando houver:

1. Gerar os instaladores na app: `npm run tauri build` (Windows produz `.msi`/`.exe`, macOS produz `.dmg`).
2. Alojá-los (por exemplo, nos Releases do GitHub ou num bucket).
3. Em `js/main.js`, atualizar `RELEASE.version` e preencher `url` (e `size`, opcional) de cada sistema.

## Por fazer

- Capturas de ecrã reais da aplicação (o guia pede capturas reais em vez de ilustrações).
- Domínio e `og:image` com URL absoluto quando o site for publicado.
- `privacidade.html` e `termos.html`: preencher os campos entre parênteses retos (nome, NIF, morada, emails de contacto e de privacidade, entidade de resolução alternativa de litígios) antes de publicar, e pedir a revisão de um jurista. Depois de mudar estes ficheiros, copiá-los para `app/public/legal/` (a aplicação mostra essas cópias).
- Assinatura de código dos instaladores (Windows e macOS) antes do primeiro download público.
