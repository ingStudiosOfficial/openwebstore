<script setup lang="ts">
const props = defineProps<{
	title: string;
	description: string;
	imageUrl: string;
	maxWidth: string;
}>();
</script>

<template>
	<VCard
		class="featured-card"
		:style="{
			maxWidth: props.maxWidth,
		}"
		variant="tonal"
		color="secondary"
		@click="() => {}"
	>
		<VImg class="ext-img" :src="props.imageUrl" />
		<p class="title">{{ props.title }}</p>
		<span class="rating">4.8 <VIcon icon="mdi-star" size="18px" /></span>
		<p class="description">{{ props.description }}</p>
	</VCard>
</template>

<style lang="css" scoped>
.featured-card {
	width: 100%;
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

	.rating {
		display: flex;
		flex-direction: row;
		align-items: center;
		font-size: 0.875rem;
		font-weight: 400;
		margin-top: 4px;
		color: rgb(var(--v-theme-on-surface));
	}

	.description {
		-webkit-box-orient: vertical;
		display: -webkit-box;
		-webkit-line-clamp: 2;
		line-clamp: 2;
		overflow: hidden;
		font-size: 0.875rem;
		font-weight: 400;
		margin: 8px 0 0;
		min-height: 2.5rem;
		color: rgb(var(--v-theme-on-surface));
	}
}
</style>
