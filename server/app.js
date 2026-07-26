const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();

app.use(cors({
  origin: [
    'http://localhost:3000',
    'http://localhost:3001',
    'http://localhost:3002',
    'http://localhost:3003',
  ],
  credentials: true,
}));

app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

app.use('/api/auth',          require('./routes/auth'));
app.use('/api/donors',        require('./routes/donors'));
app.use('/api/donor',         require('./routes/donor'));
app.use('/api/hospital-auth', require('./routes/hospitalAuth'));
app.use('/api/hospitals',     require('./routes/hospitals'));
app.use('/api/bloodbanks',    require('./routes/bloodbanks'));
app.use('/api/blood-requests',require('./routes/bloodRequests'));
app.use('/api/inventory',     require('./routes/inventory'));
app.use('/api/campaigns',     require('./routes/campaigns'));
app.use('/api/dashboard',     require('./routes/dashboard'));
app.use('/api/ai',            require('./routes/ai'));
app.use('/api/tracking',      require('./routes/tracking'));
app.use('/api/emergency-requests', require('./routes/emergencyRequests'));
app.use('/api/reports',            require('./routes/reports'));
app.use('/api/pending-approvals',  require('./routes/pendingApprovals'));
app.use('/api/staff',              require('./routes/staff'));
app.use('/api/notifications',      require('./routes/notifications'));
app.use('/api/feedback',           require('./routes/feedback'));
app.use('/api/analytics',          require('./routes/analytics'));
app.use('/api/locations',          require('./routes/locations'));
app.use('/api/security',           require('./routes/security'));
app.use('/api/settings',           require('./routes/settings'));
app.use('/api/system-health',      require('./routes/systemHealth'));
app.use('/api/donor-certificates', require('./routes/donorCertificates'));
app.use('/api/blood-bank-assets', require('./routes/bloodBankAssets'));
app.use('/api/hospital-assets', require('./routes/hospitalAssets'));
app.use('/api/staff-hr', require('./routes/staffHR'));
app.use('/api/blood-bags', require('./routes/bloodBags'));
app.use('/api/emergency-extras', require('./routes/emergencyExtras'));
app.use('/api/push', require('./routes/push'));
app.use('/api/sms', require('./routes/sms'));
app.use('/api/hospital-donor-testing', require('./routes/hospitalDonorTesting'));
app.use('/api/hospital-patients', require('./routes/hospitalPatients'));
app.use('/api/hospital-staff', require('./routes/hospitalStaff'));
app.use('/api/hospital-transfusions', require('./routes/hospitalTransfusions'));
app.use('/api/hospital-verification', require('./routes/hospitalVerification'));
app.use('/api/hospital-partnerships', require('./routes/hospitalPartnerships'));
app.use('/api/hospital-activity-logs', require('./routes/hospitalActivityLogs'));

app.get('/api/health', (req, res) => {
  res.json({ status: 'BloodCare API running', timestamp: new Date() });
});

module.exports = app;
