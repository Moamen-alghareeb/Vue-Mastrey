<template>
  <div v-if="event">
    <div class="event-header">
      <span class="eyebrow">@{{ event.time }} on {{ event.date | date }} </span>
      <h1 class="title">{{ event.title }}</h1>
      <h5>Organized by {{ event.organizer ? event.organizer.name : "" }}</h5>
      <h5>Category: {{ event.category }}</h5>
    </div>
    <BaseIcon name="map"><h2>Location</h2></BaseIcon>
    <address>{{ event.location }}</address>
    <h2>Event details</h2>
    <p>{{ event.description }}</p>
    <h2>
      Attendees
      <span class="badge -fill-gradient">{{
        event.attendees ? event.attendees.length : 0
      }}</span>
    </h2>
    <ul class="list-group">
      <li
        v-for="(attendee, index) in event.attendees"
        :key="index"
        class="list-item"
      >
        <b>{{ attendee.name }}</b>
      </li>
    </ul>
  </div>
  <div v-else>loading ...</div>
</template>

<script>
// import EventService from "@/services/EventService";
// import store from "@/store";
// import nProgress from "nprogress";
// import { mapState } from "vuex";

export default {
  props: {
    event: { type: Object, required: true },
  },
  // created() {
  //   // this.$store.dispatch("events/fetchEvent", this.id);
  //   console.log("Fetching events", this.id);

  //   this.fetchEvent(this.id);
  //   console.log(this.event);
  // },
  // beforeRouteEnter(to, from, next) {
  //   nProgress.start();
  //   store
  //     .dispatch("events/fetchEvent", to.params.id)
  //     .then(() => {
  //       nProgress.done();
  //       next();
  //     })
  //     .catch((err) => {
  //       console.log(err);
  //     });
  // },

  // computed: {
  //   ...mapState("events", ["event"]),
  // },
  methods: {},
  // formateDate(dt) {
  //   console.log("show event", this.event);
  //   const dates = dt.split("T");
  //   console.log(dates);
  //   return dates[0] + " " + dates[1].split("Z")[0].slice(0, -7);
  // },
  // mapActions("events", ["fetchEvent"]),
};
</script>

<style scoped>
.location {
  margin-bottom: 0;
}
.location > .icon {
  margin-left: 10px;
}
.event-header > .title {
  margin: 0;
}
.list-group {
  margin: 0;
  padding: 0;
  list-style: none;
}
.list-group > .list-item {
  padding: 1em 0;
  border-bottom: solid 1px #e5e5e5;
}
</style>
