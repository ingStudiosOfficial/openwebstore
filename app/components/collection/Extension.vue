<script setup lang="ts">
const { t, defaultLocale } = useI18n();

const route = useRoute();

const localePath = useLocalePath();

const { data: collectionData } = await useFetch(
	`/api/extension-collection?path=${getBasePath(route.path)}`,
);

function getBasePath(path: string) {
	return localePath(path, defaultLocale);
}
</script>

<template>
	<main>
		<h1 class="extensions-header">
			{{ t(`extension_categories.items.${collectionData?.title}`) }}
		</h1>
		<div class="extension-collection">
			<FeaturedExtensionCard
				v-for="(_, i) in Array.from({ length: 5 })"
				:key="i"
				title="Calculite"
				description="Calculite calculator"
				image-url="/images/test_banner.png"
				max-width="100%"
			/>
		</div>
	</main>
</template>

<style lang="css" scoped>
main {
	padding-right: 24px;
	max-width: 1600px;
	box-sizing: border-box;
	width: 100%;
}

.extensions-header {
	font-size: 2rem;
	font-weight: 600;
	margin: 0;
}

.extension-collection {
	display: grid;
	column-gap: 24px;
	row-gap: 16px;
	margin: 24px 0;
	grid-template-columns: repeat(5, minmax(0, 1fr));
	width: 100%;
}
</style>
