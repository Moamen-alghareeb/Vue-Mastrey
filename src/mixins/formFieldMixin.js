export const formFieldMixin = {
  inheritAttrs: false, //make the passed attributes to the component can be binded to any tag by using v-bind="$attrs" like in line 5
  props: {
    label: String,
    value: String || Number,
  },
  methods: {
    updateValue(event) {
      this.$emit("input", event.target.value);
    },
  },
};
