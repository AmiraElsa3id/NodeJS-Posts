# Node.js REST API

A RESTful API built with Node.js, Express, and MongoDB following MVC architecture. This project provides endpoints for managing users and posts with proper validation, error handling, and logging.

## Features

- **User Management**: Create, read, update, and delete users
- **Post Management**: Create, read, update, and delete posts
- **Validation**: Request validation using Joi schemas
- **Error Handling**: Centralized error handling middleware
- **Logging**: HTTP request logging with Morgan
- **CORS**: Cross-Origin Resource Sharing enabled
- **MongoDB Integration**: Database operations using Mongoose

## Prerequisites

- Node.js (v14 or higher)
- MongoDB (local instance or MongoDB Atlas)

## Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd Lec
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
```bash
cp .env.example .env
```

4. Configure your `.env` file:
```
MONGODB_URI=mongodb://localhost:27017/your-database-name
PORT=3000
```

## Running the Application

Start the server:
```bash
npm start
```

The server will start on the port specified in your `.env` file (default: 3000).

## API Endpoints

### Users

- `GET /users` - Get all users
- `GET /users/:id` - Get a specific user by ID
- `POST /users` - Create a new user
- `PUT /users/:id` - Update a user by ID
- `DELETE /users/:id` - Delete a user by ID

### Posts

- `GET /posts` - Get all posts
- `GET /posts/:id` - Get a specific post by ID
- `POST /posts` - Create a new post
- `PUT /posts/:id` - Update a post by ID
- `DELETE /posts/:id` - Delete a post by ID

## Project Structure

```
Lec/
├── controllers/          # Route controllers
│   ├── postController.js
│   └── userController.js
├── data/                 # Sample data files
│   ├── posts.json
│   └── users.json
├── middlewares/          # Custom middleware
│   ├── errorHandler.js
│   ├── requestLogger.js
│   └── validate.js
├── models/               # Mongoose models
│   ├── postModel.js
│   └── userModel.js
├── routers/              # API routes
│   ├── postRouter.js
│   └── userRouter.js
├── services/             # Business logic
│   ├── postServices.js
│   └── userServices.js
├── utils/                # Utility functions
│   └── APIError.js
├── validations/          # Joi validation schemas
│   ├── postValidation.js
│   └── userValidation.js
├── .env.example          # Environment variables template
├── .gitignore
├── index.js              # Application entry point
├── package.json
└── README.md
```

## Dependencies

- **express**: Web framework
- **mongoose**: MongoDB object modeling
- **cors**: Cross-Origin Resource Sharing
- **dotenv**: Environment variable management
- **morgan**: HTTP request logger
- **joi**: Data validation
- **typescript**: TypeScript support

## Error Handling

The API uses centralized error handling middleware that returns consistent error responses with appropriate HTTP status codes.

## Validation

All incoming requests are validated using Joi schemas defined in the `validations` directory to ensure data integrity.

## License

MIT
