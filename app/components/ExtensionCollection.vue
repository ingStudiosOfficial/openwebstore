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
			{{ t(`extension_catagories.items.${collectionData?.title}`) }}
		</h1>
		<div class="extension-collection">
			<FeaturedExtensionCard
				v-for="(_, i) in Array.from({ length: 5 })"
				:key="i"
				title="Calculite"
				description="Calculite calculator"
				image-url="https://lh3.googleusercontent.com/_JfM5-slSvTml4QEoOQSgRNRWbI-oKZzSr_-kNtZjflouvFsDUz56Arjb-stGNRJ5bi8gyPweB-6hg71UV4DfO80NQ=s275-w275-h175"
			/>
		</div>
	</main>
</template>

<style lang="css" scoped>
main {
	padding-right: 24px;
	max-width: 1600px;
	box-sizing: border-box;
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
	max-width: 1080px;
	grid-template-columns: repeat(4, minmax(0, 1fr));
}
</style>
