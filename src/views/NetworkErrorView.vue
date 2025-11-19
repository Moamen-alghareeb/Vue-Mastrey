<template>
  <div>
    <h2>Oops !!</h2>
    <h4>Network Issue, please click the button and reload again</h4>
    <router-link :to="{ name: 'events' }">
      <button>Back to Home Page</button></router-link
    >
  </div>
</template>

<script>
export default {
  // props: {
  //   resource: {
  //     type: String,
  //     required: true,
  //   },
  // },
};
</script>

<style lang="scss" scoped></style>
