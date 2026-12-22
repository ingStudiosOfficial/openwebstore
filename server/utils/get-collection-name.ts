export function getExtensionCollectionName(path: string) {
	switch (path) {
		case 'communication':
			return 'communication';
		case 'developer':
			return 'developer_tools';
		case 'education':
			return 'education';
		case 'tools':
			return 'tools';
		case 'workflow':
			return 'workflow_planning';
		case 'art':
			return 'art_design';
		case 'entertainment':
			return 'entertainment';
		case 'games':
			return 'games';
		case 'household':
			return 'household';
		case 'fun':
			return 'just_for_fun';
		case 'news':
			return 'news_weather';
		case 'shopping':
			return 'shopping';
		case 'social':
			return 'social_networking';
		case 'travel':
			return 'travel';
		case 'well-being':
			return 'well_being';
		case 'accessibility':
			return 'accessibility';
		case 'functionality':
			return 'functionality_ui';
		case 'privacy':
			return 'privacy_security';
		default:
			return 'communication';
	}
}

export function getThemeCollectionName(path: string) {
	switch (path) {
		case 'artist':
			return 'artist_series';
		case 'animals':
			return 'animals';
		case 'art':
			return 'art_design';
		case 'cars':
			return 'cars';
		case 'colors':
			return 'colors';
		case 'dark':
			return 'dark_black';
		case 'entertainment':
			return 'entertainment';
		case 'games':
			return 'games_anime';
		case 'minimalist':
			return 'minimalist';
		case 'nature':
			return 'nature_landscapes';
		case 'space':
			return 'space';
		case 'other':
			return 'other';
		default:
			return 'artist_series';
	}
}
