<script setup lang="ts">
const props = defineProps<{
	title: string;
	url: string;
	type: 'extension' | 'theme';
}>();

const { t } = useI18n();

const localePath = useLocalePath();

async function goToCategory() {
	await navigateTo(localePath(`/category/${props.type}s/${props.url}`));
}
</script>

<template>
	<VListItem rounded="32px" @click="goToCategory()">
		<VListItemTitle class="category-item">{{
			t(`${props.type}_categories.items.${props.title}`)
		}}</VListItemTitle>
	</VListItem>
</template>

<style lang="css" scoped>
.category-item {
	font-size: 0.875rem;
	font-weight: 400;
	overflow: hidden;
	text-overflow: ellipsis;
	white-space: nowrap;
}
</style>
