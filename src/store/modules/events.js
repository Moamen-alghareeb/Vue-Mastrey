import EventService from "@/services/EventService";

export default {
  state: {
    events: [],
    event: {},
    eventsCount: 0,
    perPage: 3,
  },
  mutations: {
    ADD_EVENT(state, event) {
      state.events.push(event);
    },
    SET_EVENTS(state, events) {
      state.events = events;
    },
    SET_EVENTS_COUNT(state, eventCount) {
      state.eventsCount = eventCount;
    },
    SET_EVENT(state, event) {
      state.event = event;
    },
  },
  actions: {
    createEvent({ commit, rootState, dispatch }, event) {
      console.log("User creating Event is", rootState.user.user.name);

      return EventService.postEvent(event)
        .then((response) => {
          console.log(response.data);
          commit("ADD_EVENT", response.data);
          const notification = {
            type: "success",
            message: "Your Event Creaetd successfully",
          };
          dispatch("notifications/add", notification, { root: true });
          return response.data; // 👈 return the created event to the caller
        })
        .catch((error) => {
          const notification = {
            type: "error",
            message: "There was a problem creating event" + error.message,
          };
          dispatch("notifications/add", notification, { root: true });
          throw error;
        });
    },
    fetchEventsCount({ commit }) {
      EventService.getEvents()
        .then((res) => {
          console.log("Successfull response", res);
          commit("SET_EVENTS_COUNT", res.data.length);
          // this.events = res.data;
        })
        .catch((err) => {
          console.log("Taht was an error", err);
        });
    },
    fetchEvents({ commit, dispatch, state }, page) {
      return EventService.getEvents(state.perPage, page)
        .then((res) => {
          console.log("Successfull response", res);
          console.log("Successfull response", res.headers["x-total-count"]);
          commit("SET_EVENTS_COUNT", parseInt(res.headers["x-total-count"]));
          commit("SET_EVENTS", res.data);
          return {
            events: res.data,
            eventCount: parseInt(res.headers["x-total-count"]),
          };
          // this.events = res.data;
        })
        .catch((error) => {
          console.log("That was an error", error);
          const notification = {
            type: "error",
            message: "There was a problem fetching events" + error.message,
          };
          dispatch("notifications/add", notification, { root: true });
        });
    },
    fetchEvent({ commit, getters, dispatch }, id) {
      let event = getters.getEventById(id);
      if (event) {
        console.log("getting event from getters");
        console.log(event);

        commit("SET_EVENT", event);
        return event;
        // console.log(state.event);
      } else {
        console.log("Fetching event ID:", id);
        return EventService.getEvent(id)
          .then((res) => {
            console.log("Successfull response", res);
            commit("SET_EVENT", res.data);
            return res.data;

            // this.events = res.data;
          })
          .catch((error) => {
            const notification = {
              type: "error",
              message: "There was a problem fetching event" + error.message,
            };
            dispatch("notifications/add", notification, { root: true });
            console.log("That was an error", error);
            throw error;
          });
      }
    },
  },
  getters: {
    getEventById: (state) => (id) => {
      return state.events.find((event) => event.id === id);
    },
  },
  namespaced: true,
};
