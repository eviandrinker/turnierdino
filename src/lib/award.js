// Ein Seitenwechsel oder ein weiterer Live-Abruf ist kein neuer Turnierabschluss.
export function shouldCelebrate(previous, current) {
	return previous.id === current.id && !previous.winner && Boolean(current.winner);
}
