<script setup lang="ts">
definePageMeta({
	name: 'home',
});
</script>

<template>
	<main>
		<WelcomeHero />
		<CategorySection title="Featured" />
		<CategorySection
			title="Block all those ads"
			description="Remove those destracting pop-ups to help you focus better"
		/>
		<CategorySection
			title="Writing tools"
			description="Open-source writing tools to boost your productivity"
		/>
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
