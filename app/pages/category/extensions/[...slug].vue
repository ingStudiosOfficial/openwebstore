<script setup lang="ts">
definePageMeta({
	name: 'extensions',
});

const route = useRoute();

const localePath = useLocalePath();

const { defaultLocale, t } = useI18n();

const { data: collectionData } = await useFetch(
	`/api/extension-collection?path=${getBasePath(route.path)}`,
);

const pageTitle = computed(() => {
	const title = collectionData.value?.title
		? t(`extension_categories.items.${collectionData.value.title}`)
		: 'Collection';
	console.log(title);
	return title;
});

useSeoMeta({
	title: pageTitle,
});

function getBasePath(path: string) {
	return localePath(path, defaultLocale);
}
</script>

<template>
	<div>
		<VLayout class="extensions-layout d-flex justify-center">
			<VNavigationDrawer
				class="drawer position-static"
				permanent
				location="left"
				border="false"
				color="transparent"
				floating
			>
				<CategoryHeader title="productivity" />
				<CategoryItem
					title="communication"
					url="productivity/communication"
					type="extension"
				/>
				<CategoryItem
					title="developer_tools"
					url="productivity/developer"
					type="extension"
				/>
				<CategoryItem title="education" url="productivity/education" type="extension" />
				<CategoryItem title="tools" url="productivity/tools" type="extension" />
				<CategoryItem
					title="workflow_planning"
					url="productivity/workflow"
					type="extension"
				/>
				<VDivider class="divider" />

				<CategoryHeader title="lifestyle" />
				<CategoryItem title="art_design" url="lifestyle/art" type="extension" />
				<CategoryItem
					title="entertainment"
					url="lifestyle/entertainment"
					type="extension"
				/>
				<CategoryItem title="games" url="lifestyle/games" type="extension" />
				<CategoryItem title="household" url="lifestyle/household" type="extension" />
				<CategoryItem title="just_for_fun" url="lifestyle/fun" type="extension" />
				<CategoryItem title="news_weather" url="lifestyle/news" type="extension" />
				<CategoryItem title="shopping" url="lifestyle/shopping" type="extension" />
				<CategoryItem title="social_networking" url="lifestyle/social" type="extension" />
				<CategoryItem title="travel" url="lifestyle/travel" type="extension" />
				<CategoryItem title="well_being" url="lifestyle/well_being" type="extension" />
				<VDivider class="divider" />

				<CategoryHeader title="browser_utilities" />
				<CategoryItem title="accessibility" url="browser/accessibility" type="extension" />
				<CategoryItem
					title="functionality_ui"
					url="browser/functionality"
					type="extension"
				/>
				<CategoryItem title="privacy_security" url="browser/privacy" type="extension" />
			</VNavigationDrawer>
			<ExtensionsHome
				v-if="getBasePath(route.path) === '/category/extensions'"
				class="flex-grow-1"
			/>
			<CollectionExtension
				v-else-if="collectionData"
				:title="collectionData.title"
				:extensions="collectionData.extensions"
				class="flex-grow-1"
			/>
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
