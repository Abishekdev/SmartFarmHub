# SmartfarmHub - Full Stack Application

A comprehensive agricultural marketplace platform connecting farmers, buyers, workers, and equipment providers with real-time location-based services, plant monitoring, and admin management.

## 🎯 Features

### 1. **Farmer-to-Buyer Marketplace** 🛒
- Direct product listing and sales
- Location-based product discovery
- Price and distance filters
- Product reviews and ratings

### 2. **Fertilizer & Plant Needs Marketplace** 🌱
- Specialized fertilizer products
- Crop-specific recommendations
- Usage details and stock information

### 3. **Equipment Rental System** 🚜
- Tractor, rotavator, and harvester rentals
- With/without driver options
- Availability calendar
- Location-based equipment search

### 4. **Farming Jobs Marketplace** 👨‍🌾
- Post and apply for farming jobs
- Worker wage management
- Job type filtering (harvesting, irrigation, planting, etc.)
- Applicant management

### 5. **Smart Plant Monitoring** 🌿
- Real-time crop health monitoring
- Soil moisture, temperature, and humidity tracking
- AI-powered alerts and recommendations
- Health score calculation
- Fertilizer suggestions

### 6. **Admin Dashboard** 🛠️
- User management
- Platform analytics
- Product and equipment moderation
- System statistics and reporting

## 🏗️ Tech Stack

### Frontend
- **React.js** - UI library
- **React Router** - Client-side routing
- **Tailwind CSS** - Utility-first CSS framework
- **Axios** - HTTP client
- **Google Maps API** - Location services

### Backend
- **Node.js & Express.js** - Server framework
- **MongoDB & Mongoose** - Database
- **JWT** - Authentication
- **Bcryptjs** - Password hashing
- **CORS** - Cross-origin requests

## 📁 Project Structure

```
smart-agri-hub/
├── client/                    # React Frontend
│   ├── public/
│   ├── src/
│   │   ├── components/       # Reusable UI components
│   │   ├── pages/            # Page components
│   │   ├── services/         # API service calls
│   │   ├── context/          # React context (Auth)
│   │   ├── hooks/            # Custom React hooks
│   │   ├── maps/             # Map integration
│   │   ├── utils/            # Utility functions
│   │   ├── App.js
│   │   └── index.js
│   ├── package.json
│   └── tailwind.config.js
│
├── server/                    # Node.js Backend
│   ├── models/               # MongoDB schemas
│   ├── controllers/          # Request handlers
│   ├── routes/               # API routes
│   ├── middleware/           # Express middleware
│   ├── services/             # Business logic (monitoring)
│   ├── config/               # Configuration files
│   ├── utils/                # Helper functions
│   ├── server.js             # Main server file
│   └── package.json
│
├── .env                      # Environment variables
└── package.json             # Root package.json
```

## 🚀 Getting Started

### Prerequisites
- Node.js (v14+)
- MongoDB (local or cloud Atlas)
- Google Maps API key

### Installation

1. **Clone and navigate to the project**
```bash
cd smart-agri-hub
```

2. **Install backend dependencies**
```bash
cd server
npm install
```

3. **Install frontend dependencies**
```bash
cd ../client
npm install
```

4. **Configure environment variables**

Create `.env` file in the root directory:
```env
# Backend
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/smartfarmhub
JWT_SECRET=your_jwt_secret_key_here
NODE_ENV=development
PORT=5000

# Frontend
REACT_APP_API_URL=http://localhost:5000/api
REACT_APP_GOOGLE_MAPS_API_KEY=your_google_maps_api_key
```

### Running the Application

**Terminal 1 - Start Backend Server:**
```bash
cd server
npm run dev
```
Server runs on `http://localhost:5000`

**Terminal 2 - Start Frontend Development Server:**
```bash
cd client
npm start
```
Frontend runs on `http://localhost:3000`

## 📊 Database Models

### User
```javascript
{
  name: String,
  email: String (unique),
  phone: String,
  password: String (hashed),
  role: 'farmer' | 'buyer' | 'worker' | 'admin',
  location: GeoJSON Point,
  farmDetails: { farmName, totalArea, cropTypes },
  isVerified: Boolean,
  isActive: Boolean
}
```

### Product
```javascript
{
  name: String,
  category: 'agri' | 'fertilizer',
  price: Number,
  quantity: Number,
  unit: 'kg' | 'ton' | 'liter' | 'piece',
  sellerId: ObjectId,
  location: GeoJSON Point,
  images: Array,
  rating: Number (0-5),
  reviews: Array,
  status: 'available' | 'sold' | 'removed'
}
```

### Equipment
```javascript
{
  name: String,
  type: 'tractor' | 'rotavator' | 'harvester' | 'plough' | 'drill',
  pricePerHour: Number,
  pricePerDay: Number,
  withDriver: Boolean,
  driverCharge: Number,
  ownerId: ObjectId,
  location: GeoJSON Point,
  rating: Number,
  isActive: Boolean
}
```

### Job
```javascript
{
  title: String,
  description: String,
  jobType: 'harvesting' | 'irrigation' | 'planting' | 'weeding' | 'spraying',
  wage: Number,
  wageType: 'hourly' | 'daily' | 'fixed',
  farmerId: ObjectId,
  location: GeoJSON Point,
  applicants: Array,
  status: 'open' | 'in-progress' | 'completed' | 'cancelled'
}
```

### PlantMonitoring
```javascript
{
  farmerId: ObjectId,
  fieldName: String,
  cropType: String,
  soilMoisture: Number (0-100),
  temperature: Number,
  humidity: Number (0-100),
  alerts: Array,
  recommendations: Array,
  healthScore: Number (0-100)
}
```

## 🔌 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/profile` - Get user profile
- `PUT /api/auth/profile` - Update profile

### Products
- `POST /api/products` - Create product
- `GET /api/products/nearby` - Get nearby products
- `GET /api/products/search` - Search products
- `GET /api/products/:id` - Get product details
- `PUT /api/products/:id` - Update product
- `DELETE /api/products/:id` - Delete product

### Equipment
- `POST /api/equipment` - Create equipment listing
- `GET /api/equipment/nearby` - Get nearby equipment
- `GET /api/equipment/:id` - Get equipment details
- `POST /api/equipment/:id/book` - Book equipment

### Jobs
- `POST /api/jobs` - Post new job
- `GET /api/jobs/nearby` - Get nearby jobs
- `POST /api/jobs/:id/apply` - Apply for job
- `PUT /api/jobs/:id/applicant/:applicantId` - Update application status

### Plant Monitoring
- `POST /api/monitor` - Create monitoring record
- `GET /api/monitor/farmer` - Get farmer's monitoring data
- `PUT /api/monitor/:id` - Update monitoring data
- `GET /api/monitor/report/health` - Get health report

### Admin
- `GET /api/admin/dashboard` - Get dashboard stats
- `GET /api/admin/users` - Get all users
- `GET /api/admin/products` - Get all products
- `DELETE /api/admin/products/:id` - Remove product
- `GET /api/admin/stats` - Get system statistics

## 🧠 Smart Plant Monitoring Logic

The system monitors crop health based on:

1. **Soil Moisture** - Optimal range varies by crop type
2. **Temperature** - Crop-specific thresholds
3. **Humidity** - Fungal disease prevention
4. **Alerts** - High, medium, low priority warnings
5. **Recommendations** - Fertilizer, irrigation, pest control

Health Score = (Moisture Score + Temperature Score + Humidity Score) / 3

## 🗺️ Location-Based Features

- **Geospatial Indexing** - MongoDB 2dsphere index for coordinates
- **Nearby Search** - Haversine formula for distance calculation
- **Auto-Detection** - HTML5 Geolocation API for browser-based location
- **Map Integration** - Google Maps for visualization

## 🔐 Security Features

- JWT-based authentication
- Password hashing with bcryptjs
- Role-based access control (RBAC)
- Admin-only endpoints protection
- CORS configuration

## 🎨 UI/UX Design

- **Theme** - Green color scheme (#2E7D32)
- **Responsive** - Mobile-first design
- **Components** - Card-based layout
- **Animations** - Smooth transitions and loading skeletons
- **Accessibility** - Semantic HTML, ARIA labels

## 📈 Performance Optimizations

- Geospatial query optimization
- Pagination for large datasets
- Image lazy loading
- Skeleton screens for loading states
- API request caching

## 🧪 Testing

```bash
# Backend
cd server
npm test

# Frontend
cd client
npm test
```

## 📝 Environment Setup Checklist

- [ ] Create MongoDB Atlas cluster
- [ ] Get Google Maps API key
- [ ] Generate JWT secret
- [ ] Configure .env file
- [ ] Install Node dependencies
- [ ] Create admin user account
- [ ] Test API endpoints
- [ ] Test frontend routes

## 🤝 Contributing

1. Fork the repository
2. Create feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add AmazingFeature'`)
4. Push to branch (`git push origin feature/AmazingFeature`)
5. Open Pull Request

## 📄 License

This project is licensed under the MIT License.

## 📞 Support

For issues and questions, please open a GitHub issue or contact the development team.

## 🎓 Learning Resources

- [Express.js Documentation](https://expressjs.com/)
- [MongoDB Geospatial Queries](https://docs.mongodb.com/manual/geospatial-queries/)
- [React Documentation](https://react.dev/)
- [Tailwind CSS](https://tailwindcss.com/)
- [Google Maps API](https://developers.google.com/maps)

---

**Happy Farming! 🌾🚜**
