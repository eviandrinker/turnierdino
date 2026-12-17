export function tournamentLink(origin, id, join = false) {
	return new URL((join ? '/beitreten/' : '/turnier/') + encodeURIComponent(id), origin).href;
}

export async function tournamentQr(origin, id, join = false) {
	const { default: QRCode } = await import('qrcode');
	return QRCode.toDataURL(tournamentLink(origin, id, join), {
		errorCorrectionLevel: 'M', margin: 4, scale: 24
	});
}
