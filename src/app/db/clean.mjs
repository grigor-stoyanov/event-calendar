import { initializeApp, cert } from 'firebase-admin/app';
import { getFirestore } from 'firebase-admin/firestore';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __dirname = dirname(fileURLToPath(import.meta.url));

initializeApp({
  credential: cert(join(__dirname, '../../../serviceAccountKey.json')),
});

const db = getFirestore();

const snapshot = await db.collection('events').get();

if (snapshot.empty) {
  console.log('Collection is already empty.');
  process.exit(0);
}

console.log(`Deleting ${snapshot.size} events...`);

for (const document of snapshot.docs) {
  await document.ref.delete();
  console.log(`  ✓ Deleted ${document.id}`);
}

console.log('Done.');
process.exit(0);
