<script setup lang="ts">
const { t } = useI18n();
</script>

<template>
	<main>
		<h1 class="extensions-header">{{ t('tabs.themes') }}</h1>
		<div class="theme-collection">
			<CardColors />
			<CategorySection name="dark_themes" :has-description="true" />
			<CategorySection name="spring_themes" :has-description="true" />
			<CategorySection name="for_animal_lovers" :has-description="true" />
			<CategorySection name="relaxing_themes" :has-description="true" />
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

.theme-collection {
	display: flex;
	flex-direction: column;
	gap: 56px;
	margin: 24px 0;
}
</style>
