const { parseMathText } = require("../../utils/latex.js");

Component({
  options: {
    virtualHost: true,
    styleIsolation: "apply-shared"
  },

  properties: {
    text: {
      type: String,
      value: "",
      observer(val) {
        this.setData({ segments: parseMathText(val) });
      }
    }
  },

  data: {
    segments: []
  },

  lifetimes: {
    attached() {
      if (this.properties.text && !this.data.segments.length) {
        this.setData({ segments: parseMathText(this.properties.text) });
      }
    }
  }
});
