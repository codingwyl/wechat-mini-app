Component({
  properties: {
    label: String,
    value: String,
    active: Boolean,
  },
  methods: {
    handleTap() {
      this.triggerEvent('tapchip', { value: this.properties.value });
    },
  },
});