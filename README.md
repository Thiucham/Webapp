Thiucham Web App

A Progressive Web App (PWA) for Liangmai song lyrics, covering Hiuna Khomlui, Khristen Madui Lui, and Luisan.

Thiucham brings together Liangmai song collections in one accessible platform, designed for browsing, searching, reading, sharing, and projecting lyrics. Built with React and React Router, it supports both mobile and desktop devices, with offline capabilities and intuitive navigation.

📅 Project

- Type: Progressive Web App (PWA) with client-side routing
- Started: 14 August 2024
- First Release: 30 October 2024 (AppSheet)
- Web Version Launch: January 2026
- Latest Update: 8 December 2026

📂 Collections

- Hiuna Khomlui
- Khristen Madui Lui
- Luisan

✨ Features

- 🔍 Search — Quickly find songs by ID, title, and translation
- 📚 Collection View — Browse songs within each collection
- ⭐ Favourites — Save and access favourite songs
- 📱 Projection Mode — Full-screen, slide-based lyrics display
- 📄 PDF Export & Sharing — Generate and share song lyrics as PDF documents
- 🔗 Lyrics Link Sharing — Share direct links to individual songs or groups of songs
- 👆 Touch Gestures — Swipe between songs and collections
- ⌨️ Keyboard Navigation — Navigate using keyboard controls on desktop
- 🔄 Client-side Routing — Navigate between application views using React Router
- ⚡ Offline Support — Service Worker caching allows the application to work without an internet connection
- 📖 Lyrics Details — Display song metadata, translations, and structured lyrics

📱 Interaction

Mobile

- Swipe left/right to navigate between songs and collections
- Scroll vertically through lyrics
- Tap controls for favourites, projection, sharing, and help
- Share songs through native device sharing where supported
- Open shared lyrics links directly in the application

Desktop

- Use keyboard arrows to navigate
- Use "Space" or "Enter" where supported
- Use "Esc" to close active views
- Mouse interaction is supported throughout the application
- Use browser back and forward navigation to move between application views
- Share lyrics through generated links or PDF documents

🔗 Sharing

Thiucham provides convenient ways to share song lyrics with others.

- Direct Links — Share links to individual songs or groups of songs, allowing recipients to open the corresponding lyrics directly in the application.
- PDF Sharing — Generate PDF documents containing song lyrics for sharing, saving, or offline reference.
- Native Sharing — Use the Web Share API on supported devices and browsers to share links and PDF files through available applications.

🛠️ Tech Stack

- React — User interface
- Vite — Development and build tooling
- React Router — Client-side routing and navigation
- JavaScript — Application logic
- CSS — Styling and responsive layouts
- Service Worker — Offline caching and PWA support
- LocalStorage — Persistent favourites and user preferences
- Web Share API — Native sharing of lyrics links and supported files
- PDF Generation — Creating PDF versions of song lyrics

⚡ Offline Support

Thiucham uses a Service Worker to provide offline functionality.

- Caches essential application resources for offline access.
- Allows previously available application resources to be loaded without an internet connection.
- Supports application updates through updated cached resources.
- Keeps the application accessible even when network connectivity is unavailable.

📦 Data

Each song contains structured information, including:

- Song ID
- Title
- Translation
- Key
- Time Signature
- Lyrics Sections

This structured format helps maintain consistency across collections and supports features such as searching, displaying, sharing, and generating PDF documents from song lyrics.