import Vue from "vue";
import Vuex from "vuex";
import user from "./modules/users";
import events from "./modules/events";
import notifications from "./modules/notifications";

Vue.use(Vuex);

export default new Vuex.Store({
  state: {
    categories: [
      "sustainability",
      "nature",
      "animal welfare",
      "housing",
      "education",
      "food",
      "community",
    ],

    todos: [
      { id: 1, text: "...", done: true },
      { id: 2, text: "...", done: false },
      { id: 3, text: "...", done: true },
      { id: 4, text: "...", done: false },
    ],
  },
  getters: {
    catLength: (state) => {
      return state.categories.length;
    },
    doneTodos: (state) => {
      return state.todos.filter((task) => task.done);
    },
    activeTodoCount: (state) => {
      return state.todos.filter((task) => !task.done).length;
    },
    // getEventById: (state) => (id) => {
    //   return state.events.find((event) => event.id === id);
    // },
  },
  mutations: {},
  actions: {},
  modules: {
    user,
    events,
    notifications,
  },
});
