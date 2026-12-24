<script setup lang="ts">
definePageMeta({
	name: 'collection',
});

const route = useRoute();

const localePath = useLocalePath();

const { defaultLocale, t } = useI18n();

const { data: collectionData } = await useFetch(
	`/api/generic-collection?path=${getBasePath(route.path)}`,
);

const pageTitle = computed(() => {
	const title = collectionData.value?.title
		? t(`categories.${collectionData.value.title}.title`)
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
	<CollectionGeneric
		v-if="collectionData"
		:title="`categories.${collectionData.title}.title`"
		:description="`categories.${collectionData.title}.description`"
		:extensions="collectionData.extensions"
	/>
</template>
