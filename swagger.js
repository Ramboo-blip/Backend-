const swaggerJsdoc = require('swagger-jsdoc');
const swaggerUi = require('swagger-ui-express');

const options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'SakhiSathi API',
      version: '1.0.0',
      description: 'Safety and Incident Reporting Platform API',
      contact: {
        name: 'SakhiSathi Team',
        email: 'support@sakhisathi.com',
      },
      license: {
        name: 'MIT',
        url: 'https://opensource.org/licenses/MIT',
      },
    },
    servers: [
      {
        url: process.env.API_URL || 'http://localhost:3000',
        description: 'Development server',
      },
    ],
    components: {
      securitySchemes: {
        bearerAuth: {
          type: 'http',
          scheme: 'bearer',
          bearerFormat: 'JWT',
        },
      },
    },
    tags: [
      {
        name: 'Authentication',
        description: 'User authentication endpoints',
      },
      {
        name: 'Incidents',
        description: 'Incident reporting and management endpoints',
      },
      {
        name: 'Health',
        description: 'System health check endpoints',
      },
    ],
  },
  apis: [
    './src/routes/*.js',
    './src/app.js',
  ],
};

const specs = swaggerJsdoc(options);

const swaggerOptions = {
  explorer: true,
  customCss: `
    .swagger-ui .topbar { display: none }
    .swagger-ui .info hgroup.main h2 { color: #3b82f6; }
    .swagger-ui .info .title { color: #1f2937; }
  `,
  customSiteTitle: 'SakhiSathi API Documentation',
};

module.exports = {
  serve: swaggerUi.serve,
  setup: swaggerUi.setup(specs, swaggerOptions),
  specs,
};