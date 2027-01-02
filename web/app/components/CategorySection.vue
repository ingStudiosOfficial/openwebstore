<script setup lang="ts">
const props = defineProps<{
	name: string;
	hasDescription: boolean;
}>();

const { t } = useI18n();
</script>

<template>
	<section class="category-wrapper">
		<h2 class="category-title">{{ t(`categories.${props.name}.title`) }}</h2>
		<p v-if="props.hasDescription" class="category-desc">
			{{ t(`categories.${props.name}.description`) }}
		</p>
		<div class="items">
			<CardFeaturedExtension
				v-for="(_, i) in Array.from({ length: 5 })"
				:key="i"
				title="Calculite"
				image-url="/images/test_banner.png"
				description="A really long description for the extension that should get truncated about now"
				max-width="252px"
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
