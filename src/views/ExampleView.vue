<template>
  <form @submit.prevent="submit">
    <input
      type="email"
      placeholder="what is your email ?"
      v-model="email"
      :class="{ '-text-error': $v.email.$error }"
      @blur="$v.email.$touch()"
    />
    <button type="submit">Submit</button>
    <div v-if="$v.email.$error">
      <p v-if="!$v.email.required" class="-text-error">email is required</p>
      <p v-if="!$v.email.email" class="-text-error">
        Please Enter a valid email
      </p>
    </div>
    <p v-if="$v.$anyError" class="-text-error">
      please fill out the required fields
    </p>
  </form>
</template>

<script>
import { email, required } from "vuelidate/lib/validators";

export default {
  data() {
    return {
      email: null,
    };
  },
  validations: {
    email: {
      required,
      email,
    },
  },
  methods: {
    submit() {
      this.$v.$touch();
      if (!this.$v.$invalid) {
        console.log("Form Submitted, email:", this.email);
      }
    },
  },
};
</script>

<style lang="scss" scoped></style>
