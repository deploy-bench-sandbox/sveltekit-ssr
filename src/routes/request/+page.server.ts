import { error } from '@sveltejs/kit';
import { isValidId } from '#lib';
import type { PageServerLoad } from './$types';

export const prerender = false;

export const load: PageServerLoad = ({ url }) => {
	const id = url.searchParams.get('id') ?? '';
	if (!isValidId(id)) {
		error(400, 'invalid id');
	}
	return { id };
};
