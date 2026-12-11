# Portfólio · Osmar Souto

Landing page pessoal. Vue 3 + TypeScript + Tailwind CSS 4 + Vite. PT-BR / EN.

## Rodar

```bash
nvm use        # Node 22
npm install
npm run dev    # http://localhost:5173
npm run build  # type-check + build em dist/
```

## Editar conteúdo

Tudo fica em `src/data/profile.ts`: perfil, contatos, sobre, serviços, stack, projetos, experiência e textos da interface.
Campos de contato vazios não aparecem no site. Para o CV, coloque o PDF em `public/cv.pdf` e use `cv: '/cv.pdf'`.

## Deploy na Vercel

Opção 1, pelo GitHub:
1. Crie um repositório e faça push deste projeto.
2. Em vercel.com, **Add New > Project**, importe o repositório. A Vercel detecta Vite (`vercel.json` já define build e `dist`).

Opção 2, pela CLI:
```bash
npm i -g vercel
vercel          # preview
vercel --prod   # produção
```

## Currículo

Fonte em `cv/cv.html` (A4, 1 página). Depois de editar, gere o PDF (Chrome: Imprimir > Salvar como PDF, margens nenhuma)
e salve em `public/cv-osmar-souto.pdf`, que é o arquivo do botão "Baixar CV".
