<script setup lang="ts">
const route = useRoute();

const getRouteBaseName = useRouteBaseName();

const { t } = useI18n();

const localePath = useLocalePath();

const currentTab = ref<'home' | 'extensions' | 'themes'>(
	getRouteBaseName(route) as 'home' | 'extensions' | 'themes',
);
</script>

<template>
	<div>
		<VApp class="app">
			<VAppBar>
				<template #prepend>
					<RouterLink
						:to="
							localePath({
								name: 'home',
							})
						"
						class="home-link"
					>
						<div class="logo-text">
							<NuxtImg class="logo" src="/logo.svg" />
							<span>{{ t('appbar.title') }}</span>
						</div>
					</RouterLink>
				</template>
				<VTextField
					density="compact"
					variant="solo-filled"
					:label="t('appbar.searchbar')"
					prepend-inner-icon="mdi-magnify"
					rounded="pill"
					flat
					hide-details
					single-line
					clearable
					style="max-width: 400px"
				/>
				<template #append>
					<VBtn
						icon="mdi-github"
						href="https://github.com/ingStudiosOfficial/openwebstore"
						target="_blank"
					/>
				</template>
			</VAppBar>
			<VMain>
				<div style="padding-left: 8px">
					<VTabs v-model="currentTab">
						<VTab
							value="home"
							:to="
								localePath({
									name: 'home',
								})
							"
							>{{ t('tabs.discover') }}</VTab
						>
						<VTab
							value="extensions"
							:to="
								localePath({
									name: 'extensions',
								})
							"
							>{{ t('tabs.extensions') }}</VTab
						>
						<VTab
							value="themes"
							:to="
								localePath({
									name: 'themes',
								})
							"
							>{{ t('tabs.themes') }}</VTab
						>
					</VTabs>
				</div>
				<NuxtPage />
			</VMain>
		</VApp>
	</div>
</template>

<style lang="css" scoped>
.logo {
	height: 25px;
}

.logo-text {
	display: flex;
	flex-direction: row;
	align-items: center;
	justify-content: center;
	padding: 8px;
	box-sizing: border-box;
	gap: 8px;
	font-size: 1.4rem;
	width: fit-content;
}

.home-link {
	text-decoration: none;
	color: inherit;
}
</style>
