# SAP (Smart Agricultural Platform)

A comprehensive agricultural management system with role-based dashboards for Farmers, Agents, and Administrators. The platform includes AI-powered crop recommendations, advanced analytics, and weather analysis tools.

## 🚀 Features

### Farmer Dashboard
- **Dashboard Overview**: Real-time statistics and quick access to key features
- **Soil & Water Management**: Track soil health and water resources
- **Advanced Weather Analysis**: Access comprehensive weather forecasting and analysis tools
- **Task Management**: Organize and track agricultural tasks
- **Labor Management**: Manage workforce and assignments
- **AI Crop Recommendation**: Get personalized crop suggestions based on soil and climate data
- **Profile Management**: Update personal information and preferences

### Agent Dashboard
- **Analytics Dashboard**: Comprehensive data visualization and insights
- **Advanced Analytics**: Access external analytics dashboard for detailed insights
- **AI Tools**: Advanced AI-powered tools for agricultural decision making
  - **Crop Recommendation**: AI-powered crop suggestions based on soil and climate data
  - **Pesticide Recommendation**: AI-powered pesticide recommendations for crop protection
  - **Prize Prediction Model**: Advanced price prediction for agricultural commodities using machine learning algorithms
- **Crop Management**: Monitor and manage crop recommendations
- **User Management**: Handle farmer accounts and support
- **Performance Tracking**: Monitor system performance and usage

### Admin Dashboard
- **System Overview**: Complete platform statistics and monitoring
- **User Management**: Manage all user accounts and roles
- **Analytics**: Access advanced analytics and reporting tools
- **System Settings**: Configure platform settings and preferences
- **Advanced Analytics**: External analytics dashboard integration

## 🛠️ Technology Stack

### Frontend
- **React.js**: Modern UI framework
- **Vite**: Fast build tool and development server
- **React Router DOM**: Client-side routing
- **Chart.js**: Data visualization
- **Axios**: HTTP client for API calls
- **Bootstrap**: CSS framework for responsive design

### Backend
- **Python Flask**: RESTful API server
- **Flask-CORS**: Cross-origin resource sharing
- **Scikit-learn**: Machine learning for crop recommendations
- **Joblib**: Model serialization
- **Pandas**: Data manipulation and analysis

### Development Tools
- **Node.js**: JavaScript runtime for development scripts
- **npm**: Package manager for frontend dependencies

## 📁 Project Structure

```
SAP-Project/
├── farmer-agent-admin-app/          # React frontend application
│   ├── src/
│   │   ├── components/             # React components
│   │   ├── pages/                  # Page components
│   │   ├── context/                # React context providers
│   │   └── App.jsx                 # Main application component
│   ├── package.json                # Frontend dependencies
│   ├── start-backend.js           # Backend startup script
│   └── vite.config.js             # Vite configuration
├── croprecommendation/             # Python Flask backend
│   ├── app.py                     # Main Flask application
│   ├── requirements.txt           # Python dependencies
│   ├── models/                    # ML models directory
│   └── templates/                 # HTML templates
└── SAP-Project-main/              # Reference project directory
```

## 🚀 Quick Start

### Prerequisites

1. **Node.js** (v16 or higher)
2. **Python** (v3.8 or higher)
3. **npm** (comes with Node.js)

### Installation

1. **Clone the repository** (if not already done):
   ```bash
   git clone <repository-url>
   cd SAP-Project
   ```

2. **Install Frontend Dependencies**:
   ```bash
   cd farmer-agent-admin-app
   npm install
   ```

3. **Install Python Dependencies**:
   ```bash
   cd ../croprecommendation
   pip install -r requirements.txt
   ```

### Starting All Servers

#### Option 1: Automatic Startup (Recommended)
From the `farmer-agent-admin-app` directory:
```bash
npm run dev
```

This command will:
- Start the Python Flask backend (crop recommendation API)
- Start the React development server
- Open the application in your browser at `http://localhost:3000`

#### Option 2: Manual Startup

**Start Backend Only**:
```bash
cd farmer-agent-admin-app
npm run dev:backend
```

**Start Frontend Only**:
```bash
cd farmer-agent-admin-app
npm run dev:frontend
```

**Start Backend Manually**:
```bash
cd croprecommendation
python app.py
```

## 🌐 Access Points

### Frontend Application
- **URL**: http://localhost:3000
- **Login Selection**: Choose between Farmer, Agent, or Admin login

### Backend API
- **URL**: http://localhost:5000
- **Health Check**: http://localhost:5000/api/model-status
- **Crop Recommendation**: http://localhost:5000/api/crop-recommendation

### External Services
- **Agent Analytics Dashboard**: https://agriconnectdashboard.streamlit.app/
- **Advanced Weather Analysis**: https://weathermodel-1.streamlit.app/
- **Prize Prediction Model**: https://prize-prediction-model-of-each-crop.streamlit.app/

## 👥 User Roles

### Farmer
- Access crop recommendations based on soil and climate data
- Manage tasks and labor resources
- Monitor weather conditions and forecasts
- Track soil and water management

### Agent
- Access advanced analytics and insights
- Use AI-powered tools for crop and pesticide recommendations
- Access Prize Prediction Model for agricultural commodity price forecasting
- Monitor crop recommendations and performance
- Manage farmer accounts and support
- View comprehensive data visualizations

### Admin
- Complete system overview and monitoring
- Manage all user accounts and roles
- Access advanced analytics and reporting
- Configure system settings

## 🔧 Development

### Available Scripts

```bash
# Start both frontend and backend
npm run dev

# Start backend only
npm run dev:backend

# Start frontend only
npm run dev:frontend

# Build for production
npm run build

# Preview production build
npm run preview
```

### Backend Development

The Flask backend automatically starts with the frontend. The backend provides:
- Crop recommendation API
- Model status endpoint
- CORS support for frontend communication

### Frontend Development

The React application includes:
- Role-based routing and authentication
- Context providers for state management
- Responsive design with Bootstrap
- Chart.js integration for data visualization

## 🐛 Troubleshooting

### Common Issues

1. **"Backend not available" error**:
   - Ensure Python is installed and in PATH
   - Check if port 5000 is available
   - Verify all Python dependencies are installed

2. **"Module not found" errors**:
   - Run `npm install` in the `farmer-agent-admin-app` directory
   - Run `pip install -r requirements.txt` in the `croprecommendation` directory

3. **Port conflicts**:
   - Frontend runs on port 3000
   - Backend runs on port 5000
   - Ensure these ports are not in use by other applications

4. **CORS errors**:
   - Backend has CORS enabled for localhost:3000
   - If using different ports, update CORS configuration in `app.py`

### Logs

- **Frontend logs**: Check browser console (F12)
- **Backend logs**: Displayed in the terminal where `npm run dev` was started
- **Network errors**: Check browser Network tab for API call failures

## 📊 Features Overview

### AI Crop Recommendation
- Input soil parameters (N, P, K, pH, temperature, humidity, rainfall)
- Receive personalized crop suggestions
- View predicted yield estimates
- Access crop-specific recommendations

### Weather Analysis
- Access advanced weather forecasting tools
- View agricultural weather insights
- Climate pattern analysis
- Crop-specific weather recommendations

### Analytics Dashboard
- Real-time data visualization
- Performance metrics tracking
- Trend analysis and insights
- Predictive analytics

### Prize Prediction Model
- Advanced price prediction for agricultural commodities
- Real-time price predictions for multiple crops
- Historical price trend analysis
- Market volatility indicators
- Seasonal price forecasting
- Interactive price charts and graphs

## 🔒 Security

- Role-based authentication
- Protected routes for different user types
- Secure API endpoints
- Input validation and sanitization

## 📝 License

This project is part of the SAP (Smart Agricultural Platform) initiative.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📞 Support

For technical support or questions about the platform, please contact the development team.

---

**Last Updated**: December 2024
**Version**: 1.0.0 