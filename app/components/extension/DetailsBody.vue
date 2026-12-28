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
		<h2 class="section-header overview-text">Overivew</h2>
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
	<div class="rating">
		<h2 class="section-header rating-text">
			5 out of 5
			<VIcon
				v-for="(_, i) in Array.from({ length: 5 })"
				:key="i"
				icon="mdi-star"
				size="30px"
			/>
		</h2>
		<span class="rating-desc">1 rating</span>
		<VBtn class="reviews-btn" variant="text">See all reviews</VBtn>
	</div>
	<VDivider />
	<div class="details">
		<h2 class="section-header details-text">Details</h2>
	</div>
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

.section-header {
	font-size: 1.75rem;
	font-weight: 700;
}

.rating-text {
	margin: 23.24px 0 16px 0;
}

.description-text {
	font-size: 1rem;
	font-weight: 400;
}

.rating {
	display: flex;
	flex-direction: column;
}

.rating-desc {
	font-size: 1rem;
	font-weight: 400;
	margin-bottom: 40px;
}

.reviews-btn {
	width: fit-content;
}

.details {
	display: flex;
	flex-direction: column;
}

.details-text {
	margin: 23.24px 0;
}
</style>
