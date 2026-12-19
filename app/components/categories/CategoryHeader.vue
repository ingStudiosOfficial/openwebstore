<script setup lang="ts">
const props = defineProps<{
	title: string;
}>();
</script>

<template>
	<VListItem>
		<VListItemTitle class="category-header">{{ props.title }}</VListItemTitle>
	</VListItem>
</template>

<style lang="css" scoped>
.category-header {
	font-size: 1rem;
	font-weight: 500;
}
</style>
