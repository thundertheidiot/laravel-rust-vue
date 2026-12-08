<script setup lang="ts">
import { onMounted } from 'vue';

const props = defineProps<{
  laravelVersion: string;
}>();

onMounted(() => {
  console.log(props.laravelVersion);
});
</script>

<template>
  <p>{{ props.laravelVersion }}</p>
</template>
