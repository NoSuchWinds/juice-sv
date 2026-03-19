export function getLuid(): string {
	return Math.floor((Math.random() + 1) * 10e12)
		.toString(36)
		.substring(0, 8);
}
