# Deploying Portfolio Map to PythonAnywhere

This guide provides step-by-step instructions for deploying the interactive portfolio map application to PythonAnywhere.

## Prerequisites

- PythonAnywhere account (free or paid)
- Git repository with your code
- Basic knowledge of Linux commands

## Architecture Overview

The application consists of:
- **Frontend**: React application (served as static files)
- **Backend**: FastAPI application (Python)
- **Database**: MongoDB (requires paid PythonAnywhere account or external MongoDB service)

## Deployment Steps

### 1. Sign Up and Configure PythonAnywhere

1. Sign up at [https://www.pythonanywhere.com](https://www.pythonanywhere.com)
2. Choose a plan:
   - **Free tier**: Limited, but works for testing
   - **Paid tier**: Required for external MongoDB connections and custom domains

### 2. Upload Your Code

#### Option A: Using Git (Recommended)

1. Open a Bash console from your PythonAnywhere dashboard
2. Clone your repository:
   ```bash
   git clone https://github.com/yourusername/portfolio-map.git
   cd portfolio-map/emergent/portfolio-map
   ```

#### Option B: Using File Upload

1. Go to "Files" tab in PythonAnywhere dashboard
2. Upload your project files manually
3. Navigate to `/home/yourusername/portfolio-map/emergent/portfolio-map`

### 3. Set Up MongoDB

#### Option A: MongoDB Atlas (Recommended - Free Tier Available)

1. Create a free account at [https://www.mongodb.com/cloud/atlas](https://www.mongodb.com/cloud/atlas)
2. Create a new cluster
3. Add your PythonAnywhere IP to the whitelist (or use 0.0.0.0/0 for testing)
4. Create a database user
5. Get your connection string (e.g., `mongodb+srv://username:password@cluster.mongodb.net/`)

#### Option B: Local MongoDB (Paid PythonAnywhere Account Required)

Note: Free PythonAnywhere accounts cannot run MongoDB locally.

### 4. Set Up Backend Environment

1. Open a Bash console
2. Navigate to backend directory:
   ```bash
   cd ~/portfolio-map/emergent/portfolio-map/backend
   ```

3. Create a virtual environment:
   ```bash
   python3.10 -m venv venv
   source venv/bin/activate
   ```

4. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```

5. Create/update `.env` file:
   ```bash
   nano .env
   ```

   Add the following:
   ```
   MONGO_URL="mongodb+srv://username:password@cluster.mongodb.net/?retryWrites=true&w=majority"
   DB_NAME="portfolio_database"
   CORS_ORIGINS="*"
   ```

   Save with `Ctrl+X`, then `Y`, then `Enter`

### 5. Build Frontend

1. Navigate to frontend directory:
   ```bash
   cd ~/portfolio-map/emergent/portfolio-map/frontend
   ```

2. Install Node.js dependencies:
   ```bash
   npm install --legacy-peer-deps
   ```

3. Build the production version:
   ```bash
   npm run build
   ```

   This creates a `build/` directory with optimized static files

### 6. Configure FastAPI as WSGI Application

1. Go to the "Web" tab in PythonAnywhere dashboard
2. Click "Add a new web app"
3. Choose "Manual configuration"
4. Select Python version (Python 3.10 recommended)

5. Configure WSGI file:
   - Click on the WSGI configuration file link
   - Replace the contents with:

   ```python
   import sys
   import os
   from pathlib import Path

   # Add your project directory to the sys.path
   project_home = '/home/yourusername/portfolio-map/emergent/portfolio-map/backend'
   if project_home not in sys.path:
       sys.path.insert(0, project_home)

   # Load environment variables
   from dotenv import load_dotenv
   load_dotenv(Path(project_home) / '.env')

   # Import your FastAPI app
   from server import app as application
   ```

6. Set the virtual environment path:
   - In the "Web" tab, find "Virtualenv" section
   - Enter: `/home/yourusername/portfolio-map/emergent/portfolio-map/backend/venv`

7. Configure static files:
   - In "Static files" section, add:
     - URL: `/`
     - Directory: `/home/yourusername/portfolio-map/emergent/portfolio-map/frontend/build`
   - Add another for API:
     - URL: `/api/static`
     - Directory: `/home/yourusername/portfolio-map/emergent/portfolio-map/backend/static` (if you have static files)

### 7. Install ASGI Server (Alternative to WSGI)

Since FastAPI is an ASGI application, you might need to use an ASGI-compatible setup:

1. In your WSGI file, use `asgiref` to wrap the ASGI app:

   ```python
   import sys
   import os
   from pathlib import Path

   project_home = '/home/yourusername/portfolio-map/emergent/portfolio-map/backend'
   if project_home not in sys.path:
       sys.path.insert(0, project_home)

   from dotenv import load_dotenv
   load_dotenv(Path(project_home) / '.env')

   from server import app
   from asgiref.wsgi import WsgiToAsgi

   application = WsgiToAsgi(app)
   ```

2. Install asgiref in your virtual environment:
   ```bash
   source ~/portfolio-map/emergent/portfolio-map/backend/venv/bin/activate
   pip install asgiref
   ```

### 8. Configure Environment Variables

In the "Web" tab, you can also set environment variables in the WSGI file directly instead of using .env:

```python
os.environ['MONGO_URL'] = "your_mongodb_connection_string"
os.environ['DB_NAME'] = "portfolio_database"
os.environ['CORS_ORIGINS'] = "*"
```

### 9. Reload and Test

1. Click the green "Reload" button in the "Web" tab
2. Visit your site at `https://yourusername.pythonanywhere.com`
3. Check error logs if something goes wrong (accessible from "Web" tab)

### 10. Debugging

#### Check Error Logs

1. Go to "Web" tab
2. Click on error log and server log links
3. Common issues:
   - Import errors: Check virtual environment path
   - Module not found: Ensure all dependencies installed
   - MongoDB connection: Verify connection string and network access

#### Test Backend API

Visit `https://yourusername.pythonanywhere.com/api/` to test if backend is responding.

#### Test Frontend

The root URL should serve your React app.

## Alternative: Serve Frontend Separately

If you want to serve the frontend separately (e.g., on Netlify, Vercel):

1. Build the frontend locally
2. Deploy `build/` folder to a static hosting service
3. Update `CORS_ORIGINS` in backend `.env` to include the frontend URL:
   ```
   CORS_ORIGINS="https://your-frontend-domain.com"
   ```

## Production Optimizations

### 1. Update Frontend API URL

Before building frontend for production, update the API endpoint:

1. Create `.env` in frontend directory:
   ```
   REACT_APP_API_URL=https://yourusername.pythonanywhere.com/api
   ```

2. Update frontend code to use this URL (if not already configured)

### 2. Security

- Change `CORS_ORIGINS` from `"*"` to specific domains
- Use environment variables for sensitive data
- Enable HTTPS (automatic on PythonAnywhere)

### 3. Database Indexes

Create indexes in MongoDB for better performance:
```python
# In a Python console on PythonAnywhere
from motor.motor_asyncio import AsyncIOMotorClient
import asyncio

async def create_indexes():
    client = AsyncIOMotorClient("your_mongo_url")
    db = client["portfolio_database"]
    await db.status_checks.create_index("timestamp")

asyncio.run(create_indexes())
```

## Troubleshooting

### Frontend Not Loading

1. Check that build files exist in `frontend/build/`
2. Verify static files mapping in Web tab
3. Check browser console for errors

### Backend API Not Working

1. Check error logs in Web tab
2. Verify WSGI configuration
3. Test MongoDB connection from Bash console
4. Ensure virtual environment has all dependencies

### CORS Errors

1. Update `CORS_ORIGINS` in `.env`
2. Reload web app
3. Clear browser cache

## Updating the Application

To update after making changes:

```bash
# SSH into PythonAnywhere
cd ~/portfolio-map/emergent/portfolio-map

# Pull latest changes
git pull

# Update backend
cd backend
source venv/bin/activate
pip install -r requirements.txt

# Update frontend
cd ../frontend
npm install --legacy-peer-deps
npm run build

# Reload the web app from Web tab
```

## Cost Considerations

- **Free Tier**: Limited CPU, no always-on, restricted outbound internet
- **Paid Tier** ($5/month): Required for external MongoDB connections, custom domains, always-on apps

## Support Resources

- PythonAnywhere Help: [https://help.pythonanywhere.com](https://help.pythonanywhere.com)
- PythonAnywhere Forums: [https://www.pythonanywhere.com/forums](https://www.pythonanywhere.com/forums)
- MongoDB Atlas Documentation: [https://docs.atlas.mongodb.com](https://docs.atlas.mongodb.com)
