# mechGO Project

This repository contains both the backend (Node.js/Express) and frontend (React Native/Expo) for the mechGO application.

---

## Prerequisites

- Node.js (v16 or higher recommended)
- npm or yarn
- Expo CLI (for frontend)

---

## Backend Setup

1. **Navigate to the backend directory:**
   ```sh
   cd backend
   ```
2. **Install dependencies:**
   ```sh
   npm install
   # or
   yarn install
   ```
3. **Configure environment variables:**
   - Create a `.env` file in the `backend` directory with your environment variables (e.g., database URI, JWT secret).
4. **Start the backend server:**
   ```sh
   npm start
   # or
   node server.js
   ```
   The backend should now be running on the configured port (default: 5000).

---

## Frontend Setup

1. **Navigate to the frontend directory:**
   ```sh
   cd frontend
   ```
2. **Install dependencies:**
   ```sh
   npm install
   # or
   yarn install
   ```
3. **Start the Expo development server:**
   ```sh
   npx expo start
   ```
4. **Run on your device or emulator:**
   - Use the Expo Go app (iOS/Android) to scan the QR code, or run on an emulator.

---

## Notes

- Make sure the backend server is running before using the frontend app.
- Update API endpoints in the frontend config if your backend runs on a different host/port.
- For development, you may need to allow network access to your backend from your mobile device.

---

## Troubleshooting

- If you encounter issues, check that all dependencies are installed and environment variables are set correctly.
- For database issues, ensure your database server is running and accessible.

---

## License

This project is for educational/demo purposes.
