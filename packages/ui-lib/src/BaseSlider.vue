<script setup lang="ts">
import {
  Slider,
  SliderControl,
  SliderTrack,
  SliderIndicator,
  SliderThumb,
} from '@ui-sdk/vue/slider';

defineProps<{
  modelValue: number;
  min: number;
  max: number;
  step: number;
  label: string;
  disabled?: boolean;
  name?: string;
}>();

const emit = defineEmits<{ 'update:modelValue': [value: number] }>();
</script>

<template>
  <Slider
    :value="modelValue"
    :min="min"
    :max="max"
    :step="step"
    :disabled="disabled"
    :name="name"
    class="base-slider"
    @value-change="emit('update:modelValue', $event)"
  >
    <SliderControl class="base-slider-control">
      <SliderTrack class="base-slider-track">
        <SliderIndicator class="base-slider-fill" />
        <SliderThumb :aria-label="label" class="base-slider-thumb" />
      </SliderTrack>
    </SliderControl>
  </Slider>
</template>

<style>
@layer components {
  .base-slider {
    min-width: var(--slider-min-width);
    flex: 1;
  }

  .base-slider-control {
    display: flex;
    align-items: center;
    height: var(--spacing-control-icon);
    cursor: pointer;
    touch-action: none;
  }

  .base-slider-track {
    position: relative;
    width: 100%;
    height: var(--slider-track-height);
    border-radius: var(--radius-panel);
    background: var(--color-line);
  }

  .base-slider-fill {
    position: absolute;
    height: 100%;
    border-radius: inherit;
    background: var(--color-ink);
  }

  .base-slider-thumb {
    position: absolute;
    top: 50%;
    width: var(--slider-thumb-size);
    height: var(--slider-thumb-size);
    border-radius: 50%;
    background: var(--color-ink);
  }

  .base-slider-thumb:has(:focus-visible) {
    outline: var(--focus-width) solid var(--color-ink);
    outline-offset: var(--focus-offset);
  }

  .base-slider[data-disabled] {
    opacity: var(--control-disabled-opacity);
  }

  .base-slider[data-disabled] .base-slider-control {
    cursor: not-allowed;
  }
}
</style>
