# CineTalk

A place for the conversations around what you watch. Find a movie, series or anime and join a live room with people watching the same thing.

> **Work in progress.** The frontend is built and the backend is coming next.

## Status

- [x] Frontend (React + Vite, CSS modules): home, browse with filters, search, title details, chat room, history
- [x] Movie data from [TMDB](https://www.themoviedb.org/)
- [ ] Backend: accounts, real live rooms and chat, saved lists (planned)

Chat, room counts and login are mock data for now.

## Run the frontend

```bash
cd movie-app
cp .env.example .env   # add your TMDB read access token
npm install
npm run dev
```
