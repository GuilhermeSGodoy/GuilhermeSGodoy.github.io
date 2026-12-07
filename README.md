# Portfólio — Guilherme Godoy

Página pessoal publicada em https://guilhermesgodoy.github.io.

## Tecnologias

- [Angular](https://angular.dev) + TypeScript, com pré-renderização estática (SSG)
- [Transloco](https://jsverse.gitbook.io/transloco) para internacionalização (português e inglês)
- SCSS
- GitHub Pages, com deploy automático via GitHub Actions

## Desenvolvimento

Requer Node.js 24.15 ou superior.

```bash
npm install
npm start        # servidor de desenvolvimento em http://localhost:4200
npm test         # testes unitários (Vitest)
npm run build    # build de produção em dist/GuilhermeSGodoy.github.io/browser
```

## Traduções

Os textos ficam em `src/i18n/pt.json` e `src/i18n/en.json`. Toda chave nova deve ser adicionada aos dois arquivos.

## Deploy

Todo push na `main` dispara o workflow [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml), que roda os testes, gera o build e publica no GitHub Pages. Pull requests rodam testes e build, sem publicar.
