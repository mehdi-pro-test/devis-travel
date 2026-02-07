# devis-travel

POC complet pour collecter des demandes de devis (front) → stocker en base (API) → traiter via un worker (BullMQ) et un automate Playwright.

> **Note**: Les scripts Playwright contiennent des **TODO sélecteurs** à remplacer par les bons sélecteurs réels des sites (Qantas, KLM, Air France, point.me).

## Démarrage rapide (Docker)

1. Copier l'exemple d'env :
   ```bash
   cp .env.example .env
   ```
2. Lancer :
   ```bash
   docker compose up -d --build
   ```
3. Front dispo sur http://localhost:8080
4. API dispo sur http://localhost:3000

## Flux
- Le front (formulaire) poste un devis → `POST /api/quotes`
- L'API valide, insère en DB, pousse un job dans la queue `quotes`
- Le worker consomme, applique les **règles métier** (DXB↔AMS → Qantas, DXB → Qantas, AMS → KLM, CDG → Air France, sinon → point.me), exécute Playwright (TODO sélecteurs), puis met à jour le statut et les résultats.
- Le front peut suivre `GET /api/quotes/:id`

## Règles métier initiales
1. DXB ↔ AMS → `qantas`
2. Si DXB impliqué → `qantas`
3. Si AMS impliqué (hors cas DXB) → `klm`
4. Si CDG impliqué → `airfrance`
5. Sinon → `pointme`

Tu peux modifier `worker/src/rules/rules.config.ts`.

## Variables d'environnement
Voir `.env.example`.

## Migrations
L'API applique la migration SQL au démarrage si `RUN_MIGRATIONS=true`.

## Limitations
- Les handlers Playwright sont des squelettes avec `TODO` pour les sélecteurs.
- Aucun secret ni login intégré.

