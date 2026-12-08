require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const helmet = require('helmet');

const app = express();

// Cybersecurity Middleware (OWASP & Security Headers)
app.use(helmet({ contentSecurityPolicy: false, crossOriginEmbedderPolicy: false }));
app.use(express.urlencoded({ extended: true }));
app.set('view engine', 'ejs');

// In-memory storage so the app works immediately before MongoDB Atlas is connected
let localVendors = [];
let isMongoConnected = false;

if (process.env.MONGO_URI && !process.env.MONGO_URI.includes('127.0.0.1')) {
  mongoose.connect(process.env.MONGO_URI)
    .then(() => { isMongoConnected = true; console.log('Connected to MongoDB Atlas'); })
    .catch(err => console.log('Using local memory mode:', err.message));
}

// MongoDB GRC Schema
const vendorSchema = new mongoose.Schema({
  vendorName: String,
  serviceType: String,
  score: Number,
  riskLevel: String,
  createdAt: { type: Date, default: Date.now }
});
const Vendor = mongoose.model('Vendor', vendorSchema);

// Home & Dashboard Route
app.get('/', async (req, res) => {
  const vendors = isMongoConnected ? await Vendor.find().sort({ createdAt: -1 }) : localVendors;
  res.render('index', { vendors });
});

// GRC Risk Assessment Calculation Route
app.post('/assess', async (req, res) => {
  const { vendorName, serviceType, q1, q2, q3, q4, q5 } = req.body;
  const answers = [q1, q2, q3, q4, q5];
  
  // Each "yes" gives 20 security points (Max 100)
  const score = answers.filter(ans => ans === 'yes').length * 20;
  
  let riskLevel = 'High Risk';
  if (score >= 80) riskLevel = 'Low Risk';
  else if (score >= 60) riskLevel = 'Medium Risk';

  const newRecord = { vendorName, serviceType, score, riskLevel, createdAt: new Date() };

  if (isMongoConnected) {
    await Vendor.create(newRecord);
  } else {
    localVendors.unshift(newRecord);
  }
  res.redirect('/');
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`GRC Portal running on port ${PORT}`));
