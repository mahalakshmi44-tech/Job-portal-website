import app from './app.js';
import { DB_PATH, getDb } from './db.js';

const PORT = Number(process.env.PORT) || 3001;

getDb()
  .then(() => {
    app.listen(PORT, () => {
      console.log(`BeaconHire API listening on http://localhost:${PORT}`);
      console.log(`SQLite database initialized at ${DB_PATH}`);
    });
  })
  .catch((err) => {
    console.error('Failed to start BeaconHire API:', err);
    process.exit(1);
  });
