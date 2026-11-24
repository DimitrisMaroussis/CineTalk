# CineTalk

**Movies are better together.** CineTalk is a place for the conversations around what you watch. Find a movie, series or anime and drop into a live room with people watching the same thing: first reactions, theories, favourite scenes, with spoiler levels so nobody gets anything ruined.

> 🚧 **Work in progress.** The frontend is built and runs on real movie data from TMDB. The backend (accounts, real-time chat, saved lists) is next.

![CineTalk home page](docs/screenshots/home.png)

## Screenshots

### Browse and live rooms
Rooms happening right now sit at the top. Below them, the 30 most popular and trending titles of the week, filterable by movies, series and anime and sortable by most talked about, rating or release date.

![Live rooms and browse grid](docs/screenshots/browse.png)

### Title page
Details, genres and runtime from TMDB, plus a spoiler level switch: pick how much you're comfortable seeing and rooms above that level are hidden.

![Title details page](docs/screenshots/details.png)

### Live room
Chat with people in the room. Spoilers stay blurred until you tap to reveal them, and you can mark your own messages as spoilers.

![Chat room](docs/screenshots/room.png)

### On mobile

<img src="docs/screenshots/mobile.png" alt="CineTalk on a phone" width="320">

## Features

- **Discover:** a hero built from today's top trending movie, a featured room, and quick links to popular titles
- **Live now:** a sideways-scrolling row of active rooms
- **Browse:** All / Movies / Series / Anime filters mixing TMDB's popular and trending lists, with sorting
- **Search:** finds movies, series and anime from the navbar or the hero
- **Title pages:** backdrop, poster, rating, synopsis, recommendations and the rooms for that title
- **Spoiler levels:** spoiler free, up to the ending, or everything
- **Chat rooms:** messages, likes, spoiler blur and tap-to-reveal
- **My history:** save titles to your list (kept in the browser for now)
- Responsive down to phone width

## Roadmap

- [x] Frontend: React + Vite with CSS modules
- [x] Real movie, series and anime data from [TMDB](https://www.themoviedb.org/)
- [ ] Backend and database
- [ ] Accounts and login
- [ ] Real-time chat rooms with live people counts
- [ ] Saved lists and history synced to your account
- [ ] Moderation and room rules

Right now the chat, room counts and login are mock data. They become real once the backend is in.

## Tech

- React 19 and Vite
- CSS modules, no UI library
- TMDB API for titles, images and recommendations

## Run it locally

You need Node.js and a free [TMDB API read access token](https://www.themoviedb.org/settings/api).

```bash
cd movie-app
cp .env.example .env   # then paste your token into .env
npm install
npm run dev
```

Then open the address Vite prints, usually http://localhost:5173.

## Project structure

```
movie-app/src/
├── components/   reusable pieces (Navbar, HeroSection, MovieCard, BrowseTitles, …)
└── pages/        Home, MovieDetails, ChatRoom, History
```

---

This product uses the TMDB API but is not endorsed or certified by TMDB.
