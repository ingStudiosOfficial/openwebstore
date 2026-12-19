<script setup lang="ts">
const props = defineProps<{
	title: string;
	description?: string;
}>();
</script>

<template>
	<section class="category-wrapper">
		<h2 class="category-title">{{ props.title }}</h2>
		<p v-if="props.description" class="category-desc">{{ props.description }}</p>
	</section>
</template>

<style lang="css" scoped>
.category-wrapper {
	width: 100%;
	max-width: 1344px;
}

.category-title {
	font-size: 1.75rem;
	font-weight: 600;
	margin: 0;
}

.category-desc {
	font-size: 1rem;
	font-weight: 400;
	margin: 0;
}
</style>
