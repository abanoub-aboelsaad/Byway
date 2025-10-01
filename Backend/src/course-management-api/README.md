# Course Management API

This project is a Course Management API built with Node.js and Express. It provides an admin panel for managing courses and instructors, as well as a user interface for browsing and purchasing courses.

## Features

- **Admin Panel**: 
  - Manage instructors (CRUD operations)
  - Manage courses (CRUD operations)
  - View dashboard statistics (number of courses, categories, instructors, and subscriptions)

- **User Interface**:
  - Browse courses
  - Add courses to shopping cart
  - Purchase courses

## Technologies Used

- Node.js
- Express
- MongoDB (or any other database of choice)
- Mongoose (for MongoDB object modeling)
- JWT (for authentication)
- dotenv (for environment variables)

## Installation

1. Clone the repository:
   ```
   git clone <repository-url>
   ```

2. Navigate to the project directory:
   ```
   cd course-management-api
   ```

3. Install dependencies:
   ```
   npm install
   ```

4. Create a `.env` file in the root directory and add your environment variables:
   ```
   DATABASE_URL=<your-database-url>
   JWT_SECRET=<your-jwt-secret>
   ```

5. Start the application:
   ```
   npm start
   ```

## API Endpoints

### Admin Routes
- `POST /admin/instructors` - Add a new instructor
- `GET /admin/instructors` - Get all instructors
- `PUT /admin/instructors/:id` - Update an instructor
- `DELETE /admin/instructors/:id` - Delete an instructor
- `GET /admin/dashboard` - Get dashboard statistics

### Auth Routes
- `POST /auth/register` - Register a new user
- `POST /auth/login` - Login a user

### Course Routes
- `POST /courses` - Add a new course
- `GET /courses` - Get all courses
- `PUT /courses/:id` - Update a course
- `DELETE /courses/:id` - Delete a course

### User Routes
- `GET /users/courses` - Browse courses
- `POST /users/cart` - Add course to cart
- `POST /users/checkout` - Checkout and purchase courses

## Contributing

Contributions are welcome! Please open an issue or submit a pull request.

## License

This project is licensed under the MIT License.