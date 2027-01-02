<script setup lang="ts">
const { t } = useI18n();
</script>

<template>
	<div class="colors-wrapper">
		<VSheet class="sheet">
			<h2 class="color-text">{{ t('categories.color_themes.title') }}</h2>
			<p class="desc">{{ t('categories.color_themes.description') }}</p>
			<VBtn variant="outlined" size="large" to="/collection/color_themes">{{
				t('buttons.see_collection')
			}}</VBtn>
		</VSheet>
	</div>
</template>

<style lang="css" scoped>
.colors-wrapper {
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

	.color-text {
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
