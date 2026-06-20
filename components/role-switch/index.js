Component({
  properties: {
    tabs: {
      type: Array,
      value: [],
    },
    current: String,
  },
  methods: {
    handleTap(event) {
      const value = event.currentTarget.dataset.value;
      this.triggerEvent('change', { value });
    },
  },
});