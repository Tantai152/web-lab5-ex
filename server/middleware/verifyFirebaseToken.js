import admin from 'firebase-admin';

let initialized = false;

function initFirebaseAdmin() {
  if (initialized) {
    return;
  }
  try {
    admin.initializeApp({
      projectId: process.env.FIREBASE_PROJECT_ID,
    });
    initialized = true;
  } catch (err) {
    // firebase-admin may already be initialized elsewhere; ignore duplicate.
    initialized = true;
  }
}

initFirebaseAdmin();

export async function verifyFirebaseToken(req, res, next) {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ error: 'Missing or invalid Authorization header' });
  }

  const token = authHeader.slice(7).trim();

  if (!token) {
    return res.status(401).json({ error: 'Missing ID token' });
  }

  // Dev fallback: allow mock tokens for offline testing without live Firebase
  // credentials. Only active when DEV_ALLOW_MOCK_TOKEN=true.
  if (process.env.DEV_ALLOW_MOCK_TOKEN === 'true' && token.startsWith('dev-token-')) {
    const mockSuffix = token.slice('dev-token-'.length) || 'dev-user';
    req.user = {
      uid: `dev-${mockSuffix}`,
      name: 'Dev Mock User',
      role: 'user',
    };
    return next();
  }

  try {
    const decoded = await admin.auth().verifyIdToken(token);
    req.user = {
      uid: decoded.uid,
      name: decoded.name || decoded.email || 'Verified User',
      role: decoded.role || 'user',
    };
    next();
  } catch (err) {
    return res.status(401).json({ error: 'Invalid or expired ID token' });
  }
}
