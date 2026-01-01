import { json } from '@sveltejs/kit';
import { dev } from '$app/env';
import { appId, isValidId } from '#lib';
import type { RequestHandler } from './$types';

export const prerender = false;

export const GET: RequestHandler = ({ url }) => {
	const nonce = url.searchParams.get('nonce');
	if (nonce !== null && !isValidId(nonce)) {
		return json({ error: 'invalid nonce' }, { status: 400 });
	}
	const buildCheck = dev
		? { ok: false, detail: 'running in development mode' }
		: { ok: true, detail: 'production build' };
	const body: Record<string, unknown> = {
		app: appId,
		status: buildCheck.ok ? 'ok' : 'fail',
		checks: { build: buildCheck }
	};
	if (nonce !== null) {
		body.nonce = nonce;
	}
	return json(body, { status: buildCheck.ok ? 200 : 503 });
};
