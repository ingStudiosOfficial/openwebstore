<script setup lang="ts">
import CategoryHeader from '~/components/categories/CategoryHeader.vue';
import CategoryItem from '~/components/categories/CategoryItem.vue';

definePageMeta({
	name: 'extensions',
});

const route = useRoute();

const localePath = useLocalePath();

const { defaultLocale } = useI18n();

function getBasePath(path: string) {
	return localePath(path, defaultLocale);
}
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
				<CategoryHeader title="productivity" />
				<CategoryItem title="communication" url="/productivity/communication" />
				<CategoryItem title="developer_tools" url="/productivity/developer" />
				<CategoryItem title="education" url="/productivity/education" />
				<CategoryItem title="tools" url="/productivity/tools" />
				<CategoryItem title="workflow_planning" url="/productivity/workflow" />
				<VDivider class="divider" />

				<CategoryHeader title="lifestyle" />
				<CategoryItem title="art_design" url="lifestyle/art" />
				<CategoryItem title="entertainment" url="lifestyle/entertainment" />
				<CategoryItem title="games" url="lifestyle/games" />
				<CategoryItem title="household" url="lifestyle/household" />
				<CategoryItem title="just_for_fun" url="lifestyle/fun" />
				<CategoryItem title="news_weather" url="lifestyle/news" />
				<CategoryItem title="shopping" url="lifestyle/shopping" />
				<CategoryItem title="social_networking" url="lifestyle/social" />
				<CategoryItem title="travel" url="lifestyle/travel" />
				<CategoryItem title="well_being" url="lifestyle/well_being" />
				<VDivider class="divider" />

				<CategoryHeader title="browser_utilities" />
				<CategoryItem title="accessibility" url="browser/accessibility" />
				<CategoryItem title="functionality_ui" url="browser/functionality" />
				<CategoryItem title="privacy_security" url="browser/privacy" />
			</VNavigationDrawer>
			<ExtensionsHome
				v-if="getBasePath(route.path) === '/category/extensions'"
				class="flex-grow-1"
			/>
			<ExtensionCollection v-else class="flex-grow-1" />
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
