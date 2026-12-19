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
		<div class="items">
			<FeaturedExtensionCard
				title="Calculite"
				image-url="https://lh3.googleusercontent.com/_JfM5-slSvTml4QEoOQSgRNRWbI-oKZzSr_-kNtZjflouvFsDUz56Arjb-stGNRJ5bi8gyPweB-6hg71UV4DfO80NQ=s275-w275-h175"
				description="A really long description for the extension that should get truncated about now"
			/>
		</div>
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

.items {
	display: grid;
	grid-template-columns: repeat(5, minmax(0, 1fr));
	column-gap: 24px;
	margin-top: 24px;
}
</style>
