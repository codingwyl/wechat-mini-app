Component({
  options: {
    virtualHost: true,
    styleIsolation: "apply-shared"
  },

  properties: {
    nodes: {
      type: Array,
      value: []
    }
  }
});
