<template>
  <div>
    <VApp>
      <VAppBar>
        <template #prepend>
          <div class="logo-text">
            <NuxtImg class="logo" src="/logo.svg" />
            <span>open web store</span>
          </div>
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
          style="max-width: 400px;"
        />
        <template #append>
          <VBtn icon="mdi-github" href="https://github.com/ingStudiosOfficial/openwebstore" target="_blank" />
        </template>
      </VAppBar>
      <VMain>
        <div style="padding-left: 8px;">
        <VTabs>
          <VTab>Discover</VTab>
          <VTab>Extensions</VTab>
          <VTab>Themes</VTab>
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
  gap: 8px;
  font-size: 1.4rem;
  width: fit-content;
}
</style>