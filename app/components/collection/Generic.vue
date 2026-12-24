<script setup lang="ts">
const props = defineProps<{
	title: string;
	description?: string;
	extensions: unknown[];
}>();

const { t } = useI18n();
</script>

<template>
	<div>
		<h1 class="header">{{ t(props.title) }}</h1>
		<p v-if="props.description" class="description">{{ t(props.description) }}</p>
		<div class="extension-collection">
			<CardFeaturedExtension
				v-for="(_, i) in Array.from({ length: 5 })"
				:key="i"
				title="Calculite"
				description="Calculite calculator"
				image-url="/images/test_banner.png"
				max-width="100%"
			/>
		</div>
	</div>
</template>

<style lang="css" scoped>
.header {
	font-size: 2rem;
	font-weight: 600;
	text-align: center;
	margin: 40px 0 0;
}

.description {
	font-size: 0.875rem;
	font-weight: 400;
	margin-top: 4px;
	text-align: center;
}

.extension-collection {
	display: grid;
	gap: 24px;
	grid-template-columns: repeat(5, minmax(0, 1fr));
	margin: 40px auto;
	max-width: 1344px;
	width: 100%;
}
</style>
