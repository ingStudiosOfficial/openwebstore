<script setup lang="ts">
const { t } = useI18n();
</script>

<template>
	<div class="favorites-wrapper">
		<VSheet class="sheet">
			<h2 class="fav-text">{{ t('categories.2026_favorites.title') }}</h2>
			<p class="desc">{{ t('categories.2026_favorites.description') }}</p>
			<VBtn variant="outlined" size="large" to="/collection/2026_favorites">{{
				t('buttons.see_collection')
			}}</VBtn>
		</VSheet>
	</div>
</template>

<style lang="css" scoped>
.favorites-wrapper {
	width: 100%;
	box-sizing: border-box;
}

.sheet {
	padding: 64px;
	display: flex;
	flex-direction: column;
	gap: 8px;
	align-items: start;
	justify-content: center;
	border-radius: 20px;
	background-image: url('/images/hero/marquee_blue_patterned.png');
	background-size: cover;
	background-position: center;
	background-repeat: no-repeat;
	box-sizing: border-box;

	.fav-text {
		font-size: 1.75rem;
		font-weight: 600;
		margin: 0;
		text-align: left;
	}

	.desc {
		margin: 0;
		font-size: 1rem;
		font-weight: 400;
		text-align: left;
		margin-bottom: 24px;
	}
}
</style>
