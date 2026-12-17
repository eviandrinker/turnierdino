import { PDFDocument, PageSizes, StandardFonts, grayscale } from 'pdf-lib';
import { matchdays } from '../matchdays.js';
import { matchLabel } from '../presentation.js';

export function scheduleSections(teams, matches) {
	const names = new Map(teams.map(t => [t.id, t.name]));
	return matchdays(matches).map(day => ({
		title: day.phase === 'gruppe' ? `Gruppenphase · Runde ${day.round}` : day.label,
		rows: day.matches.map(m => [
			m.matchNumber, m.scheduledTime, m.field, m.group || '–',
			matchLabel(names, m, 'A'), matchLabel(names, m, 'B'),
			m.status === 'Beendet' ? `${m.scoreA} : ${m.scoreB}` : '___ : ___'
		])
	}));
}

export async function schedulePdf(tournament, teams, matches) {
	const doc = await PDFDocument.create();
	doc.setTitle('Spielplan – ' + tournament.name);
	const regular = await doc.embedFont(StandardFonts.Helvetica);
	const bold = await doc.embedFont(StandardFonts.HelveticaBold);
	const supported = new Set(regular.getCharacterSet());
	const [width, height] = PageSizes.A4;
	const margin = 34;
	const inner = width - 2 * margin;
	const columns = [32, 44, 32, 45, 157, 157, inner - 467];
	const modes = { liga: 'Liga', gruppen_ko: 'Gruppen + K.-o.', ko: 'Nur K.-o.' };
	let page, y;

	function clean(value) {
		return Array.from(String(value).normalize('NFC'), c => supported.has(c.codePointAt(0)) ? c : '?').join('');
	}

	function text(value, x, baseline, size, font = regular, shade = 0) {
		page.drawText(clean(value), { x, y: baseline, size, font, color: grayscale(shade) });
	}

	function lines(value, font, size, maxWidth) {
		const rows = [''];
		for (const char of clean(value)) {
			if (font.widthOfTextAtSize(rows.at(-1) + char, size) > maxWidth) rows.push('');
			rows[rows.length - 1] += char;
		}
		return rows;
	}

	function newPage() {
		page = doc.addPage(PageSizes.A4);
		page.drawRectangle({ x: 0, y: 0, width, height, color: grayscale(1) });
		text('Turnierdino.', margin, height - 40, 13, bold);
		text('SPIELPLAN', width - margin - 55, height - 40, 9, bold);
		y = height - 75;
		for (const line of lines(tournament.name, bold, 21, inner)) {
			text(line, margin, y, 21, bold);
			y -= 24;
		}
		text(`${modes[tournament.mode]}   ·   ${teams.length} Teams   ·   Start ${tournament.startTime} Uhr   ·   Spielfelder: ${tournament.fields}   ·   Spieldauer: ${tournament.matchDuration} Min.`, margin, y, 10);
		y -= 20;
	}

	function drawRow(cells, heading = false) {
		const rowHeight = Math.max(...cells.map(cell => cell.length)) * 12 + 10;
		if (heading) page.drawRectangle({ x: margin, y: y - rowHeight, width: inner, height: rowHeight, color: grayscale(.93) });
		let x = margin;
		cells.forEach((cell, i) => {
			cell.forEach((line, j) => text(line, x + 5, y - 14 - j * 12, heading ? 8 : 9, heading || i === 6 ? bold : regular));
			x += columns[i];
		});
		y -= rowHeight;
		page.drawLine({ start: { x: margin, y }, end: { x: width - margin, y }, thickness: .5, color: grayscale(.8) });
	}

	for (const section of scheduleSections(teams, matches)) {
		for (const [index, row] of section.rows.entries()) {
			const cells = row.map((value, i) => lines(value, i === 6 ? bold : regular, 9, columns[i] - 10));
			const needed = Math.max(...cells.map(cell => cell.length)) * 12 + 10;
			const pageBreak = !page || y < 48 + needed + (index === 0 ? 50 : 0);
			if (pageBreak) newPage();
			if (index === 0 || pageBreak) {
				text(section.title + (index ? ' (Fortsetzung)' : ''), margin, y - 19, 12, bold);
				y -= 28;
				drawRow(['Spiel', 'Zeit', 'Feld', 'Gruppe', 'Team A', 'Team B', 'Resultat'].map(label => [label]), true);
			}
			drawRow(cells);
		}
	}
	const pages = doc.getPages();
	for (const [index, sheet] of pages.entries()) {
		page = sheet;
		text(`Seite ${index + 1} von ${pages.length}`, margin, 23, 9, regular, .35);
	}
	return doc.save();
}
