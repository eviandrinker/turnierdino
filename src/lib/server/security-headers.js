// Gelten für alle Antworten des Servers. Die Content Security Policy für die Seiten
// steht in vite.config.js, weil SvelteKit dort seine eigenen Skripte mit einem Nonce freigibt.
export const SECURITY_HEADERS = {
	// Die App darf nicht in fremde Seiten eingebettet werden (Clickjacking).
	'x-frame-options': 'DENY',
	// Der Browser übernimmt den angegebenen Dateityp und rät nicht selbst.
	'x-content-type-options': 'nosniff',
	// An fremde Seiten wird nur die Adresse der App weitergegeben, nicht der Pfad zum Turnier.
	'referrer-policy': 'strict-origin-when-cross-origin',
	// Die App braucht weder Kamera noch Mikrofon oder Standort.
	'permissions-policy': 'camera=(), microphone=(), geolocation=()'
};

export function addSecurityHeaders(response) {
	for (const [name, value] of Object.entries(SECURITY_HEADERS)) response.headers.set(name, value);
	return response;
}
