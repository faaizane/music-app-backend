# Music App Backend

A Node.js backend application for a music streaming service, built with Express.js, MongoDB, and JWT authentication. It allows users to register, login, upload music files, create albums, and retrieve music and album data.

## Features

- User authentication (register, login, logout) with JWT tokens and role-based access (user/artist).
- Music upload and management for artists.
- Album creation and retrieval.
- File storage integration (e.g., cloud storage via [`storage.service.js`](src/services/storage.service.js)).

## Technologies Used

- Express.js
- MongoDB with Mongoose
- JWT for authentication
- bcryptjs for password hashing
- Multer for file uploads
- ImageKit for storing files
- dotenv for environment variables
