<div align="center">

<img src="assets/Logos/logo-verde.png" alt="Logo do Botanika" width="120" />

# botanika

### Seu jardim. Seu *próprio* ritmo.

Landing page do **Botanika**, o app gratuito para Android que ajuda você a descobrir plantas,
criar pequenos rituais de cuidado e ver o jardim florescer, um dia de cada vez.

<br />

[![Ver site](https://img.shields.io/badge/ver_o_site-botanika--landing.vercel.app-1e4a31?style=for-the-badge&logo=vercel&logoColor=faf8f2)](https://botanika-landing.vercel.app/)
[![Baixar APK](https://img.shields.io/badge/baixar-APK_para_Android-f4c5d2?style=for-the-badge&logo=android&logoColor=1e4a31)](Botanika.apk)

![HTML5](https://img.shields.io/badge/HTML5-1e4a31?style=flat-square&logo=html5&logoColor=faf8f2)
![CSS3](https://img.shields.io/badge/CSS3-1e4a31?style=flat-square&logo=css3&logoColor=faf8f2)
![JavaScript](https://img.shields.io/badge/JavaScript-1e4a31?style=flat-square&logo=javascript&logoColor=faf8f2)
![Sem dependências](https://img.shields.io/badge/sem_build-sem_depend%C3%AAncias-f4c5d2?style=flat-square&labelColor=1e4a31)
![Responsivo](https://img.shields.io/badge/layout-responsivo-f4c5d2?style=flat-square&labelColor=1e4a31)

✿ &nbsp; ✳ &nbsp; ✿

</div>

## ✿ Sobre

Não é sobre ter o jardim perfeito. É sobre **cultivar momentos**.

Esta landing page apresenta o Botanika com a mesma calma do app: tipografia editorial,
paleta verde e rosa, mockups de celular e microinterações discretas. Tudo feito com
**HTML, CSS e JavaScript puro**, sem frameworks e sem etapa de build.

## ✳ O app

<div align="center">

| Meu Jardim | Rotina e Lembretes | Ficha da Espécie |
|:---:|:---:|:---:|
| <img src="assets/Telas/meu-jardim.webp" alt="Tela Meu Jardim" width="200" /> | <img src="assets/Telas/rotina-lembretes.webp" alt="Tela Rotina e Lembretes" width="200" /> | <img src="assets/Telas/ficha-especie.webp" alt="Tela Ficha da Espécie" width="200" /> |
| Cadastre suas plantas e acompanhe a evolução de cada uma. | Lembretes gentis de rega, luz e adubação. | Guia de luz, rega ideal e dicas para cada espécie. |

</div>

## ✿ Destaques da página

- **Hero** com mockups das telas reais do app e efeito sutil de parallax no desktop
- **Ticker** animado com o manifesto da marca
- **Seções** de experiência, recursos do app e essência, com animações de entrada ao rolar
- **Menu responsivo** acessível: fecha com `Esc` ou ao clicar fora, e usa `aria-expanded`
- **Acessibilidade**: foco visível, `alt` descritivo nas imagens e respeito a `prefers-reduced-motion`
- **SEO e compartilhamento**: meta description, Open Graph e Twitter Card
- **Download direto** do APK a partir dos botões da página

## ✳ Paleta e tipografia

| Cor | Hex | Uso |
|---|---|---|
| ![#1e4a31](https://img.shields.io/badge/-%20%20%20%20%20%20-1e4a31?style=flat-square) Verde floresta | `#1e4a31` | Texto, botões e seções escuras |
| ![#faf8f2](https://img.shields.io/badge/-%20%20%20%20%20%20-faf8f2?style=flat-square) Creme | `#faf8f2` | Fundo da página |
| ![#f4c5d2](https://img.shields.io/badge/-%20%20%20%20%20%20-f4c5d2?style=flat-square) Rosa | `#f4c5d2` | Detalhes e foco sobre fundos escuros |

**Fontes:** [Playfair Display](https://fonts.google.com/specimen/Playfair+Display) nos títulos,
[DM Sans](https://fonts.google.com/specimen/DM+Sans) no texto e
[Give You Glory](https://fonts.google.com/specimen/Give+You+Glory) nos toques manuscritos.

## ✿ Rodando localmente

Não há dependências. Abra o `index.html` no navegador ou suba um servidor local:

```bash
python3 -m http.server 5500
```

Depois, acesse <http://localhost:5500>.

## ✳ Estrutura

```text
Botanika-Landing-Page/
├── index.html                  # Estrutura e conteúdo da página
├── Botanika.apk                # APK para download
├── css/
│   ├── base/
│   │   ├── reset.css           # Reset e estilos globais (html, body, a, img)
│   │   └── accessibility.css   # Foco visível para teclado
│   ├── layout/
│   │   ├── container.css       # .site-shell, .container, .section-pad
│   │   ├── header.css          # Navegação e menu responsivo
│   │   └── footer.css          # Rodapé
│   ├── components/
│   │   ├── brand.css           # Logo + nome (header e footer)
│   │   ├── buttons.css         # Botões e links de ação
│   │   └── section-header.css  # Kicker e títulos de seção
│   ├── sections/
│   │   ├── hero.css            # Texto, botões e nota do hero
│   │   ├── hero-decor.css      # Flores, brilhos e pontos decorativos
│   │   ├── hero-visual.css     # Mockups de celular e cards flutuantes
│   │   ├── ticker.css          # Faixa animada com o manifesto
│   │   ├── experience.css      # Seção "A experiência"
│   │   ├── features.css        # Seção "Recursos do app"
│   │   ├── quote.css           # Seção "Nossa essência"
│   │   └── download.css        # Seção de download
│   └── utils/
│       ├── animations.css      # Keyframes e efeito .reveal
│       └── reduced-motion.css  # prefers-reduced-motion (carregar por último)
├── js/
│   ├── reveal.js               # Animações de entrada ao rolar
│   ├── menu.js                 # Menu responsivo (Esc, clique fora, aria-expanded)
│   └── parallax.js             # Parallax sutil dos mockups no desktop
└── assets/
    ├── Logos/                  # Logos (verde e rosa)
    ├── Telas/                  # Telas do app em .webp
    ├── plant_monstera.webp
    ├── og-image.jpg            # Imagem de compartilhamento (1200×630)
    ├── apple-touch-icon.png
    └── favicon.webp
```

### Convenções do CSS

- **Uma pasta por responsabilidade:** `base` → `layout` → `components` → `sections` → `utils`.
- **Media queries ficam junto do componente/seção** a que pertencem, no fim de cada arquivo.
- **A ordem dos `<link>` no `index.html` importa** (cascata do CSS). Ao criar um arquivo novo, mantenha
  `utils/animations.css` e `utils/reduced-motion.css` por último.
- Nova seção da página? Crie `css/sections/nome.css` e adicione o `<link>` antes de `utils/`.

## ✿ Download do app

Os botões da página baixam o arquivo [`Botanika.apk`](Botanika.apk) (cerca de 18 MB).
Para instalar no Android, permita a instalação de apps de fontes desconhecidas quando o sistema solicitar.

Para atualizar o app, substitua o arquivo `Botanika.apk` na raiz do projeto.

## ✳ Publicação

A pasta pode ser publicada como está no **Vercel**, **Netlify** ou **GitHub Pages**.
A versão em produção está em <https://botanika-landing.vercel.app/>.

Se mudar o domínio, atualize as URLs de `canonical`, `og:url`, `og:image` e `twitter:image` no `<head>` do `index.html`.

## ✿ Projeto relacionado

O código do aplicativo está em [NicoleOG12/Botanika](https://github.com/NicoleOG12/Botanika).

<div align="center">

<br />

✿ &nbsp; ✳ &nbsp; ✿

**Feito com carinho para quem ama ver a vida crescer.**

<sub>Botanika · Deixe a vida florescer</sub>

</div>
