<script setup lang="ts">
const props = defineProps<{
	title: string;
	url: string;
}>();

const router = useRouter();

function goToCategory() {
	router.push(`/category/extensions/${props.url}`);
}
</script>

<template>
	<VListItem rounded="32px" @click="goToCategory()">
		<VListItemTitle class="category-item">{{ props.title }}</VListItemTitle>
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
