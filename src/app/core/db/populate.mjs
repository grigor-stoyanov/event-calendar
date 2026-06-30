import { initializeApp, cert } from 'firebase-admin/app';
import { getFirestore } from 'firebase-admin/firestore';
import { readFileSync } from 'fs';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';
import { randomUUID } from 'crypto';

const __dirname = dirname(fileURLToPath(import.meta.url));

initializeApp({
  credential: cert(join(__dirname, '../../../serviceAccountKey.json')),
});

const db = getFirestore();

const events = JSON.parse(
  readFileSync(join(__dirname, 'data', 'mocked-events.json'), 'utf-8')
);

const eventsCollection = db.collection('events');

console.log(`Inserting ${events.length} events...`);

for (const event of events) {
  const { id, ...data } = event;
  const uuid = randomUUID();
  await eventsCollection.doc(uuid).set(data);
  console.log(`  ✓ "${event.title}" → ${uuid}`);
}

console.log('Done.');
process.exit(0);

