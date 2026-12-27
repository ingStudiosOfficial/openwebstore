<template>
	<div class="gallery">
		<VCarousel continuous>
			<VCarouselItem src="/images/test_screenshot.png" />
			<VCarouselItem src="/images/test_screenshot.png" />
			<VCarouselItem src="/images/test_screenshot.png" />
			<VCarouselItem src="/images/test_screenshot.png" />
		</VCarousel>
	</div>
	<div class="overview">
		<h2 class="overview-text">Overivew</h2>
	</div>
	<div class="description">
		<p class="description-text">
			A Lightweight Material You Calculator Calculite, a lightweight Material You themed
			calculator from the creator of InfiniteCopy. Calculate anything by opening Calculite in
			the sidebar on any tab. Easily calculate expressions by selecting some text and clicking
			calculate in the context menu. Type and calculate in the address bar and copy the
			result.
		</p>
	</div>
	<VDivider />
</template>

<style lang="css" scoped>
.gallery {
	width: 100%;
	margin: 44px auto;
}

.overview,
.description {
	width: 100%;
}

.description {
	margin-bottom: 24px;
}

.overview-text {
	font-size: 1.75rem;
	font-weight: 700;
}

.description-text {
	font-size: 1rem;
	font-weight: 400;
}
</style>
