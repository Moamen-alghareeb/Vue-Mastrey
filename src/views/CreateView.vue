<template>
  <div>
    <h1>Create an Event</h1>
    <form @submit.prevent="createEvent">
      <BaseSelect
        label="Select a category"
        :options="categories"
        v-model="event.category"
        @blur="$v.event.category.$touch()"
      />
      <template v-if="$v.event.category.$error">
        <p v-if="!$v.event.category.required" class="-text-error">
          Category is required.
        </p>
      </template>
      <h3>Name & describe your event</h3>
      <BaseInput
        v-model="event.title"
        label="Title"
        type="text"
        placeholder="Add an event Title"
        class="field"
        @blur="$v.event.title.$touch()"
      />
      <template v-if="$v.event.title.$error">
        <p v-if="!$v.event.title.required" class="-text-error">
          Title is required.
        </p>
      </template>
      <BaseInput
        v-model="event.description"
        label="Description"
        type="text"
        class="field"
        placeholder="Add a description"
        @blur="$v.event.description.$touch()"
      />
      <template v-if="$v.event.description.$error">
        <p v-if="!$v.event.description.required" class="-text-error">
          Description is required.
        </p>
      </template>
      <h3>Where is your event?</h3>
      <BaseInput
        v-model="event.location"
        label="Location"
        type="text"
        class="field"
        placeholder="Add a location"
        @blur="$v.event.location.$touch()"
      />
      <template v-if="$v.event.location.$error">
        <p v-if="!$v.event.location.required" class="-text-error">
          Location is required.
        </p>
      </template>
      <h3>When is your event?</h3>
      <div class="field">
        <label>Date</label>
        <datepicker
          v-model="event.date"
          placeholder="Select a date"
          @cleared="$v.event.date.$touch()"
          :clear-button="true"
        />
      </div>
      <template v-if="$v.event.date.$error">
        <p v-if="!$v.event.date.required" class="-text-error">
          Date is required.
        </p>
      </template>
      <base-select
        class="field"
        label="Select a time"
        :options="times"
        v-model="event.time"
        @blur="$v.event.time.$touch()"
      />
      <template v-if="$v.event.time.$error">
        <p v-if="!$v.event.time.required" class="-text-error">
          Time is required.
        </p>
      </template>
      <p v-if="$v.$anyError" class="-text-error">
        Please fill out the required field(s).
      </p>
      <base-button buttonClass="-fill-gradient" :disabled="$v.$anyError"
        >Submit</base-button
      >
    </form>
  </div>
</template>

<script>
import BaseButton from "@/components/BaseButton.vue";
import BaseInput from "@/components/BaseInput.vue";
import BaseSelect from "@/components/BaseSelect.vue";
import nProgress from "nprogress";
import Datepicker from "vuejs-datepicker";
import { required } from "vuelidate/lib/validators";

export default {
  components: {
    Datepicker,
    BaseInput,
    BaseSelect,
    BaseButton,
  },
  data() {
    const times = [];
    for (let i = 1; i <= 24; i++) {
      times.push(i + ":00");
    }
    return {
      event: this.createFreshEvent(),
      times: times,
      categories: this.$store.state.categories,
    };
  },
  validations: {
    event: {
      category: { required },
      title: { required },
      description: { required },
      location: { required },
      date: { required },
      time: { required },
    },
  },
  methods: {
    createFreshEvent() {
      const user = this.$store.state.user.user;
      const id = Math.floor(Math.random() * 10000);
      return {
        id: id,
        category: "",
        organizer: user,
        title: "",
        description: "",
        location: "",
        date: "",
        time: "",
        attendees: [],
      };
    },
    createEvent() {
      this.$v.$touch();
      if (!this.$v.$invalid) {
        nProgress.start();
        this.$store
          .dispatch("events/createEvent", this.event)
          .then((createdEvent) => {
            console.log("createdEvent", createdEvent);

            this.$router.push({
              name: "event",
              params: { id: createdEvent.id },
            });
            this.event = this.createFreshEvent();
          })
          .catch((err) => {
            console.error("Error creating event:", err);
            nProgress.done();
          });
      }
    },
  },
};
</script>

<style scoped>
.field {
  margin-bottom: 24px;
}
</style>
