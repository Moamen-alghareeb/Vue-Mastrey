<template>
  <router-link
    class="event-link"
    :to="{ name: 'event', params: { id: event.id } }"
  >
    <div class="event-card -shadow">
      <span class="eyebrow">@{{ event.time }} on {{ event.date | date }}</span>
      <h4 class="title">{{ event.title }} Event</h4>
      <BaseIcon name="users">
        <span slot="number">
          {{ event.attendees.length }}
        </span>
        <span slot="doing">Attending </span>
      </BaseIcon>
    </div>
  </router-link>
</template>

<script>
export default {
  props: {
    event: Object,
  },
  created() {
    // console.log("event id", event.id);
  },

  data() {
    return {
      // title: "Dynamic title",
      // event: {
      //   id: 1,
      //   date: " Thu Dec 16 2026",
      //   title: "FareWell for all",
      //   time: "3:00",
      //   attendees: [
      //     { id: "gh123", name: "ghareeb" },
      //     { id: "kh123", name: "Khorkhash" },
      //   ],
      // },
    };
  },
};
</script>

<style scoped>
.event-card {
  padding: 20px;
  margin-bottom: 24px;
  transition: all 0.2s linear;
  cursor: pointer;
}
.event-card:hover {
  transform: scale(1.01);
  box-shadow: 0 3px 12px 0 rgba(0, 0, 0, 0.2), 0 1px 15px 0 rgba(0, 0, 0, 0.19);
}
.event-card > .title {
  margin: 0;
}

.event-link {
  color: black;
  text-decoration: none;
  font-weight: 100;
}
</style>
