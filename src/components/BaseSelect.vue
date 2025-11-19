<template>
  <div>
    <label>{{ label }}</label>
    <select
      @change="updateValue"
      :value="value"
      v-bind="$attrs"
      @blur="emitBlur"
    >
      <option v-for="option in options" :key="option" :value="option">
        {{ option }}
      </option>
    </select>
  </div>
</template>

<script>
import { formFieldMixin } from "@/mixins/formFieldMixin";

export default {
  mixins: [formFieldMixin],

  props: {
    options: {
      type: Array,
      required: true,
    },
    value: [String, Number],
  },
  methods: {
    emitBlur() {
      this.$emit("blur");
    },
  },
};
</script>

<style lang="scss" scoped></style>
