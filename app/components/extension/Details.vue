<template>
	<div class="details-wrapper">
		<div class="details-top">
			<div class="details-name-logo">
				<NuxtImg class="details-img" src="https://ingstudios.dev/products/calculite.png" />
				<h1 class="details-name">Calculite</h1>
			</div>
			<VBtn>Add to browser</VBtn>
		</div>
		<div class="details-middle">
			<NuxtLink class="ext-link" href="https://calculite.ingstudios.dev"
				>calculite.ingstudios.dev</NuxtLink
			>
			<div class="details-info">
				<VDivider :vertical="true" />
				<span class="ext-rating">5.0 <Icon name="mdi:star" /></span>
				<span>11</span>
				<span>Jul 26, 2026</span>
			</div>
		</div>
	</div>
</template>

<style lang="css" scoped>
.details-wrapper {
	display: grid;
	grid-template-rows: repeat(3, 1fr);
}

.details-top {
	width: 100%;
	display: flex;
	flex-direction: row;
	align-items: center;
	justify-content: space-between;
}

.details-name-logo {
	gap: 16px;
	display: flex;
	flex-direction: row;
	align-items: center;
}

.details-img {
	width: 60px;
	height: 60px;
	border-radius: 8px;
}

.details-name {
	font-size: 2rem;
	font-weight: 700;
	margin: 0;
}

.details-middle {
	margin-top: 24px;
	display: flex;
	flex-direction: row;
	align-items: center;
}

.details-info {
	display: flex;
	flex-direction: row;
	align-items: center;
	gap: 16px;
}

.ext-link {
	font-size: 1rem;
	max-width: 400px;
	overflow: hidden;
	text-overflow: ellipsis;
	white-space: nowrap;
	text-decoration: none;
}

.ext-rating {
	font-weight: 500;
	margin-right: 2px;
	font-size: 1.375rem;
}
</style>
