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

Lägg till ett script i `package.json` så att du kan köra typkontrollen:

```json
"scripts": {
  "typecheck": "tsc"
}
```

Behåll de scripts som redan finns och lägg bara till raden.

## Steg 2: Låt TypeScript läsa din JavaScript

```bash
npm run typecheck
```

Du får runt 35 fel, utan att ha ändrat en rad kod. De flesta är `Parameter 'workouts' implicitly has an 'any' type`. Gå igenom felen. Kan du koppla något av dem till buggarna du skrev ner i steg 0?

## Steg 3: Skriv dina typer

Skapa `src/types.ts` med typen för ett pass. Vilka typer av pass finns? Gör det till en union av literal types, inte `string`.

## Steg 4: En fil i taget, från botten

Byt namn på en fil i taget från `.js` till `.ts`, och rätta felen innan du tar nästa. Börja med filen som inte importerar något av de andra:

1. `workouts.js` → `workouts.ts`. Typa parametrarna och returvärdena. Här sitter två av buggarna.
2. `storage.js` → `storage.ts`. Hovra över `JSON.parse`. Den ger `any`, så skriv `as Workout[]` på resultatet tills vidare. `as` säger till TypeScript att lita på dig, men kontrollerar ingenting. Vad det betyder ser du i steg 8.
3. `render.js` → `render.ts`.
4. `main.js` → `main.ts`. Ändra också `<script>` i `index.html`. Här måste du hantera att `querySelector` kan ge `null`, och att `FormData` ger strängar. För värdet från `<select>` räcker `as WorkoutType` i dag.

Importerna ska ha `.ts` på slutet: `import { typeLabel } from './workouts.ts'`.

## Steg 5: Fall som saknas

Gör `typeLabel` till en `switch`, med ett `case` per typ av pass. Klistra in den här funktionen och anropa den i `default`:

```ts
const assertNever = (value: never): never => {
  throw new Error(`Ohanterat fall: ${JSON.stringify(value)}`);
};
```

`never` är typen för något som inte kan finnas. Har du hanterat alla typer av pass kan `type` aldrig hamna i `default`, och då går anropet igenom. Vad säger TypeScript innan du har lagt till yoga? Vi går igenom `assertNever` ordentligt nästa vecka.

## Steg 6: Ta bort JavaScript-stödet

Ta bort `allowJs` och `checkJs` ur `tsconfig.json`. Ändra sedan `build` i `package.json`, så att bygget stoppas om det finns typfel:

```json
"build": "tsc && vite build"
```

Kör `npm run build`.

## Steg 7: ESLint för TypeScript

ESLint finns redan, men kan bara läsa JavaScript. Nu när alla filer är `.ts` lägger vi till stödet för TypeScript.

```bash
npm install -D typescript-eslint
```

Ändra `eslint.config.js` så att den använder `tseslint.configs.recommended`, och kör `npm run lint`.

Ändra till sist `check` i `package.json`, så att den kör både TypeScript och ESLint:

```json
"check": "tsc && eslint ."
```

Kör `npm run check`. Nu ska scripten se ut så här:

```json
"scripts": {
  "dev": "vite",
  "build": "tsc && vite build",
  "preview": "vite preview",
  "lint": "eslint .",
  "format": "prettier --write .",
  "typecheck": "tsc",
  "check": "tsc && eslint ."
}
```

## Steg 8: Gör om steg 0

Fungerar allt nu? Prova också att ändra i `localStorage` för hand i DevTools (Application → Local Storage), till exempel `"minutes": "lång"`, och ladda om. Vad händer?

Det här felet hittar TypeScript inte, eftersom `as` bara är ett löfte. Nästa vecka gör vi en riktig kontroll med `unknown` och en egen type guard.

## Extra: en riktig kontroll

Byt `as Workout[]` mot `unknown` och skriv en funktion `isWorkout(value: unknown): value is Workout` som kontrollerar alla fält. Använd den med `data.filter(isWorkout)`. Läs om [type predicates i handboken](https://www.typescriptlang.org/docs/handbook/2/narrowing.html#using-type-predicates).

## Efter workshoppen

- [Migrating from JavaScript (TypeScript-handboken)](https://www.typescriptlang.org/docs/handbook/migrating-from-javascript.html)
