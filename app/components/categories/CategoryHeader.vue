<script setup lang="ts">
const props = defineProps<{
	title: string;
}>();

const { t } = useI18n();
</script>

<template>
	<VListItem>
		<VListItemTitle class="category-header">{{
			t(`extensions_categories.headers.${props.title}`)
		}}</VListItemTitle>
	</VListItem>
</template>

<style lang="css" scoped>
.category-header {
	font-size: 1rem;
	font-weight: 500;
}
</style>
