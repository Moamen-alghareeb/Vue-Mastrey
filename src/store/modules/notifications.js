let notifID = 1;
export default {
  state: {
    notifications: [],
  },
  mutations: {
    PUSH(state, notification) {
      state.notifications.push({ ...notification, id: notifID++ });
    },
    REMOVE(state, notification) {
      state.notifications = state.notifications.filter(
        (elem) => elem.id !== notification.id
      );
    },
  },
  actions: {
    add({ commit }, notification) {
      commit("PUSH", notification);
    },
    remove({ commit }, notification) {
      commit("REMOVE", notification);
    },
  },

  getters: {},
  namespaced: true,
};
