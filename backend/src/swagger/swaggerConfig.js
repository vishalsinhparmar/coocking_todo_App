const swaggerJsdoc = require('swagger-jsdoc');

const options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'AI Cooking To-Do List API',
      version: '1.0.0',
      description: 'Production-ready API for AI-powered meal planning and grocery management',
      contact: {
        name: 'API Support',
        email: 'support@aicooking.com',
      },
    },
    servers: [
      {
        url: 'http://localhost:5000',
        description: 'Development server',
      },
      {
        url: 'https://api.aicooking.com',
        description: 'Production server',
      },
    ],
    components: {
      schemas: {
        User: {
          type: 'object',
          properties: {
            name: { type: 'string' },
            email: { type: 'string', format: 'email' },
            role: { type: 'string', enum: ['user', 'admin'] },
            dietaryPreference: { type: 'string' },
            fitnessGoal: { type: 'string' },
            dailyBudget: { type: 'number' },
          },
        },
        MealPlan: {
          type: 'object',
          properties: {
            userId: { type: 'string' },
            date: { type: 'string', format: 'date' },
            budget: { type: 'number' },
            dietaryPreference: { type: 'string' },
            fitnessGoal: { type: 'string' },
            totalCalories: { type: 'number' },
            totalCost: { type: 'number' },
          },
        },
        GroceryList: {
          type: 'object',
          properties: {
            userId: { type: 'string' },
            items: {
              type: 'array',
              items: {
                type: 'object',
                properties: {
                  name: { type: 'string' },
                  quantity: { type: 'number' },
                  unit: { type: 'string' },
                  estimatedCost: { type: 'number' },
                },
              },
            },
            totalCost: { type: 'number' },
          },
        },
        Recipe: {
          type: 'object',
          properties: {
            title: { type: 'string' },
            category: { type: 'string' },
            dietaryType: { type: 'string' },
            ingredients: { type: 'array' },
            instructions: { type: 'array' },
            nutrition: { type: 'object' },
            estimatedCost: { type: 'number' },
          },
        },
        Error: {
          type: 'object',
          properties: {
            success: { type: 'boolean', example: false },
            message: { type: 'string' },
            errors: { type: 'array', items: { type: 'object' } },
          },
        },
      },
      securitySchemes: {
        bearerAuth: {
          type: 'http',
          scheme: 'bearer',
          bearerFormat: 'JWT',
        },
      },
    },
    security: [
      {
        bearerAuth: [],
      },
    ],
  },
  apis: ['./src/routes/*.js', './src/swagger/*.yaml'],
};

const specs = swaggerJsdoc(options);

module.exports = specs;
