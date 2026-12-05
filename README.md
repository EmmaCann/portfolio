# Portfolio di Emma Cannavò

```sh
npm ci
npm run build
python3 -m http.server 3000 --bind 127.0.0.1 --directory out
```

L’export in `out/` contiene l’anteprima bilingue su `/` e `/en/`. I casi studio risiedono in `/progetti/<slug>/` e `/en/projects/<slug>/`. `npm run lint` verifica il codice.

Il catalogo è in `lib/projects.ts`. Screenshot WebP, demo MP4 e tracce WebVTT sono in `public/media/`. I PDF forniti sono in `public/documents/`. L’anteprima usa `noindex` e comprende i cinque casi studio, incluso ITACA in versione testuale. La demo NutriGest è stata acquisita nell’editor effettivo con un piano sintetico e dati locali. Le schermate universitarie provengono dai file della tesi.

Per un export destinato alla pubblicazione, imposta `PORTFOLIO_MODE=release` e `PORTFOLIO_SITE_URL` con l’origine pubblica, poi imposta `approved: true` nel catalogo per ogni caso i cui materiali sono stati approvati. La build richiede i due CV e almeno un caso studio approvato con media disponibili. In modalità release, `npm run build` rimuove dall’export i file di progetto che nessuna pagina pubblicabile utilizza. Puoi aggiungere la vista mobile di un progetto in `mobile` e una demo con poster in `demo`. Il link alla tesi compare quando il PDF è presente in `public/documents/emma-cannavo-tesi.pdf`.
