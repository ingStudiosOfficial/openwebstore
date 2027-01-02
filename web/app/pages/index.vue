<script setup lang="ts">
definePageMeta({
	name: 'home',
});

const { t } = useI18n();

useSeoMeta({
	title: t('pages.home.title'),
});
</script>

<template>
	<main>
		<WelcomeHero />
		<CategorySection name="featured" :has-description="false" />
		<CategorySection name="ads" :has-description="true" />
		<CategorySection name="writing" :has-description="true" />
	</main>
</template>

<style lang="css" scoped>
main {
	display: flex;
	width: 100%;
	flex-direction: column;
	align-items: center;
	margin: 10px;
	margin-top: 56px;
	gap: 56px;
	box-sizing: border-box;
	padding: 0 24px;
}
</style>
