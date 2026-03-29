# Kuraz Backend

## Overview
The Kuraz Backend project is a Node.js application built with TypeScript and Express. It serves as the backend for the Kuraz consultancy platform, providing APIs for services, blogs, destinations, and other pages.

## Project Structure
```
kuraz-backend
├── src
│   ├── server.ts               # Entry point of the application
│   ├── app.ts                  # Express application setup
│   ├── config
│   │   └── index.ts            # Configuration settings
│   ├── routes
│   │   ├── index.ts            # Main routing function
│   │   ├── services.ts         # Routes for services
│   │   ├── blogs.ts            # Routes for blogs
│   │   ├── destinations.ts      # Routes for destinations
│   │   └── pages.ts            # Routes for other pages
│   ├── controllers
│   │   ├── servicesController.ts# Business logic for services
│   │   ├── blogsController.ts   # Business logic for blogs
│   │   ├── destinationsController.ts # Business logic for destinations
│   │   └── pagesController.ts   # Business logic for other pages
│   ├── models
│   │   ├── service.model.ts     # Schema for services
│   │   ├── blog.model.ts        # Schema for blogs
│   │   ├── destination.model.ts  # Schema for destinations
│   │   └── page.model.ts        # Schema for other pages
│   ├── services
│   │   └── dbService.ts        # Database operations
│   ├── middlewares
│   │   └── errorHandler.ts      # Error handling middleware
│   └── utils
│       └── validators.ts        # Data validation utilities
├── tests
│   └── routes
│       ├── services.test.ts     # Unit tests for services routes
│       └── blogs.test.ts        # Unit tests for blogs routes
├── package.json                 # npm configuration
├── tsconfig.json                # TypeScript configuration
├── .env.example                 # Example environment variables
└── README.md                    # Project documentation
```

## Getting Started

### Prerequisites
- Node.js (version 14 or higher)
- npm (Node Package Manager)
- TypeScript

### Installation
1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd kuraz-backend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create a `.env` file based on the `.env.example` file and configure your environment variables. At minimum you must provide a MongoDB connection string:
   ```text
   MONGO_URI=mongodb://localhost:27017/kuraz-backend
   JWT_SECRET=someLongRandomString
   ADMIN_ID=<optional-admin-user-id>
   PORT=5000
   ```

   - `MONGO_URI` (or `MONGODB_URI`) points to your MongoDB server.
   - `JWT_SECRET` is used for signing authentication tokens.
   - `ADMIN_ID` can be used by the admin middleware, although you can also include `isAdmin` in a JWT payload.
   - `PORT` defaults to 5000.

### Running the Application
To start the server, run:
```
npm run start
```

### Testing
To run the tests, use:
```
npm run test
```

## API Endpoints
The backend provides the following API endpoints:

- **Services**
  - `GET /services` - Retrieve all services
  - `POST /services` - Create a new service
  - `GET /services/:id` - Retrieve a specific service
  - `PUT /services/:id` - Update a specific service
  - `DELETE /services/:id` - Delete a specific service

- **Blogs**
  - `GET /blogs` - Retrieve all blogs
  - `POST /blogs` - Create a new blog
  - `GET /blogs/:id` - Retrieve a specific blog
  - `PUT /blogs/:id` - Update a specific blog
  - `DELETE /blogs/:id` - Delete a specific blog

- **Destinations**
  - `GET /destinations` - Retrieve all destinations
  - `POST /destinations` - Create a new destination
  - `GET /destinations/:id` - Retrieve a specific destination
  - `PUT /destinations/:id` - Update a specific destination
  - `DELETE /destinations/:id` - Delete a specific destination

- **Pages**
  - `GET /pages` - Retrieve all pages
  - `POST /pages` - Create a new page
  - `GET /pages/:id` - Retrieve a specific page
  - `PUT /pages/:id` - Update a specific page
  - `DELETE /pages/:id` - Delete a specific page

- **Authentication**
  - `POST /auth/register` - Register a new user
  - `POST /auth/login` - Login with email and password

> All routes are prefixed with `/api` (e.g. `/api/auth/register`).

## Contributing
Contributions are welcome! Please submit a pull request or open an issue for any suggestions or improvements.

## License
This project is licensed under the MIT License.