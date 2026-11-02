<template>
  <div class="border-t border-gray-300 mt-4 text-bold font-bold pt-2">Recent Updates</div>
  <ul class="text-sm">
    <li>
      <changelog-date :year="2026" :month="11" :day="2"></changelog-date>
      - Added <strong>2-Knight Checkmate</strong> trophy
      <br />
      &nbsp; <a href="https://www.youtube.com/shorts/URBZzPgnH7k" class="dotted-underline text-sky-900" target="_blank">See video here!</a>
    </li>
  </ul>
</template>

<script lang="ts">
import ChangelogDate from './ChangelogDate.vue'

export default {
  components: {
    ChangelogDate,
  },
  emits: ['form-fill'],
  methods: {
    formFill(type: string, value: string): void {
      this.$emit('form-fill', type, value)
    },
  },
}
</script>
