<script setup lang="ts">
const props = defineProps<{
	title: string;
	description: string;
	imageUrl: string;
}>();
</script>

<template>
	<VCard class="featured-card" variant="tonal" color="secondary" @click="() => {}">
		<VImg class="ext-img" :src="props.imageUrl" />
		<p class="title">{{ props.title }}</p>
	</VCard>
</template>

<style lang="css" scoped>
.featured-card {
	max-width: 252px;
	box-sizing: border-box;
	padding: 16px;
	border-radius: 20px;

	.ext-img {
		border-radius: 12px;
	}

	.title {
		-webkit-box-orient: vertical;
		display: -webkit-box;
		-webkit-line-clamp: 1;
		overflow: hidden;
		line-clamp: 1;
		font-size: 1rem;
		font-weight: 500;
		margin: 12px 0 0;
		color: rgb(var(--v-theme-on-surface));
	}
}
</style>
