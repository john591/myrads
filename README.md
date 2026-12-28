# Site de Myriads Trading Services

Next.js (App Router) et TypeScript.

    npm install
    npm run dev      # http://localhost:3000

## Où modifier

- `lib/site.ts` : téléphone, WhatsApp, e-mail, horaires, RCCM, et `enLigne`.
- `lib/services.ts` : services et textes. `publie: false` masque une prestation.
- `app/` : une page par dossier.

## Avant la mise en ligne

1. Remplir les champs `null` de `lib/site.ts`.
2. Publier uniquement les prestations dont les autorisations sont obtenues.
3. Copier `.env.example` vers `.env.local` et le remplir : sans cela, le formulaire répond que l'envoi n'est pas activé.
4. Passer `enLigne` à `true` pour autoriser l'indexation.
