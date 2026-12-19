<script setup lang="ts">
import CategoryHeader from '~/components/categories/CategoryHeader.vue';
import CategoryItem from '~/components/categories/CategoryItem.vue';

definePageMeta({
	name: 'extensions',
});

const route = useRoute();
</script>

<template>
	<div>
		<VLayout class="extensions-layout">
			<VNavigationDrawer
				class="drawer"
				permanent
				location="left"
				border="false"
				color="transparent"
				floating
			>
				<CategoryHeader title="Productivity" />
				<CategoryItem title="Communication" url="/productivity/communication" />
				<CategoryItem title="Developer Tools" url="/productivity/developer" />
				<CategoryItem title="Education" url="/productivity/education" />
				<CategoryItem title="Tools" url="/productivity/tools" />
				<CategoryItem title="Workflow & Planning" url="/productivity/workflow" />
				<VDivider class="divider" />

				<CategoryHeader title="Lifestyle" />
				<CategoryItem title="Art & Design" url="lifestyle/art" />
				<CategoryItem title="Entertainment" url="lifestyle/entertainment" />
				<CategoryItem title="Games" url="lifestyle/games" />
				<CategoryItem title="Household" url="lifestyle/household" />
				<CategoryItem title="Just for Fun" url="lifestyle/fun" />
				<CategoryItem title="News & Weather" url="lifestyle/news" />
				<CategoryItem title="Shopping" url="lifestyle/shopping" />
				<CategoryItem title="Social Networking" url="lifestyle/social" />
				<CategoryItem title="Travel" url="lifestyle/travel" />
				<CategoryItem title="Well-being" url="lifestyle/well_being" />
				<VDivider class="divider" />

				<CategoryHeader title="Browser utilities" />
				<CategoryItem title="Accessibility" url="browser/accessibility" />
				<CategoryItem title="Functionality & UI" url="browser/functionality" />
				<CategoryItem title="Privacy & Security" url="browser/privacy" />
			</VNavigationDrawer>
			<ExtensionsHome v-if="route.path === '/category/extensions'" class="flex-grow-1" />
		</VLayout>
	</div>
</template>

<style lang="css" scoped>
.drawer {
	margin-left: 26px;
	margin-right: 48px;
	width: 230px;
}

:deep(.drawer) {
	position: relative !important;
	height: auto !important;
	min-height: 100%;
	top: 0 !important;
	bottom: auto !important;
}

:deep(.drawer .v-navigation-drawer__content) {
	height: auto !important;
	overflow-y: visible !important;
}

.extensions-layout {
	width: 100%;
	min-height: 100dvh;
	margin-top: 36px;
}

.divider {
	margin: 20px 0;
}
</style>
