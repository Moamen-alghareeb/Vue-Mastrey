<template>
  <div class="notification-bar" :class="'text-' + notification.type">
    <p>{{ notification.message }}</p>
    <button @click="remove(notification)">x</button>
  </div>
</template>

<script>
import { mapActions } from "vuex";

export default {
  props: {
    notification: { type: Object, required: true },
  },
  mounted() {
    this.timeout = setTimeout(() => {
      this.remove(this.notification);
    }, 3000);
  },
  beforeDestroy() {
    clearInterval(this.timeout);
  },
  methods: mapActions("notifications", ["remove"]),
};
</script>

<style scoped>
.notification-bar {
  margin: 1em 0 1em;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1em;
}
.text-success {
  color: green;
}
.text-error {
  color: red;
}
</style>
