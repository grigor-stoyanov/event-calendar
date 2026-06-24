import { initializeApp, cert } from 'firebase-admin/app';
import { getFirestore } from 'firebase-admin/firestore';
import { readFileSync } from 'fs';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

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
  const ref = await eventsCollection.add(data);
  console.log(`  ✓ "${event.title}" → ${ref.id}`);
}

console.log('Done.');
process.exit(0);

