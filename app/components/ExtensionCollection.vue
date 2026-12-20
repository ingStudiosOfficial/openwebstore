<script setup lang="ts">
const { t } = useI18n();

const { data: collectionData } = await useFetch('/api/extension-collection');
</script>

<template>
	<main>
		<h1 class="extensions-header">
			{{ t(`extension_catagories.items.${collectionData?.title}`) }}
		</h1>
		<div class="extension-collection"></div>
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
	display: flex;
	flex-direction: column;
	gap: 56px;
	margin: 24px 0;
}
</style>
