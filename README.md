# Botanika — Landing Page

Landing page responsiva do aplicativo Android Botanika, construída com HTML, CSS e JavaScript puro.

## Rodar localmente

Você pode abrir `index.html` diretamente no navegador ou iniciar um servidor local:

```bash
python3 -m http.server 5500
```

Depois, acesse http://localhost:5500.

## Estrutura

```text
Botanika-Landing-Page/
├── index.html
├── styles.css
├── script.js
├── Botanika.apk
└── assets/
    ├── favicon.webp
    ├── apple-touch-icon.png
    ├── og-image.jpg
    ├── plant_monstera.webp
    ├── Logos/
    └── Telas/
```

As fotos das plantas foram reaproveitadas dos assets do próprio aplicativo. As duas telas de celular da Hero são mockups HTML/CSS inspirados nas telas reais do app — não são screenshots, então podem ser ajustadas sem editar imagens.

## Botão de download

Os CTAs apontam para a página de Releases do repositório:

`https://github.com/NicoleOG12/Botanika/releases`

Para disponibilizar o APK:
1. Gere o APK de release no Android Studio.
2. Crie uma Release no GitHub do Botanika.
3. Anexe o APK na Release.

Se preferir hospedar o APK em outro lugar, altere os `href` dos links com classe `button-light` e `nav-cta`/CTA correspondentes no `index.html`.

## Publicar

A pasta pode ser publicada diretamente no GitHub Pages, Vercel ou Netlify. Não há etapa de build nem dependências.
