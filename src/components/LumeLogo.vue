<script setup>
defineProps({
  size: {
    type: String,
    default: 'md', // 'sm' | 'md' | 'lg'
  },
})

const iconSizes = {
  sm: 'h-7 w-7',
  md: 'h-9 w-9',
  lg: 'h-11 w-11',
}

const textSizes = {
  sm: 'text-base',
  md: 'text-xl',
  lg: 'text-2xl',
}
</script>

<template>
  <span class="inline-flex items-center gap-2.5">
    <svg
      :class="iconSizes[size]"
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <rect width="64" height="64" rx="16" fill="#059669" />
      <path
        d="M32 14C32 25 39 32 50 32C39 32 32 39 32 50C32 39 25 32 14 32C25 32 32 25 32 14Z"
        fill="#FFFFFF"
      />
    </svg>
    <span class="font-display font-bold tracking-tight text-slate-900" :class="textSizes[size]">
      lume
    </span>
  </span>
</template>
