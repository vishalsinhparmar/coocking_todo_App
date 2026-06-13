# AI Cooking To-Do List & Smart Meal Planner

A production-ready full-stack MERN application for AI-powered meal planning, grocery management, and nutrition tracking.

## 🚀 Features

### Core Functionality
- **AI-Powered Meal Planning**: Generate daily and weekly meal plans based on dietary preferences, fitness goals, and budget
- **Grocery List Management**: Automatic grocery list generation from meal plans
- **Budget Optimization**: Track and optimize food expenses with intelligent suggestions
- **Nutrition Tracking**: Monitor daily nutritional intake with detailed analytics
- **Ingredient Substitution**: Find smart substitutes for unavailable ingredients
- **AI Fridge Mode**: Suggest meals based on available ingredients to reduce food waste

### User Features
- User registration and authentication with JWT
- Profile management with dietary preferences and fitness goals
- Daily and weekly meal planning
- Grocery list creation and management
- Nutrition dashboard with visualizations
- Budget tracking and alerts

### Admin Features
- User management
- Recipe management
- System analytics dashboard
- Ingredient database management

## 🛠 Tech Stack

### Frontend
- **React.js** - UI framework
- **Redux Toolkit** - State management
- **RTK Query** - Data fetching and caching
- **React Router DOM** - Routing
- **Tailwind CSS** - Styling
- **Framer Motion** - Animations
- **Recharts** - Data visualization
- **React Hook Form** - Form management
- **Zod** - Validation
- **Axios** - HTTP client

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM
- **JWT** - Authentication
- **Winston** - Logging
- **Helmet** - Security headers
- **CORS** - Cross-origin resource sharing
- **Express Rate Limit** - Rate limiting

### AI Integration
- **Gemini API** - Google's AI for meal planning
- **OpenAI API** - Alternative AI provider (configurable)

## 📁 Project Structure

```
Cooking_To-Do_List/
├── backend/
│   ├── src/
│   │   ├── config/          # Configuration files
│   │   ├── controllers/     # Route controllers
│   │   ├── middlewares/     # Custom middleware
│   │   ├── models/          # Mongoose schemas
│   │   ├── repositories/    # Database access layer
│   │   ├── routes/          # API routes
│   │   ├── services/        # Business logic layer
│   │   ├── utils/           # Utility functions
│   │   ├── constants/       # Application constants
│   │   ├── swagger/         # API documentation
│   │   ├── app.js           # Express app setup
│   │   └── server.js        # Server entry point
│   ├── .env.example
│   ├── package.json
│   └── .gitignore
├── frontend/
│   ├── src/
│   │   ├── components/      # Reusable components
│   │   ├── pages/           # Page components
│   │   ├── redux/           # Redux store and slices
│   │   ├── hooks/           # Custom hooks
│   │   ├── services/        # API services
│   │   ├── utils/           # Utility functions
│   │   ├── routes/          # Route configuration
│   │   ├── assets/          # Static assets
│   │   ├── constants/       # Application constants
│   │   ├── App.jsx          # Main app component
│   │   ├── main.jsx         # Entry point
│   │   └── index.css        # Global styles
│   ├── .env.example
│   ├── package.json
│   ├── vite.config.js
│   ├── tailwind.config.js
│   └── .gitignore
└── README.md
```

## 🚀 Getting Started

### Prerequisites
- Node.js (v18 or higher)
- MongoDB (local or MongoDB Atlas)
- npm or yarn

### Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create environment file:
```bash
cp .env.example .env
```

4. Configure environment variables in `.env`:
```
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/ai-cooking-todo-list
JWT_SECRET=your_jwt_secret_key_here
JWT_REFRESH_SECRET=your_jwt_refresh_secret_key_here
AI_PROVIDER=gemini
GEMINI_API_KEY=your_gemini_api_key_here
OPENAI_API_KEY=your_openai_api_key_here
CLIENT_URL=http://localhost:3000
```

5. Start the backend server:
```bash
npm run dev
```

The backend will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Create environment file:
```bash
cp .env.example .env
```

4. Configure environment variables in `.env`:
```
VITE_API_URL=http://localhost:5000
VITE_APP_NAME=AI Cooking To-Do List
```

5. Start the frontend development server:
```bash
npm run dev
```

The frontend will run on `http://localhost:3000`

## 🔐 Authentication Flow

1. **Registration**: Users create an account with email and password
2. **Login**: Users receive JWT access and refresh tokens
3. **Protected Routes**: Access tokens are used to authenticate API requests
4. **Token Refresh**: Refresh tokens are used to obtain new access tokens
5. **Logout**: Tokens are cleared from client storage

## 📡 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `POST /api/auth/logout` - Logout user
- `POST /api/auth/refresh-token` - Refresh access token
- `POST /api/auth/forgot-password` - Request password reset
- `POST /api/auth/reset-password/:userId` - Reset password

### Users
- `GET /api/users/profile` - Get user profile
- `PUT /api/users/profile` - Update user profile
- `PUT /api/users/change-password` - Change password
- `DELETE /api/users/account` - Delete account

### Meal Plans
- `POST /api/meal-plans` - Create meal plan
- `GET /api/meal-plans` - Get user meal plans
- `GET /api/meal-plans/:id` - Get specific meal plan
- `PUT /api/meal-plans/:id` - Update meal plan
- `DELETE /api/meal-plans/:id` - Delete meal plan
- `POST /api/meal-plans/weekly` - Generate weekly plan

### Grocery Lists
- `POST /api/grocery-lists` - Create grocery list
- `GET /api/grocery-lists` - Get user grocery lists
- `GET /api/grocery-lists/:id` - Get specific grocery list
- `PUT /api/grocery-lists/:id` - Update grocery list
- `DELETE /api/grocery-lists/:id` - Delete grocery list

### Recipes
- `POST /api/recipes` - Create recipe
- `GET /api/recipes` - Get all recipes
- `GET /api/recipes/:id` - Get specific recipe
- `PUT /api/recipes/:id` - Update recipe
- `DELETE /api/recipes/:id` - Delete recipe

### Ingredients
- `POST /api/ingredients` - Create ingredient
- `GET /api/ingredients` - Get all ingredients
- `GET /api/ingredients/:id` - Get specific ingredient
- `GET /api/ingredients/:name/substitutes` - Get ingredient substitutes

### Budget
- `POST /api/budget/optimize` - Optimize meal plan budget
- `GET /api/budget/daily` - Get daily cost
- `GET /api/budget/weekly` - Get weekly cost
- `GET /api/budget/monthly` - Get monthly cost
- `GET /api/budget/alerts` - Get budget alerts

### Admin
- `GET /api/admin/dashboard` - Get admin dashboard
- `GET /api/admin/users` - Get all users
- `GET /api/admin/analytics` - Get system analytics

## 🗄 Database Schema

### User
- name (String)
- email (String, unique)
- password (String, hashed)
- role (String: user/admin)
- dietaryPreference (String)
- fitnessGoal (String)
- dailyBudget (Number)
- familyMembers (Number)
- cookingTime (Number)

### Recipe
- title (String)
- category (String)
- dietaryType (String)
- ingredients (Array)
- instructions (Array)
- nutrition (Object)
- estimatedCost (Number)

### MealPlan
- userId (ObjectId)
- date (Date)
- budget (Number)
- breakfast (Object)
- lunch (Object)
- dinner (Object)
- totalCalories (Number)
- totalCost (Number)

### GroceryList
- userId (ObjectId)
- mealPlanId (ObjectId)
- items (Array)
- totalCost (Number)
- isCompleted (Boolean)

### Ingredient
- name (String, unique)
- category (String)
- averagePrice (Number)
- substitutes (Array)
- nutrition (Object)

## 🔒 Security Features

- JWT authentication with access and refresh tokens
- Password hashing with bcrypt
- Rate limiting to prevent abuse
- CORS configuration
- Helmet for security headers
- Input validation and sanitization
- MongoDB injection protection
- XSS protection

## 📝 Environment Variables

### Backend (.env)
- `PORT` - Server port (default: 5000)
- `NODE_ENV` - Environment (development/production)
- `MONGODB_URI` - MongoDB connection string
- `JWT_SECRET` - JWT secret key
- `JWT_REFRESH_SECRET` - JWT refresh token secret
- `AI_PROVIDER` - AI provider (gemini/openai)
- `GEMINI_API_KEY` - Gemini API key
- `OPENAI_API_KEY` - OpenAI API key
- `CLIENT_URL` - Frontend URL

### Frontend (.env)
- `VITE_API_URL` - Backend API URL
- `VITE_APP_NAME` - Application name

## 🧪 Testing

Run backend tests:
```bash
cd backend
npm test
```

## 📦 Deployment

### Backend Deployment (Railway/Render)
1. Push backend code to GitHub
2. Connect repository to Railway/Render
3. Set environment variables
4. Deploy

### Frontend Deployment (Vercel)
1. Push frontend code to GitHub
2. Connect repository to Vercel
3. Set environment variables
4. Deploy

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License.

## 👥 Authors

- Development Team

## 🙏 Acknowledgments

- Gemini AI for meal planning capabilities
- OpenAI for alternative AI integration
- The open-source community for the amazing tools and libraries

## 📞 Support

For support, email support@aicooking.com or open an issue in the repository.
