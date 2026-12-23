<script setup lang="ts">
definePageMeta({
	name: 'themes',
});

const route = useRoute();

const localePath = useLocalePath();

const { defaultLocale, t } = useI18n();

const { data: collectionData } = await useFetch(
	`/api/theme-collection?path=${getBasePath(route.path)}`,
);

const pageTitle = computed(() => {
	const title = collectionData.value?.title
		? t(`theme_categories.items.${collectionData.value.title}`)
		: 'Collection';
	console.log(title);
	return title;
});

useSeoMeta({
	title: pageTitle,
});

function getBasePath(path: string) {
	return localePath(path, defaultLocale);
}
</script>

<template>
	<div>
		<VLayout class="themes-layout d-flex justify-center">
			<VNavigationDrawer
				class="drawer position-static"
				permanent
				location="left"
				border="false"
				color="transparent"
				floating
			>
				<CategoryItem title="artist_series" url="artist" type="theme" />
				<CategoryItem title="animals" url="animals" type="theme" />
				<CategoryItem title="art_design" url="art" type="theme" />
				<CategoryItem title="cars" url="cars" type="theme" />
				<CategoryItem title="colors" url="colors" type="theme" />
				<CategoryItem title="dark_black" url="dark" type="theme" />
				<CategoryItem title="entertainment" url="entertainment" type="theme" />
				<CategoryItem title="games_anime" url="games" type="theme" />
				<CategoryItem title="minimalist" url="minimalist" type="theme" />
				<CategoryItem title="nature_landscapes" url="nature" type="theme" />
				<CategoryItem title="space" url="space" type="theme" />
				<CategoryItem title="other" url="other" type="theme" />
			</VNavigationDrawer>
			<ExtensionsHome
				v-if="getBasePath(route.path) === '/category/extensions'"
				class="flex-grow-1"
			/>
			<CollectionTheme
				v-else-if="collectionData"
				:title="collectionData.title"
				:extensions="collectionData.extensions"
				class="flex-grow-1"
			/>
		</VLayout>
	</div>
</template>

<style lang="css" scoped>
.drawer {
	margin-left: 26px;
	margin-right: 48px;
	width: 230px;
}

:deep(.drawer) {
	position: relative !important;
	height: auto !important;
	min-height: 100%;
	top: 0 !important;
	bottom: auto !important;
}

:deep(.drawer .v-navigation-drawer__content) {
	height: auto !important;
	overflow-y: visible !important;
}

.themes-layout {
	width: 100%;
	min-height: 100dvh;
	margin-top: 36px;
}

.divider {
	margin: 20px 0;
}
</style>
