# My PokédeX

A React app for browsing the Kanto Pokémon, building a team and comparing Pokémon.

## Features

* Browse 151 Pokémon with search by name or number, a type filter and pages of 12
* Build a team of up to 6 with no duplicates
* View your team on its own page and remove members
* See each Pokémon’s height, weight and primary type, with Previous and Next links
* Compare two Pokémon: base stats, type matchups and level-up attacks
* Play “Who’s That Pokémon?” with all 151 Pokémon
* Save a trainer note about a chosen Pokémon

Your team and trainer note are saved in your browser’s local storage.

## How to run it

You need Node.js installed.

```bash
npm install
npm run dev
```

## Routes

|Route|Page|
|-|-|
|`/`|Roster, team summary and trainer note|
|`/team`|Your team|
|`/pokemon/:id`|Details for one Pokémon|
|`/compare`|Compare two Pokémon|
|`/quiz`|Pokémon quiz|

## Data source

* Pokémon data: PokéAPI
* Artwork: PokeAPI/sprites on GitHub

An internet connection is needed to load the data and images.

## Built with

React, React Router, Tailwind CSS and Vite.



