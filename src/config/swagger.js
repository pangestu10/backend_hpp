import swaggerJsdoc from 'swagger-jsdoc';

const options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'HPP Calculator API',
      version: '1.0.0',
      description: `
Backend API for:
- HPP Calculation
- Sales Report
- AI Business Insight
- Firebase Authentication
- Supabase PostgreSQL
      `
    },
    servers: [
      {
        url: 'http://localhost:3000/api',
        description: 'Local server'
      }
    ],
    components: {
      securitySchemes: {
        BearerAuth: {
          type: 'http',
          scheme: 'bearer',
          bearerFormat: 'JWT'
        }
      }
    },
    security: [
      {
        BearerAuth: []
      }
    ]
  },
  apis: [
    './src/routes/*.js'
  ]
};

export const swaggerSpec = swaggerJsdoc(options);
