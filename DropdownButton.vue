<template>
  <div class="mb-3">
    <label>{{ item.display.text }}</label>

    <div>
      <!-- Dropdown button -->
      <button v-bind="item.directives" @click="toggleDropdown">
        {{ selectedText }}
      </button>

      <!-- Dropdown menu -->
      <ul v-if="isOpen" class="dropdown-menu">
        <li v-for="(option, idx) in item.options" :key="idx">
          <a href="#" @click.prevent="selectOption(option)">
            {{ option.text }}
          </a>
        </li>
      </ul>
    </div>
  </div>
</template>

<script>
export default {
  name: "DropdownButton",
  props: {
    item: { type: Object, required: true },
    modelValue: { type: String, default: "" },
  },
  data() {
    return {
      isOpen: false,
      selectedText: this.item.display.text,
    };
  },
  watch: {
    modelValue: {
      immediate: true,
      handler(newVal) {
        const found = this.item.options.find(o => o.value === newVal);
        this.selectedText = found ? found.text : this.item.display.text;
      },
    },
  },
  methods: {
    toggleDropdown() {
      this.isOpen = !this.isOpen;
    },
    selectOption(option) {
      this.$emit("update:modelValue", option.value);
      this.selectedText = option.text;
      this.isOpen = false;
    },
  },
};

</script>

<style>
.dropdown-menu {
  border: 1px solid #ccc;
  padding: 5px 0;
  list-style: none;
  margin: 0;
  width: max-content;
  background: white;
}
.dropdown-menu li {
  padding: 5px 10px;
  cursor: pointer;
}
.dropdown-menu li:hover {
  background-color: #f0f0f0;
}
</style>
