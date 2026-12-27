## Text Translator

A modern and responsive text translation web application built using React.js and Tailwind CSS. It allows users to translate text from English into multiple languages using the Google Translate API through RapidAPI

----

## Features

- Translate text from English into multiple languages.
- Support for Hindi, Marathi, Spanish, French, German, and Japanese.
- Real-time translation through API integration.
- Simple and user-friendly interface.
- Responsive design for different screen sizes.
- Loading state while translation is in progress.
- Input validation to prevent empty text submissions.
----

## Technology Stack

| Technology | Purpose |
|---|---|
| React.js | Building the user interface |
| JavaScript | Application logic and API integration |
| Tailwind CSS | Styling and responsive design |
| Vite | Development server and build tool |
| RapidAPI | Accessing the Google Translate API |
| React Hooks | State management and side effects |


----
## React Concepts Used

- "useState" – Manages input text, selected language, translated text, and loading state.
- "async/await" – Handles asynchronous API requests.
- "fetch()" – Sends requests to the translation API.
- Conditional Rendering – Displays loading messages and translation results based on application state.
  
-----

## API Integration

This project uses the Google Translate API available through RapidAPI to process translation requests.

- Method: POST
- Endpoint: "/api/v1/translator/text"
- Source language: English
- Target language: Selected by the user


## Internship Project

Developed as part of the QSkill Frontend Development Internship to gain practical experience with React.js, Tailwind CSS, API integration, asynchronous JavaScript, and responsive web development.
