import fs from 'node:fs';
import path from 'node:path';

const accueil = fs.readFileSync(path.resolve('Public/accueil_procheartisan.html'), 'utf8');
const cfg = accueil.match(/tailwind\.config=\{[\s\S]*?\}\}<\/script>/);
if (!cfg) throw new Error('no tailwind config');
const configJs = cfg[0].replace('</script>', '');

const index = `<!doctype html>
<html lang="fr">
<head>
  <meta charset="utf-8">
  <title>ProcheArtisan</title>
  <base href="/">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <link rel="icon" type="image/x-icon" href="favicon.ico">
  <link href="https://fonts.googleapis.com" rel="preconnect">
  <link href="https://fonts.gstatic.com" rel="preconnect" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap" rel="stylesheet">
  <link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@24,400,0,0" rel="stylesheet">
  <style>html,body{margin:0;padding:0;}body{overscroll-behavior:none;font-family:'Plus Jakarta Sans',sans-serif;}::-webkit-scrollbar{display:none;}.material-symbols-outlined{font-variation-settings:'FILL' 0,'wght' 400,'GRAD' 0,'opsz' 24;}</style>
  <script src="https://cdn.tailwindcss.com"></script>
  <script>${configJs}</script>
</head>
<body class="bg-surface font-body-md text-on-surface antialiased">
  <app-root></app-root>
</body>
</html>
`;
fs.writeFileSync(path.resolve('src/index.html'), index);
console.log('index.html written', index.length);
