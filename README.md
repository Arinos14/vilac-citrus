# Vilac Citrus

Site institucional (one-page) da **Vilac Citrus**, empresa do Grupo Vilac Foods responsável pela produção e comercialização de Limão Tahiti. O site apresenta a empresa, o produto, os canais de atendimento comercial e os meios de contato (WhatsApp e e-mail).

Publicado em: **https://www.vilaccitrus.com.br**

## Tecnologias

Site estático, sem etapa de build e sem backend:

- **HTML5** (`index.html`)
- **CSS3** (`css/style.css`) — variáveis CSS, layout com grid/flexbox, efeitos de glassmorphism
- **JavaScript vanilla** (`js/main.js`) — menu mobile, scroll suave, parallax do vídeo do hero e contadores animados
- Bibliotecas via CDN (carregadas diretamente no `<head>` do `index.html`):
  - [GSAP](https://gsap.com/) + ScrollTrigger — animações ligadas ao scroll
  - [Lenis](https://github.com/darkroomengineering/lenis) — smooth scroll

## Estrutura de pastas

```
.
├── index.html              # página única do site (fica na raiz — exigido pelo GitHub Pages)
├── CNAME                   # domínio customizado do GitHub Pages (fica na raiz)
├── css/
│   └── style.css           # estilos gerais
├── js/
│   └── main.js             # comportamento geral
└── assets/
    ├── img/
    │   └── logo-vilac-citrus.png
    └── video/
        └── video2.mp4      # vídeo de fundo do hero
```

## Como publicar (deploy)

O site é publicado via **GitHub Pages**, servindo os arquivos estáticos diretamente da branch `main` — não há build, CI/CD nem etapas intermediárias.

1. Faça o merge das alterações na branch `main`.
2. O GitHub Pages (configurado em Settings → Pages do repositório) publica automaticamente o conteúdo da `main`.
3. O arquivo `CNAME` na raiz mantém o domínio customizado `www.vilaccitrus.com.br` apontado para o Pages.

Importante: **`index.html` e `CNAME` precisam permanecer na raiz do repositório** — é onde o GitHub Pages espera encontrá-los.

## Como testar localmente

Como é um site 100% estático, basta servir a pasta com qualquer servidor HTTP simples (abrir o `index.html` direto no navegador via `file://` pode bloquear o carregamento do vídeo/CSS em alguns navegadores, por isso o recomendado é usar um servidor local):

```bash
# opção 1: Python (já vem instalado na maioria dos sistemas)
python3 -m http.server 8000

# opção 2: Node.js
npx serve .
```

Depois acesse `http://localhost:8000` no navegador e confira:
- o vídeo do hero carrega e toca;
- a logo aparece no cabeçalho;
- o scroll suave e as animações das seções funcionam;
- os links do menu e os botões de contato (WhatsApp/e-mail) abrem corretamente.

## Atualização de setembro de 2026

Timeline interativa em Empresa, mapa da fazenda, embalagens de 4,5 kg e 18 kg para exportação e 600 kg para indústria, calendário de produção, calibres e idiomas português, inglês, espanhol e alemão.

Estilos específicos em `assets/css/`, scripts e traduções em `assets/js/`, fotografias otimizadas em `assets/images/`. Ao alterar textos, atualizar as chaves correspondentes em `assets/js/i18n-data.js`.

O acervo original, guias de tratamento e registros de decisões ficam na pasta local `planejamento/`, excluída do repositório.
