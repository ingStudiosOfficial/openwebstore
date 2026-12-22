import { defineHandler, getQuery } from 'nuxt/server';
import { getThemeCollectionName } from '../utils/get-collection-name';

export default defineHandler((event) => {
	const { path } = getQuery(event);
	if (typeof path !== 'string') {
		return {
			title: 'artist_series',
			extensions: [],
		};
	}

	const name = path.split('/').filter(Boolean).pop() || '';

	const i18nName = getThemeCollectionName(name);

	return {
		title: i18nName,
		extensions: [],
	};
});
