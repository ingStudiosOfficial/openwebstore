import { defineHandler, getQuery } from 'nuxt/server';
import { getGenericCollectionName } from '../utils/get-collection-name';

export default defineHandler((event) => {
	const { path } = getQuery(event);
	if (typeof path !== 'string') {
		return {
			title: 'get_started',
			extensions: [],
		};
	}

	const name = path.split('/').filter(Boolean).pop() || '';

	const i18nName = getGenericCollectionName(name);

	return {
		title: i18nName,
		extensions: [],
	};
});
