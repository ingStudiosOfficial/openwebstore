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
			<VDivider :vertical="true" />
			<div class="details-info">
				<div class="ext-rating-wrapper">
					<span class="ext-rating">5.0 <VIcon icon="mdi-star" size="18px" /></span>
					<NuxtLink to="/" class="subtext rating-link">1 rating</NuxtLink>
				</div>
				<div class="ext-users-wrapper">
					<span class="ext-users">11</span>
					<span class="subtext">users</span>
				</div>
				<div class="ext-update-date-wrapper">
					<span class="ext-update-date">Jul 26, 2026</span>
					<span class="subtext">latest update</span>
				</div>
			</div>
		</div>
		<div class="details-bottom">
			<VChip :rounded="8">Extension</VChip>
			<VChip :rounded="8">Tools</VChip>
			<VBtn prepend-icon="mdi-share-variant" variant="text">Share</VBtn>
		</div>
	</div>
</template>

<style lang="css" scoped>
.details-wrapper {
	display: grid;
	grid-template-rows: repeat(3, 1fr);
	max-width: 1072px;
	width: 100%;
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
	margin-left: 32px;
}

.ext-link {
	font-size: 1rem;
	max-width: 400px;
	overflow: hidden;
	text-overflow: ellipsis;
	white-space: nowrap;
	text-decoration: none;
	margin-right: 32px;
}

.ext-rating,
.ext-users,
.ext-update-date {
	font-weight: 500;
	font-size: 1.375rem;
}

.ext-rating-wrapper,
.ext-users-wrapper,
.ext-update-date-wrapper {
	margin-right: 2px;
	display: flex;
	flex-direction: column;
	gap: 4px;

	.subtext {
		font-size: 0.875rem;
		font-weight: 400;
	}
}

.rating-link {
	text-decoration: none;
}

.details-bottom {
	margin-top: 24px;
	display: flex;
	flex-direction: row;
	align-items: center;
	gap: 8px;
}
</style>
