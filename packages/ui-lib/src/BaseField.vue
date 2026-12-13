<script setup lang="ts">
import { Field, FieldLabel, FieldDescription, FieldError } from '@ui-sdk/vue/field';

defineProps<{ label: string; help?: string; error?: string }>();
</script>

<template>
  <Field :invalid="Boolean(error)" class="base-field">
    <FieldLabel class="base-field-label">{{ label }}</FieldLabel>
    <slot />
    <FieldError v-if="error" match class="base-field-error" role="alert">{{ error }}</FieldError>
    <FieldDescription v-else-if="help" class="base-field-help">{{ help }}</FieldDescription>
  </Field>
</template>

<style>
@layer components {
  .base-field-label {
    display: block;
    margin-bottom: var(--spacing-control-y);
    font-size: var(--text-control);
    font-weight: var(--font-weight-control);
  }

  .base-field-help,
  .base-field-error {
    margin-top: var(--spacing-control-y);
    font-size: var(--text-control);
  }

  .base-field-help {
    color: var(--color-muted);
  }

  .base-field-error {
    color: var(--color-warning);
  }
}
</style>
