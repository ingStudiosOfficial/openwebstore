<template>
	<div class="body-wrapper">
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
				calculator from the creator of InfiniteCopy. Calculate anything by opening Calculite
				in the sidebar on any tab. Easily calculate expressions by selecting some text and
				clicking calculate in the context menu. Type and calculate in the address bar and
				copy the result.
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
			<div class="details-boxes">
				<div class="detail-box">
					<p class="detail-header">Version</p>
					<p>2.1.2</p>
				</div>
				<div class="detail-box">
					<p class="detail-header">Size</p>
					<p>134KiB</p>
				</div>
				<div class="detail-box">
					<p class="detail-header">Developer</p>
					<p>Website</p>
					<p>Email</p>
				</div>
				<div class="detail-box">
					<p class="detail-header">Updated</p>
					<p>July 26, 2026</p>
				</div>
				<div class="detail-box">
					<p class="detail-header">Languages</p>
					<p>English</p>
				</div>
			</div>
		</div>
		<VDivider />
		<div class="privacy">
			<h2 class="section-header privacy-text">Privacy</h2>
			<p style="margin-bottom: 24px">
				The developer has disclosed that it will not collect or use your data.
			</p>
			<p class="declares-header">This developer declares your data is</p>
			<ul class="declares-list">
				<li>Not being sold to third parties</li>
				<li>
					Not being used or transferred for purposes that are unrelated to the item's core
					functionality
				</li>
				<li>
					Not being used or transferred to determine creditworthiness or for lending
					purposes
				</li>
			</ul>
		</div>
	</div>
</template>

<style lang="css" scoped>
.body-wrapper {
	max-width: 1072px;
}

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
	margin-bottom: 24px;
}

.details,
.privacy {
	display: flex;
	flex-direction: column;
}

.details-text {
	margin: 23.24px 0;
}

.details-boxes {
	display: grid;
	grid-template-rows: repeat(2, 1fr);
	grid-template-columns: repeat(4, 1fr);
}

.detail-box {
	p {
		margin: 0;
		font-size: 1rem;
		font-weight: 400;
	}

	.detail-header {
		font-size: 1rem;
		font-weight: 500;
	}
}

.privacy {
	p {
		margin: 0;
		font-size: 1rem;
	}

	.declares-header {
		font-weight: 500;
		margin-bottom: 13.28px;
	}

	.declares-list {
		margin: 16px 0;
	}
}
</style>
