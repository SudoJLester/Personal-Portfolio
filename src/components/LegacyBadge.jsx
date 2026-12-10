import React, { Component } from "react";

class LegacyBadge extends Component {
  constructor(props) {
    super(props);
    this.state = {
      program: "BS Information Technology",
      campus: "Magallanes, Makati City"
    };
  }

  render() {
    return (
      <div className="apc-banner" title="Official Student Status">
        <p>{this.state.program} • Asia Pacific College ({this.state.campus})</p>
      </div>
    );
  }
}

export default LegacyBadge;