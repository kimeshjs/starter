<script lang="ts">
export const Route = createFileRoute('/')({
  head: {
    title: 'Home',
    meta: [
      { name: 'description', content: 'Welcome to Kimesh - File-based routing for Vue' },
    ],
  },
})
</script>

<template>
  <div>
    <h1>Welcome to Kimesh</h1>
  </div>
</template>
