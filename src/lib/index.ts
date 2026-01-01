export const appId = 'sveltekit-ssr';

const idPattern = /^[A-Za-z0-9_-]{1,64}$/;

export function isValidId(value: string): boolean {
	return idPattern.test(value);
}
