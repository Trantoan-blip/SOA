// server.js
require('dotenv').config();
const express = require('express');
const app = express();
app.use(express.json());

const linkedin = require('./linkedin');
const gmail    = require('./gmail');
const calendar = require('./calendar');


// Lấy URL xác thực LinkedIN
app.get('/linkedin/auth-url', (req, res) => {
  res.json({ url: linkedin.getAuthUrl() });
});

// Callback sau khi LinkedIn redirect về
app.get('/callback', async (req, res) => {
  try {
    const token   = await linkedin.getAccessToken(req.query.code);
    const profile = await linkedin.getProfile(token);
    // Lưu token vào memory (thực tế nên lưu DB)
    global.linkedinToken = token;
    res.json({ success: true, profile });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Xem profile LinkedIn
app.get('/linkedin/profile', async (req, res) => {
  try {
    if (!global.linkedinToken) {
      return res.status(401).json({ error: 'Chưa xác thực LinkedIn' });
    }
    const profile = await linkedin.getProfile(global.linkedinToken);
    res.json(profile);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Đăng bài LinkedIn
app.post('/linkedin/post', async (req, res) => {
  try {
    const { text } = req.body;
    const result = await linkedin.createPost(global.linkedinToken, text);
    res.json({ success: true, result });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Lấy URL xác thực Google
app.get('/google/auth-url', (req, res) => {
  res.json({ url: gmail.getAuthUrl() });
});

// Callback sau khi Google redirect về
app.get('/google/callback', async (req, res) => {
  try {
    const tokens = await gmail.setTokens(req.query.code);
    global.googleTokens = tokens;
    res.json({ success: true, message: 'Google đã kết nối!' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


// Xem danh sách email
app.get('/gmail/list', async (req, res) => {
  try {
    const emails = await gmail.listEmails();
    res.json(emails);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Gửi email
app.post('/gmail/send', async (req, res) => {
  try {
    const { to, subject, body } = req.body;
    await gmail.sendEmail({ to, subject, body });
    res.json({ success: true, message: 'Email đã gửi!' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


// Xem danh sách sự kiện
app.get('/calendar/events', async (req, res) => {
  try {
    const events = await calendar.listEvents(gmail.oauth2Client);
    res.json(events);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Tạo sự kiện mới
app.post('/calendar/events', async (req, res) => {
  try {
    const { summary, description, start, end } = req.body;
    const event = await calendar.createEvent(
      gmail.oauth2Client,
      { summary, description, start, end }
    );
    res.json({ success: true, event });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


// START SERVER
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`✅ Server running on http://localhost:${PORT}`);
});