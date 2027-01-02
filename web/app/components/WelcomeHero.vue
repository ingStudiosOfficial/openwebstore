<script setup lang="ts">
interface FeaturedExtension {
	url: string;
	logoUrl: string;
}

const featuredExtensions = ref<FeaturedExtension[]>([
	{
		url: '/extension/google-translate',
		logoUrl:
			'https://lh3.googleusercontent.com/3ZU5aHnsnQUl9ySPrGBqe5LXz_z9DK05DEfk10tpKHv5cvG19elbOr0BdW_k8GjLMFDexT2QHlDwAmW62iLVdek--Q=s160',
	},
	{
		url: '/extension/shazam',
		logoUrl:
			'https://lh3.googleusercontent.com/oD7z1TjsWZSccHvGHCiSuAihOMPqVa27LX_5PbcahrfcplB0mO_4GB0iq6w-l7TL5vGNqUzJ5aK8w19WF0tWFNa3Ag=s160',
	},
	{
		url: '/extension/photoshop',
		logoUrl:
			'https://lh3.googleusercontent.com/Ujg-xQr9KhfMlpf2AU3vvXig0Y46Y-eB74d__IwK_1mXVuSzoDzsD5q1OdK5wZN94SFQSsqu_xCwQ8noDac5dd6UWA=s160',
	},
	{
		url: '/extension/click-and-clean',
		logoUrl:
			'https://lh3.googleusercontent.com/k9V6N6KLKmlfUEWygXQoQhkdI-hpNwE_SkNvu81h02j3XrKzlm5WnZhCQDYWkiOcKFBtC3DVmTGjnq3nW8PgRbzMp68=s160',
	},
	{
		url: '/extension/canva',
		logoUrl:
			'https://lh3.googleusercontent.com/WlM-r4r9eZR7KujbtUBMPi3s90oX_AKuSzewpxuDtRxx6g1Db9j6Fo_aByBDRG1RbrlLJTVW6EuMR4lz2ACRF8uVCg=s160',
	},
	{
		url: '/extension/grammarly',
		logoUrl:
			'https://lh3.googleusercontent.com/Ywdz5mn9q2Mx76DU45LSH-Pv5OGpqk8QAOY3lT1AWScMTZYQtAhqhVjtY5I2JZK530QIycLZooe2a0k3quGqYUaZ=s160',
	},
]);

const { t } = useI18n();
</script>

<template>
	<div class="welcome-wrapper">
		<VSheet class="sheet">
			<h2 class="hero-text">{{ t('welcome_hero.title') }}</h2>
			<p class="desc">{{ t('welcome_hero.description') }}</p>
			<div class="hero-extensions">
				<VBtn
					v-for="extension in featuredExtensions"
					:key="extension.url"
					class="extension-btn"
					variant="text"
				>
					<NuxtImg class="extension-img" :src="extension.logoUrl" />
				</VBtn>
			</div>
			<VBtn variant="outlined" to="/collection/get_started">{{
				t('buttons.see_collection')
			}}</VBtn>
		</VSheet>
	</div>
</template>

<style lang="css" scoped>
.welcome-wrapper {
	width: 100%;
	box-sizing: border-box;
	max-width: 1344px;
}

.sheet {
	padding: 64px;
	display: flex;
	flex-direction: column;
	gap: 8px;
	align-items: center;
	justify-content: center;
	border-radius: 28px;
	background-image: url('/images/hero/marquee_blue_patterned.png');
	background-size: cover;
	background-position: center;
	background-repeat: no-repeat;
	box-sizing: border-box;

	.hero-text {
		font-size: 2rem;
		font-weight: 700;
		margin: 0;
		text-align: center;
	}

	.desc {
		margin: 0;
		font-size: 1rem;
		font-weight: 400;
		text-align: center;
	}

	.hero-extensions {
		display: flex;
		flex-direction: row;
		align-items: center;
		justify-content: center;
		gap: 16px;
		margin: 16px 0;
	}

	.extension-btn {
		width: fit-content;
		height: fit-content;
		padding: 12px;
		box-sizing: border-box;
	}

	.extension-img {
		width: 80px;
		height: 80px;
		border-radius: 16px;
	}
}
</style>
