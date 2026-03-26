# SmartfarmHub - Architecture & Features

## System Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                     Client (React + Tailwind)                │
│  ┌──────────────────────────────────────────────────────┐   │
│  │  Pages: Marketplace | Equipment | Jobs | Monitoring  │   │
│  │         Admin Dashboard | Auth Pages                  │   │
│  └──────────────────────────────────────────────────────┘   │
│  ┌──────────────────────────────────────────────────────┐   │
│  │  Services: API calls | Auth Context | Geolocation    │   │
│  │  Components: Cards | Maps | Forms | Charts           │   │
│  └──────────────────────────────────────────────────────┘   │
└──────────────────────────────────────────────────────────────┘
                            ↕
                    (HTTP/REST API)
                            ↕
┌──────────────────────────────────────────────────────────────┐
│                Server (Node.js + Express)                    │
│  ┌──────────────────────────────────────────────────────┐   │
│  │  Routes: Auth | Products | Equipment | Jobs | Monitor│   │
│  │          Admin | Health Check                        │   │
│  └──────────────────────────────────────────────────────┘   │
│  ┌──────────────────────────────────────────────────────┐   │
│  │  Controllers: Request handlers & business logic      │   │
│  │  Services: Plant monitoring intelligence             │   │
│  │  Middleware: Auth, error handling, CORS              │   │
│  └──────────────────────────────────────────────────────┘   │
└──────────────────────────────────────────────────────────────┘
                            ↕
┌──────────────────────────────────────────────────────────────┐
│              Database (MongoDB with Geospatial)              │
│  ┌──────────────────────────────────────────────────────┐   │
│  │  Collections:                                         │   │
│  │  • users (with 2dsphere index on location)          │   │
│  │  • products (with 2dsphere index on location)       │   │
│  │  • equipment (with 2dsphere index on location)      │   │
│  │  • jobs (with 2dsphere index on location)           │   │
│  │  • plantmonitoring                                   │   │
│  └──────────────────────────────────────────────────────┘   │
└──────────────────────────────────────────────────────────────┘
```

## Core Features Deep Dive

### 1. Location-Based Services

**Technology Stack:**
- MongoDB Geospatial Indexes (2dsphere)
- Haversine Formula for distance calculation
- HTML5 Geolocation API for browser location
- Google Maps API for visualization

**Implementation:**
```javascript
// MongoDB Query for nearby products
db.products.find({
  "location.coordinates": {
    $near: {
      $geometry: {
        type: "Point",
        coordinates: [longitude, latitude]
      },
      $maxDistance: radiusInMeters
    }
  }
})
```

### 2. Smart Plant Monitoring

**Health Monitoring Parameters:**
- Soil Moisture (0-100%)
- Temperature (°C)
- Humidity (0-100%)
- Crop-specific thresholds
- Multi-factor health scoring

**Smart Recommendations:**
- Irrigation alerts
- Fertilizer suggestions
- Pest control warnings
- Temperature management tips

**Health Score Calculation:**
```
Health Score = (Moisture Health + Temp Health + Humidity Health) / 3
- 80-100: Excellent
- 60-79: Good
- 40-59: Fair
- 0-39: Poor
```

### 3. Real-Time Features

**Current Implementation:**
- Location-based filtering
- Immediate search results
- Dynamic alerts
- Real-time recommendations

**Future Enhancements:**
- WebSocket for live notifications
- Real-time chat with farmers/buyers
- IoT sensor integration for live data

### 4. Admin Dashboard Analytics

**Metrics Tracked:**
- User distribution by role
- Product inventory status
- Equipment rental trends
- Job posting statistics
- Platform ratings

**Admin Controls:**
- User account management
- Content moderation
- Activity monitoring
- System performance metrics

## API Request/Response Examples

### Create Product

**Request:**
```json
POST /api/products
Content-Type: application/json
Authorization: Bearer <token>

{
  "name": "Fresh Tomatoes",
  "category": "agri",
  "price": 25,
  "quantity": 100,
  "unit": "kg",
  "description": "Organic fresh tomatoes from farm",
  "latitude": 28.7041,
  "longitude": 77.1025,
  "address": "Delhi, India"
}
```

**Response:**
```json
{
  "message": "Product created successfully",
  "product": {
    "_id": "507f1f77bcf86cd799439011",
    "name": "Fresh Tomatoes",
    "category": "agri",
    "price": 25,
    "quantity": 100,
    "sellerId": "507f1f77bcf86cd799439012",
    "location": {
      "type": "Point",
      "coordinates": [77.1025, 28.7041]
    },
    "status": "available",
    "rating": 0,
    "createdAt": "2024-03-25T10:30:00Z"
  }
}
```

### Get Nearby Products

**Request:**
```
GET /api/products/nearby?latitude=28.7041&longitude=77.1025&radius=10&category=agri
Authorization: Bearer <token>
```

**Response:**
```json
{
  "count": 5,
  "products": [
    {
      "_id": "507f1f77bcf86cd799439011",
      "name": "Fresh Tomatoes",
      "price": 25,
      "quantity": 100,
      "distance": 2.5,
      "location": {
        "address": "Delhi, India"
      },
      "seller": {
        "_id": "507f1f77bcf86cd799439012",
        "name": "Rajesh Kumar",
        "phone": "9876543210"
      }
    }
  ]
}
```

## Database Schema Relationships

```
User
├── farmDetails (specific to farmers)
└── location (GeoJSON Point)

Product
├── sellerId → User
├── location (GeoJSON Point)
└── reviews[] → references buyerId

Equipment
├── ownerId → User
├── location (GeoJSON Point)
└── availability[]

Job
├── farmerId → User
├── location (GeoJSON Point)
└── applicants[]
    └── workerId → User

PlantMonitoring
├── farmerId → User
├── location (GeoJSON Point)
├── alerts[]
└── recommendations[]
```

## Authentication Flow

```
1. User Registration
   └─> Hash password → Save to DB → Generate JWT token

2. User Login
   └─> Find user → Compare password → Generate JWT token → Return to client

3. Protected Routes
   └─> Extract token from headers → Verify token → Grant access

4. Token Refresh
   └─> Check expiration → Generate new token
```

## Error Handling

**Standard Error Response:**
```json
{
  "message": "Error description",
  "statusCode": 400,
  "timestamp": "2024-03-25T10:30:00Z"
}
```

**Common Status Codes:**
- 200: Success
- 201: Created
- 400: Bad Request
- 401: Unauthorized
- 403: Forbidden
- 404: Not Found
- 500: Server Error

## Performance Considerations

### Database Optimization
- Geospatial indexes for location queries
- Indexed fields for frequent searches
- Pagination for large datasets
- Query optimization for joins

### Frontend Optimization
- Code splitting with React Router
- Lazy loading for components
- Image optimization
- Skeleton screens for loading states
- Local storage caching for auth tokens

### API Optimization
- Response compression
- Caching headers
- Rate limiting
- Connection pooling

## Security Measures

### Authentication
- JWT token-based auth
- Password hashing with bcryptjs
- Secure token expiration (7 days)

### Authorization
- Role-based access control
- Endpoint protection with middleware
- Admin-only operations

### Data Protection
- HTTPS in production
- Input validation
- SQL injection prevention (using mongoose)
- CORS configuration

### Audit & Logging
- User activity logging
- API request logging
- Error tracking
- Admin action logging

## Scalability Features

1. **Database Scalability**
   - MongoDB sharding ready
   - Indexed queries for performance
   - Connection pooling

2. **API Scalability**
   - Stateless server design
   - Load balancing ready
   - Horizontal scaling capability

3. **Frontend Scalability**
   - Component-based architecture
   - State management ready for Redux/Context
   - Lazy loading implementation

## Future Enhancements

### Short Term
- Email notifications
- SMS alerts for jobs
- Image upload to cloud storage
- Product comparison feature

### Medium Term
- Payment gateway integration
- IoT sensor real-time data
- Advanced weather integration
- Video tutorials for farmers

### Long Term
- Mobile app (React Native)
- Machine learning for crop predictions
- Blockchain for supply chain
- Drone integration for field monitoring

---

**System designed for scalability, security, and farmer-centric features! 🌾**
