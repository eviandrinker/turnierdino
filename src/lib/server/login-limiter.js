import { createHash } from 'node:crypto';
import { normalizeEmail } from '../auth-rules.js';

export const MAX_ATTEMPTS = 5;
export const BLOCK_MS = 5 * 60000;
export const BLOCK_MESSAGE = `Zu viele Fehlversuche. Die Anmeldung ist für ${BLOCK_MS / 60000} Minuten gesperrt.`;

// Die Versuche liegen in der Datenbank, weil Netlify mehrere kurzlebige Instanzen startet.
// Ein Zähler im Arbeitsspeicher würde dort nur die eigene Instanz schützen.
export function createLoginLimiter(getCollection, now = Date.now) {
	// Statt der E-Mail-Adresse wird nur ihr Hash gespeichert.
	const keyOf = (email) => createHash('sha256').update(normalizeEmail(email)).digest('hex');

	return {
		// Zählt den Versuch vor der Passwortprüfung. false bedeutet gesperrt.
		async attempt(email) {
			const collection = await getCollection();
			const _id = keyOf(email);
			const time = now();
			const expiresAt = new Date(time + BLOCK_MS);
			await collection.deleteOne({ _id, expiresAt: { $lte: new Date(time) } });
			// Atomar hochzählen, damit parallele Anfragen die Sperre nicht umgehen.
			const entry = await collection.findOneAndUpdate(
				{ _id },
				{ $inc: { count: 1 }, $setOnInsert: { expiresAt } },
				{ upsert: true, returnDocument: 'after' }
			);
			if (entry.count > MAX_ATTEMPTS) return false;
			// Weitere Versuche während der Sperre verlängern diese nicht.
			await collection.updateOne({ _id }, { $set: { expiresAt } });
			return true;
		},
		async clear(email) {
			await (await getCollection()).deleteOne({ _id: keyOf(email) });
		}
	};
}
