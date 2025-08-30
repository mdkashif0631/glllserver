import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import bodyParser from 'body-parser';
import path from 'path';
import prerender from 'prerender-node';
import { fileURLToPath } from 'url';
import { dirname } from 'path';

// Setup environment and __dirname
dotenv.config();
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// Import custom modules
import connectDB from './config/db.js';
import ensureUploadDir from './utils/ensureUploadDir.js';

// Routes
import authRoutes from './routes/auth.js';
import propertyRoutes from './routes/property.js';
import enquiryRoutes from './routes/enquiry.js';
import injectMetaTags from './utils/metaInjector.js'; // ✅ Meta injection file

const app = express();
const PORT = process.env.PORT || 5000;

// ------------------- Middleware -------------------
app.use(cors());
app.use(bodyParser.json());

// ✅ Prerender.io
app.use(prerender.set('prerenderToken', process.env.PRERENDER_TOKEN));

// ✅ Serve static files from public/
app.use(express.static(path.join(__dirname, 'public')));

// ✅ Static access to uploads
ensureUploadDir();
app.use('/api/uploads', express.static(path.join(__dirname, 'uploads')));

// ✅ Connect DB
connectDB();

// ✅ API Routes
app.use('/api', authRoutes);
app.use('/api', propertyRoutes);
app.use('/api', enquiryRoutes);

// ✅ Inject dynamic meta tags for /property/:projectName route
app.get('/projects/:projectName', injectMetaTags);

// ✅ All other routes serve public/index.html
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// ✅ Start server
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
