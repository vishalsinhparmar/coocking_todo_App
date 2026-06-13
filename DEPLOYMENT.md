# Deployment Guide

This guide covers deploying the AI Cooking To-Do List application to production.

## Prerequisites

- GitHub account
- MongoDB Atlas account (for database)
- Railway/Render account (for backend)
- Vercel account (for frontend)
- API keys for Gemini or OpenAI

## Backend Deployment (Railway)

### Step 1: Prepare Backend Code

1. Ensure all backend code is pushed to GitHub
2. Verify `.gitignore` excludes sensitive files:
   - `.env`
   - `node_modules/`
   - `logs/`

### Step 2: Set Up MongoDB Atlas

1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a free cluster
3. Create a database user with read/write permissions
4. Whitelist all IPs (0.0.0.0/0) for development
5. Get your connection string

### Step 3: Deploy to Railway

1. Go to [Railway](https://railway.app)
2. Click "New Project" → "Deploy from GitHub repo"
3. Select your backend repository
4. Configure environment variables:
   ```
   NODE_ENV=production
   PORT=5000
   MONGODB_URI=your_mongodb_atlas_connection_string
   JWT_SECRET=your_secure_jwt_secret
   JWT_REFRESH_SECRET=your_secure_refresh_secret
   AI_PROVIDER=gemini
   GEMINI_API_KEY=your_gemini_api_key
   OPENAI_API_KEY=your_openai_api_key
   CLIENT_URL=your_vercel_frontend_url
   ```

5. Click "Deploy"
6. Railway will build and deploy your backend
7. Copy the Railway deployment URL

### Step 4: Verify Backend Deployment

1. Check Railway logs for any errors
2. Test health endpoint: `https://your-backend-url.railway.app/api/health`
3. Test API documentation: `https://your-backend-url.railway.app/api/docs`

## Frontend Deployment (Vercel)

### Step 1: Prepare Frontend Code

1. Ensure all frontend code is pushed to GitHub
2. Verify `.gitignore` excludes sensitive files:
   - `.env`
   - `node_modules/`
   - `dist/`

### Step 2: Deploy to Vercel

1. Go to [Vercel](https://vercel.com)
2. Click "Add New Project" → "Import"
3. Select your frontend repository
4. Configure environment variables:
   ```
   VITE_API_URL=https://your-backend-url.railway.app
   VITE_APP_NAME=AI Cooking To-Do List
   ```

5. Configure build settings:
   - Framework Preset: Vite
   - Build Command: `npm run build`
   - Output Directory: `dist`

6. Click "Deploy"
7. Vercel will build and deploy your frontend
8. Copy the Vercel deployment URL

### Step 3: Update Backend CORS

1. Go back to Railway
2. Update `CLIENT_URL` environment variable with your Vercel URL
3. Redeploy the backend

### Step 4: Verify Frontend Deployment

1. Visit your Vercel URL
2. Test user registration and login
3. Test meal plan creation
4. Verify all features work correctly

## Alternative: Render Deployment

### Backend on Render

1. Go to [Render](https://render.com)
2. Click "New" → "Web Service"
3. Connect your GitHub repository
4. Configure:
   - Build Command: `npm install`
   - Start Command: `npm start`
   - Environment variables (same as Railway)

5. Deploy

### Frontend on Vercel

Same as above, just update `VITE_API_URL` to point to Render backend URL.

## Production Checklist

- [ ] MongoDB Atlas cluster created and configured
- [ ] Backend deployed to Railway/Render
- [ ] Frontend deployed to Vercel
- [ ] Environment variables configured
- [ ] CORS settings updated
- [ ] JWT secrets are strong and unique
- [ ] API keys for AI services configured
- [ ] Database indexes created
- [ ] Error monitoring set up (optional)
- [ ] Analytics set up (optional)
- [ ] Domain names configured (optional)
- [ ] SSL certificates enabled (automatic on Vercel/Railway)

## Post-Deployment Tasks

### 1. Database Indexes

Connect to MongoDB Atlas and create indexes:

```javascript
// User collection
db.users.createIndex({ email: 1 }, { unique: true })

// Recipe collection
db.recipes.createIndex({ category: 1 })
db.recipes.createIndex({ dietaryType: 1 })

// MealPlan collection
db.mealplans.createIndex({ userId: 1, date: 1 })
db.mealplans.createIndex({ userId: 1 })

// GroceryList collection
db.grocerylists.createIndex({ userId: 1 })
db.grocerylists.createIndex({ userId: 1, isCompleted: 1 })

// Ingredient collection
db.ingredients.createIndex({ name: 1 }, { unique: true })
db.ingredients.createIndex({ category: 1 })
```

### 2. Monitor Logs

- Railway: Check logs in the Railway dashboard
- Vercel: Check logs in the Vercel dashboard
- MongoDB Atlas: Check database performance metrics

### 3. Set Up Error Tracking (Optional)

Consider adding error tracking:
- Sentry for error monitoring
- LogRocket for session replay
- Google Analytics for user analytics

### 4. Configure Custom Domain (Optional)

1. Purchase domain from registrar
2. Add domain in Vercel dashboard
3. Update DNS records
4. Add domain in Railway/Render for backend API

## Troubleshooting

### Backend Issues

**Problem: Backend won't start**
- Check Railway logs for errors
- Verify environment variables are set
- Ensure MongoDB connection string is correct
- Check Node.js version compatibility

**Problem: API requests failing**
- Verify CORS configuration
- Check JWT tokens are being sent
- Ensure backend URL is correct in frontend

### Frontend Issues

**Problem: Build fails**
- Check Vercel build logs
- Verify all dependencies are in package.json
- Ensure Node.js version is compatible

**Problem: Features not working**
- Check browser console for errors
- Verify API URL is correct
- Check network requests in browser dev tools

### Database Issues

**Problem: Connection refused**
- Verify MongoDB Atlas whitelist
- Check connection string format
- Ensure database user has correct permissions

**Problem: Slow queries**
- Add appropriate indexes
- Optimize database queries
- Consider upgrading MongoDB tier

## Scaling Considerations

### Backend Scaling

- Railway automatically scales based on demand
- Consider adding Redis for caching
- Implement rate limiting
- Use CDN for static assets

### Database Scaling

- Monitor MongoDB Atlas metrics
- Upgrade cluster tier if needed
- Implement database sharding for large datasets
- Use read replicas for improved performance

### Frontend Scaling

- Vercel automatically scales globally
- Implement image optimization
- Use lazy loading for components
- Consider implementing service worker for PWA

## Security Best Practices

1. **Environment Variables**: Never commit `.env` files
2. **API Keys**: Rotate keys regularly
3. **Database**: Use strong passwords and enable authentication
4. **HTTPS**: Always use HTTPS in production
5. **Rate Limiting**: Implement to prevent abuse
6. **Input Validation**: Validate all user inputs
7. **Dependencies**: Keep dependencies updated
8. **Monitoring**: Set up alerts for suspicious activity

## Cost Estimation

### MongoDB Atlas
- Free tier: 512MB storage
- Shared tier: ~$9/month
- Dedicated: Starting at ~$57/month

### Railway
- Free tier: $5/month credit
- Standard: ~$5-20/month depending on usage

### Vercel
- Hobby: Free
- Pro: $20/month
- Enterprise: Custom pricing

### AI APIs
- Gemini: Pay per usage
- OpenAI: Pay per usage
- Estimate: $10-50/month depending on usage

**Total estimated cost**: $20-100/month for a small to medium application

## Backup Strategy

1. **Database Backups**: MongoDB Atlas provides automated backups
2. **Code Backups**: GitHub provides version control
3. **Environment Variables**: Store securely in deployment platform
4. **Regular Testing**: Test backup restoration process

## Maintenance

### Regular Tasks

- Weekly: Review logs and metrics
- Monthly: Update dependencies
- Quarterly: Review and optimize performance
- Annually: Review security practices and update

### Monitoring

- Set up uptime monitoring (UptimeRobot, Pingdom)
- Monitor error rates
- Track user engagement
- Review performance metrics

## Support

For deployment issues:
- Railway Documentation: https://docs.railway.app
- Vercel Documentation: https://vercel.com/docs
- MongoDB Atlas Documentation: https://docs.atlas.mongodb.com
