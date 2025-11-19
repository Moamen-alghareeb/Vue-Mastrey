import Vue from "vue";
import VueRouter from "vue-router";
import CreateView from "@/views/CreateView.vue";
import EventListView from "@/views/EventListView.vue";
import EventShowView from "@/views/EventShowView.vue";
import nProgress from "nprogress";
import store from "@/store";
import NotFoundView from "@/views/NotFoundView.vue";
import NetworkErrorView from "@/views/NetworkErrorView.vue";
import ExampleView from "@/views/ExampleView.vue";

Vue.use(VueRouter);

const routes = [
  // events route
  {
    path: "/events",
    name: "events",
    component: EventListView,
    props: (route) => ({
      events: route.meta.events,
      eventCount: route.meta.eventCount,
      currentPage: parseInt(route.query.page || 1),
    }),
    beforeEnter(to, from, next) {
      nProgress.start();
      const currentpage = parseInt(to.query.page || 1);
      store
        .dispatch("events/fetchEvents", currentpage)
        .then(({ events, eventCount }) => {
          to.meta.events = events;
          to.meta.eventCount = eventCount;
          nProgress.done();
          next();
        })
        .catch((err) => {
          console.error("Failed to fetch events:", err);
          nProgress.done();
          next({ name: "network-issue" });
        });
    },
  },
  // single event route
  {
    path: "/event/:id",
    name: "event",
    component: EventShowView,
    props: true,
    beforeEnter(to, from, next) {
      store
        .dispatch("events/fetchEvent", to.params.id)
        .then((event) => {
          to.params.event = event;
          next();
        })
        .catch((error) => {
          nProgress.done();
          if (error.response && error.status == 404) {
            next({ name: "404", params: { resource: "event" } });
          } else {
            next({ name: "network-issue" });
          }
        });
    },
  },
  {
    path: "/create",
    name: "create",
    component: CreateView,
    // route level code-splitting
    // this generates a separate chunk (about.[hash].js) for this route
    // which is lazy-loaded when the route is visited.
    // component: () =>
    //   import(/* webpackChunkName: "about" */ "../views/AboutView.vue"),
  },
  { path: "/", redirect: { name: "events" } },
  {
    path: "/example",
    name: "example",
    component: ExampleView,
  },
  { path: "/404", name: "404", component: NotFoundView, props: true },
  {
    path: "/network-issue",
    name: "network-issue",
    component: NetworkErrorView,
  },
  { path: "*", redirect: { name: "404", params: { resource: "page" } } },
];

const router = new VueRouter({
  mode: "history",
  base: process.env.BASE_URL,
  routes,
});

router.beforeEach((to, from, next) => {
  nProgress.start();
  next();
});

router.afterEach(() => {
  nProgress.done();
});

export default router;
