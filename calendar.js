// calendar.js
const { google } = require("googleapis");

// Dùng cùng oauth2Client đã xác thực ở Gmail (cùng Google account)
function getCalendar(auth) {
  return google.calendar({ version: "v3", auth });
}

async function listEvents(auth) {
  const calendar = getCalendar(auth);
  const res = await calendar.events.list({
    calendarId: "primary",
    timeMin: new Date().toISOString(),
    maxResults: 10,
    singleEvents: true,
    orderBy: "startTime",
  });
  return res.data.items;
}

async function createEvent(auth, { summary, description, start, end }) {
  const calendar = getCalendar(auth);
  const res = await calendar.events.insert({
    calendarId: "primary",
    requestBody: {
      summary,
      description,
      start: { dateTime: start, timeZone: "Asia/Ho_Chi_Minh" },
      end: { dateTime: end, timeZone: "Asia/Ho_Chi_Minh" },
    },
  });
  return res.data;
}

module.exports = { listEvents, createEvent };