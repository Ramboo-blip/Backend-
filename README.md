# SakhiSathi - Safety and Incident Reporting Platform

A comprehensive Node.js + Express backend API for reporting and managing safety incidents with real-time alerts and location-based features.

## 🚀 Features

- **User Management**: Registration, authentication, and profile management with JWT
- **Incident Reporting**: Create, read, update, and delete incident reports
- **Real-Time Alerts**: WebSocket-based alerts for incidents within 5km radius
- **Location-Based Filtering**: Find incidents by geographic location and radius
- **Secure Authentication**: JWT with bcrypt password hashing
- **Input Validation**: Comprehensive validation using Joi and express-validator
- **API Documentation**: Auto-generated Swagger/OpenAPI documentation
- **Database**: PostgreSQL with Prisma ORM for type-safe queries
- **Rate Limiting**: Protection against abuse and spam
- **CORS Support**: Configurable cross-origin resource sharing
- **Health Monitoring**: Health check endpoints for system monitoring
- **Docker Support**: Complete containerization with docker-compose

## 🛠 Technology Stack

- **Runtime**: Node.js 18+
- **Framework**: Express.js
- **Database**: PostgreSQL with Prisma ORM
- **Authentication**: JWT (JSON Web Tokens)
- **Password Hashing**: bcrypt
- **Validation**: express-validator + Joi
- **Real-time**: Socket.io
- **Documentation**: Swagger/OpenAPI 3.0
- **Security**: Helmet, CORS, Rate Limiting
- **Logging**: Winston
- **Deployment**: Docker & Docker Compose

## 📋 Prerequisites

- Node.js 18 or higher
- PostgreSQL 12 or higher
- npm or yarn package manager

## 🚀 Quick Start

### 1. Clone the Repository

\`\`\`bash
git clone <repository-url>
cd sakhisathi-backend
\`\`\`

### 2. Install Dependencies

\`\`\`bash
npm install
\`\`\`

### 3. Environment Configuration

Copy the example environment file and configure your settings:

\`\`\`bash
cp .env.example .env
\`\`\`

Update the `.env` file with your configuration:

\`\`\`env
# Database
DATABASE_URL="postgresql://username:password@localhost:5432/sakhisathi_db?schema=public"

# JWT Secret (change this!)
JWT_SECRET="your-super-secret-jwt-key-change-this-in-production"
JWT_EXPIRES_IN="24h"

# Server Configuration
PORT=3000
NODE_ENV="development"

# CORS
CORS_ORIGIN="http://localhost:3000"
\`\`\`

### 4. Database Setup

\`\`\`bash
# Generate Prisma client
npm run db:generate

# Run database migrations
npm run db:migrate

# Seed the database with test data
npm run db:seed
\`\`\`

### 5. Start the Development Server

\`\`\`bash
npm run dev
\`\`\`

The API will be available at `http://localhost:3000`

## 📚 API Documentation

Once the server is running, you can access the interactive API documentation at:
- **Swagger UI**: http://localhost:3000/docs

## 🔧 Available Scripts

- `npm start` - Start production server
- `npm run dev` - Start development server with nodemon
- `npm run db:generate` - Generate Prisma client
- `npm run db:push` - Push schema changes to database
- `npm run db:migrate` - Run database migrations
- `npm run db:seed` - Seed database with test data
- `npm run db:reset` - Reset database (destructive!)
- `npm test` - Run tests
- `npm run lint` - Run ESLint
- `npm run lint:fix` - Fix ESLint issues

## 🐳 Docker Deployment

### Using Docker Compose (Recommended)

\`\`\`bash
# Start all services
docker-compose up -d

# Check logs
docker-compose logs -f app

# Stop services
docker-compose down
\`\`\`

### Using Docker Only

\`\`\`bash
# Build the image
docker build -t sakhisathi-api .

# Run the container
docker run -d \\
  --name sakhisathi-api \\
  -p 3000:3000 \\
  --env-file .env \\
  sakhisathi-api
\`\`\`

## 📡 WebSocket Events

### Client → Server Events

- `authenticate` - Authenticate user with JWT token
- `update_location` - Update user's current location

### Server → Client Events

- `authenticated` - Authentication successful
- `authentication_failed` - Authentication failed
- `incident_alert` - New incident alert within radius
- `status_update` - Incident status update

### Example WebSocket Usage

\`\`\`javascript
const socket = io('http://localhost:3000');

// Authenticate
socket.emit('authenticate', { token: 'your-jwt-token' });

// Update location
socket.emit('update_location', { 
  latitude: 28.6139, 
  longitude: 77.2090 
});

// Listen for incident alerts
socket.on('incident_alert', (data) => {
  console.log('New incident nearby:', data);
});
\`\`\`

## 🔒 Security Features

- **JWT Authentication**: Secure token-based authentication
- **Password Hashing**: bcrypt with salt rounds
- **Rate Limiting**: Configurable request limits per IP
- **Input Validation**: Comprehensive validation for all endpoints
- **CORS Protection**: Configurable origin restrictions
- **Security Headers**: Helmet.js for security headers
- **SQL Injection Protection**: Prisma ORM prevents SQL injection

## 🌐 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - User login
- `POST /api/auth/logout` - User logout
- `GET /api/auth/profile` - Get user profile
- `PUT /api/auth/profile` - Update user profile

### Incidents
- `POST /api/incidents` - Create new incident
- `GET /api/incidents` - List incidents with filtering
- `GET /api/incidents/my` - Get current user's incidents
- `GET /api/incidents/stats` - Get incident statistics
- `GET /api/incidents/:id` - Get incident by ID
- `PATCH /api/incidents/:id/status` - Update incident status
- `DELETE /api/incidents/:id` - Delete incident

### System
- `GET /health` - Health check
- `GET /docs` - API documentation

## 📊 Database Schema

### Users Table
- `id` (UUID) - Primary key
- `name` (String) - User's full name
- `phone` (String) - Unique phone number
- `passwordHash` (String) - Hashed password
- `language` (String) - Preferred language
- `emergencyContacts` (String[]) - Emergency contact numbers
- `createdAt` (DateTime) - Creation timestamp

### Incidents Table
- `id` (UUID) - Primary key
- `userId` (UUID) - Foreign key to users
- `latitude` (Float) - Incident latitude
- `longitude` (Float) - Incident longitude
- `category` (Enum) - Incident category
- `description` (String) - Incident description
- `photoUrl` (String) - Optional photo URL
- `status` (Enum) - Current status
- `createdAt` (DateTime) - Creation timestamp

## 🔍 Monitoring and Logging

### Health Checks
- `GET /health` - System health status
- Database connectivity check
- Service uptime information

### Logging
- Winston logger with configurable levels
- Structured logging with timestamps
- Separate error and combined log files
- Console output in development mode

## 🚦 Error Handling

The API uses consistent error response format:

\`\`\`json
{
  "success": false,
  "data": null,
  "message": "Error message",
  "errors": [
    {
      "field": "fieldName",
      "message": "Validation error message"
    }
  ],
  "statusCode": 400,
  "timestamp": "2024-01-01T00:00:00.000Z"
}
\`\`\`

## 📈 Performance Considerations

- **Database Indexing**: Optimized queries with proper indexes
- **Connection Pooling**: Prisma connection pooling
- **Rate Limiting**: Protection against abuse
- **Pagination**: Efficient data loading
- **Geospatial Queries**: Optimized location-based filtering

## 🔧 Development

### Database Operations

\`\`\`bash
# Create migration
npx prisma migrate dev --name migration_name

# Reset database
npx prisma migrate reset

# Browse data
npx prisma studio
\`\`\`

### Testing with Test Users

After running `npm run db:seed`, you can use these test accounts:

- Phone: `+1234567890`, Password: `password123`
- Phone: `+0987654321`, Password: `password123`

## 🚀 Deployment

### Environment Variables for Production

\`\`\`env
NODE_ENV=production
DATABASE_URL=your-production-database-url
JWT_SECRET=your-secure-jwt-secret
CORS_ORIGIN=https://yourdomain.com
\`\`\`

### Production Checklist

- [ ] Update JWT_SECRET with secure random string
- [ ] Configure production database
- [ ] Set up proper CORS origins
- [ ] Enable rate limiting
- [ ] Set up SSL/TLS certificates
- [ ] Configure reverse proxy (nginx)
- [ ] Set up monitoring and alerting
- [ ] Configure log rotation
- [ ] Set up database backups

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Create a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 📞 Support

For support and questions:
- Create an issue on GitHub
- Email: support@sakhisathi.com

## 🙏 Acknowledgments

- Express.js community
- Prisma team
- Socket.io contributors
- All open source contributors