# Workshop: från JavaScript till TypeScript

Träningsloggen är en liten app i vanlig JavaScript, byggd med Vite som i v48. Den fungerar nästan. I dag flyttar du den till TypeScript, en fil i taget, och låter TypeScript hitta buggarna.

Har du en egen u03 som du hellre vill migrera går det lika bra. Stegen är desamma.

## Kom igång

```bash
npm install
npm run dev
```

## Steg 0: Använd appen

Lägg till tre pass: löpning 30 min, styrka 45 min och yoga 20 min. Filtrera på yoga. Skriv ner allt som ser fel ut. Det finns minst fyra fel. Rätta inget än.

## Steg 1: Installera TypeScript

```bash
npm install -D typescript@~6.0.3
```

Vi tar version 6.0, eftersom typescript-eslint i steg 7 inte stöder TypeScript 7 än.

Skapa `tsconfig.json`. Utgå från den som `npm create vite@latest -- --template vanilla-ts` ger, och lägg till två rader så att TypeScript också läser `.js`-filerna:

```json
{
  "compilerOptions": {
    "target": "es2023",
    "module": "esnext",
    "lib": ["ES2023", "DOM"],
    "types": ["vite/client"],
    "skipLibCheck": true,
    "moduleResolution": "bundler",
    "allowImportingTsExtensions": true,
    "verbatimModuleSyntax": true,
    "moduleDetection": "force",
    "noEmit": true,
    "noUnusedLocals": true,
    "noUnusedParameters": true,
    "noFallthroughCasesInSwitch": true,
    "allowJs": true,
    "checkJs": true
  },
  "include": ["src"]
}
```

## Steg 2: Låt TypeScript läsa din JavaScript

```bash
npx tsc
```

Du får runt 35 fel, utan att ha ändrat en rad kod. De flesta är `Parameter 'workouts' implicitly has an 'any' type`. Leta upp felet i `render.js` som säger `Object is possibly 'undefined'`. Vilken av buggarna från steg 0 är det?

## Steg 3: Skriv dina typer

Skapa `src/types.ts` med typen för ett pass. Vilka typer av pass finns? Gör det till en union av literal types, inte `string`.

## Steg 4: En fil i taget, från botten

Byt namn på en fil i taget från `.js` till `.ts`, och rätta felen innan du tar nästa. Börja med filen som inte importerar något av de andra:

1. `workouts.js` → `workouts.ts`. Typa parametrarna och returvärdena. Här sitter två av buggarna.
2. `storage.js` → `storage.ts`. Vad ger `JSON.parse`? Låt det bli `unknown` och skriv en type guard, som i går.
3. `render.js` → `render.ts`.
4. `main.js` → `main.ts`. Ändra också `<script>` i `index.html`. Här måste du hantera att `querySelector` kan ge `null`, och att `FormData` ger strängar.

Importerna ska ha `.ts` på slutet: `import { typeLabel } from './workouts.ts'`.

## Steg 5: Fall som saknas

Gör `typeLabel` till en `switch` med `assertNever` i `default`. Vad säger TypeScript innan du har lagt till yoga?

## Steg 6: Ta bort JavaScript-stödet

Ta bort `allowJs` och `checkJs` ur `tsconfig.json`, och ändra `build` i `package.json` till `tsc && vite build`. Kör `npm run build`.

## Steg 7: ESLint för TypeScript

```bash
npm install -D typescript-eslint
```

Ändra `eslint.config.js` så att den använder `tseslint.configs.recommended`, och kör `npm run lint`.

## Steg 8: Gör om steg 0

Fungerar allt nu? Prova också att ändra i `localStorage` för hand i DevTools (Application → Local Storage) och ladda om.

## Efter workshoppen

- [Migrating from JavaScript (TypeScript-handboken)](https://www.typescriptlang.org/docs/handbook/migrating-from-javascript.html)
