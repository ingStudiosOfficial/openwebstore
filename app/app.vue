<script setup lang="ts">
const router = useRouter();

const route = useRoute();

const currentTab = ref<'home' | 'extensions' | 'themes'>(
	route.name as 'home' | 'extensions' | 'themes',
);

watch(currentTab, (tab) => {
	router.push({
		name: tab,
	});
});
</script>

<template>
	<div>
		<VApp class="app">
			<VAppBar>
				<template #prepend>
					<RouterLink to="/" class="home-link">
						<div class="logo-text">
							<NuxtImg class="logo" src="/logo.svg" />
							<span>open web store</span>
						</div>
					</RouterLink>
				</template>
				<VTextField
					density="compact"
					variant="solo-filled"
					label="Search extensions and themes"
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
						<VTab value="home">Discover</VTab>
						<VTab value="extensions">Extensions</VTab>
						<VTab value="themes">Themes</VTab>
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
