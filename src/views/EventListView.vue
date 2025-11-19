<template>
  <div>
    <h2>
      events for
      <span style="color: yellowgreen; padding-left: 10px">
        {{ user.name }}</span
      >
    </h2>
    <EventCard v-for="event in events" :key="event.id" :event="event" />
    <div>
      <template v-if="page != 1">
        <router-link
          :to="{ name: 'events', query: { page: page - 1 } }"
          rel="prev"
          >Previous
        </router-link>
      </template>
      <span v-if="hasNextPage" style="margin: 0 5px"> | </span>
      <router-link
        v-if="hasNextPage"
        :to="{ name: 'events', query: { page: page + 1 } }"
        rel="next"
      >
        Next
      </router-link>
    </div>
  </div>
</template>

<script>
import EventCard from "@/components/EventCard.vue";
import store from "@/store";
import nProgress from "nprogress";
// import { RouterLink } from "vue-router";
import { mapState } from "vuex";

// import EventService from "@/services/EventService";

export default {
  components: {
    EventCard,
  },
  props: {
    events: { type: Array, default: () => [] },
    eventCount: { type: Number, default: 0 },
    currentPage: { type: Number, required: true },
  },
  // created() {
  //   this.perPage = 3; // Setting perPage here and not in data means it won't be reactive.
  //   // We don't need it to be reactive, and this way our component has access to it.
  //   if (this.eventsCount == 0) {
  //     this.$store.dispatch("events/fetchEventsCount");
  //   }
  //   this.$store.dispatch("events/fetchEvents", {
  //     perPage: this.perPage,
  //     page: this.page,
  //   });
  // },

  beforeRouteUpdate(to, from, next) {
    nProgress.start();
    const newPage = parseInt(to.query.page || 1);
    store
      .dispatch("events/fetchEvents", newPage)
      .then(({ events, eventCount }) => {
        to.meta.events = events;
        to.meta.eventCount = eventCount;
        nProgress.done();
        next();
      });
  },
  computed: {
    page() {
      return this.currentPage;
    },
    hasNextPage() {
      return this.eventCount > this.page * this.perPage;
    },
    ...mapState({
      // events: (state) => state.events.events,
      user: (state) => state.user.user,
      perPage: (state) => state.events.perPage,
      // perpage:
      // eventsCount: (state) => state.events.eventsCount,
    }),
  },
};
</script>

<style lang="scss" scoped></style>
