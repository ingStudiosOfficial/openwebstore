import { defineHandler, getQuery } from 'nuxt/server';

export default defineHandler((event) => {
	const { path } = getQuery(event);
	if (typeof path !== 'string') {
		return {
			title: 'communication',
			extensions: [],
		};
	}

	const name = path.split('/').filter(Boolean).pop() || '';

	const i18nName = getExtensionCollectionName(name);

	return {
		title: i18nName,
		extensions: [],
	};
});
