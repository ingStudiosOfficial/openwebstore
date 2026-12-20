<script setup lang="ts">
const { t } = useI18n();
</script>

<template>
	<main>
		<h1 class="extensions-header">{{ t('tabs.extensions') }}</h1>
		<div class="extension-collection">
			<FavoritesCard />
			<CategorySection name="developer_tools" :has-description="true" />
			<CategorySection name="fun_games" :has-description="true" />
			<CategorySection name="ads" :has-description="true" />
			<CategorySection name="up_to_date" :has-description="true" />
			<CategorySection name="ingstudios" :has-description="true" />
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
	display: flex;
	flex-direction: column;
	gap: 56px;
	margin: 24px 0;
}
</style>
