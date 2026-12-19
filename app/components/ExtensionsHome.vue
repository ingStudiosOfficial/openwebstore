<template>
	<main>
		<h1 class="extensions-header">Extensions</h1>
		<div class="extension-collection">
			<FavoritesCard />
			<CategorySection
				title="Developer tools"
				description="Supercharge your web development with these helpful extensions"
			/>
			<CategorySection
				title="It's all fun and games"
				description="Never get bored with these extensions designed to keep you playing"
			/>
			<CategorySection
				title="Block all those ads"
				description="Remove those destracting pop-ups to help you focus better"
			/>
			<CategorySection
				title="Stay up-to-date"
				description="These extensions keep you well-informed on the latest news"
			/>
			<CategorySection
				title="Built by (ing) Studios"
				description="Support these extensions built by the developer of the Open Web Store"
			/>
		</div>
	</main>
</template>

<style lang="css" scoped>
main {
	padding-right: 24px;
	max-width: 1600px;
	box-sizing: border-box;
}

.extensions-header {
	font-size: 2rem;
	font-weight: 600;
	margin: 0;
}

.extension-collection {
	display: flex;
	flex-direction: column;
	gap: 56px;
	margin: 24px 0;
}
</style>
