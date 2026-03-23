# My Integration App

A Node.js application that integrates with various services including Google Calendar, Gmail, and LinkedIn. This app provides a server-based solution for managing integrations and can run as a Windows service.

## Features

- **Google Calendar Integration**: Manage calendar events via `calendar.js`
- **Gmail Integration**: Handle email operations via `gmail.js`
- **LinkedIn Integration**: Connect with LinkedIn services via `linkedin.js`
- **Express Server**: RESTful API server running on port 3000 (configurable)
- **Windows Service Support**: Can be installed as a Windows service using `node-windows`

## Prerequisites

- Node.js (v14 or higher)
- npm
- Google API credentials (for Google services)
- Windows OS (for service installation)

## Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/Trantoan-blip/SOA.git
   cd SOA/src
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Set up environment variables:
   - Copy `.env.example` to `.env` (if available) or create `.env` file
   - Add your API keys and configuration:
     ```
     GOOGLE_CLIENT_ID=your_google_client_id
     GOOGLE_CLIENT_SECRET=your_google_client_secret
     LINKEDIN_API_KEY=your_linkedin_api_key
     PORT=3000
     ```

## Usage

### Development
```bash
npm run dev
```

### Production
```bash
npm start
```

The server will start on the configured port (default: 3000).

## API Endpoints

- `GET /` - Health check
- Additional endpoints defined in `server.js` and integration modules

## Windows Service Installation

To install as a Windows service:

1. Run the installation script:
   ```bash
   node install-service.js
   ```

2. The service will be installed and can be managed via Windows Services panel.

## Project Structure

```
src/
├── server.js              # Main Express server
├── calendar.js            # Google Calendar integration
├── gmail.js               # Gmail integration
├── linkedin.js            # LinkedIn integration
├── install-service.js     # Windows service installer
├── package.json           # Dependencies and scripts
├── .env                   # Environment variables (not committed)
├── .gitignore             # Git ignore rules
└── daemon/                # Windows service files
    ├── myintegrationapp.exe
    ├── myintegrationapp.exe.config
    └── myintegrationapp.xml
```

## Configuration

Configure the application using environment variables in `.env`:

- `PORT`: Server port (default: 3000)
- `GOOGLE_CLIENT_ID`: Google API client ID
- `GOOGLE_CLIENT_SECRET`: Google API client secret
- `LINKEDIN_API_KEY`: LinkedIn API key

## Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Create a Pull Request

## License

This project is licensed under the MIT License.