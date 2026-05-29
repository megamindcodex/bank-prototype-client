<template>
  <div class="flex w-full">
    <section class="flex-1 w-1/2">
      <div class="min-h-screen w-full flex items-center justify-center bg-surface-50">
        <slot />
      </div>
    </section>
    <section
      class="flex-1 w-1/2 border-2 border-solid justify-center items-center h-screen hidden md:block"
    >
      <div class="bg-primary w-full mt-8 flex h-full items-center justify-center">
        <p class="text-white text-lg font-bold">
          This is a placeholder for the right side content (e.g. an image or illustration)
        </p>
      </div>
    </section>
  </div>
</template>
