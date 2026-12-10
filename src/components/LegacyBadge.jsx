import { Component } from "react";

// Kept as a class component on purpose: it covers the Classes item on the MOBPROG checklist.
class LegacyBadge extends Component {
  constructor(props) {
    super(props);
    this.state = {
      program: "BS Information Technology",
      standing: "2nd year student, Asia Pacific College (Makati City)",
    };
  }

  render() {
    const { program, standing } = this.state;
    const { course } = this.props;

    return (
      <div className="legacy-badge">
        <strong>{program}</strong>
        <p>{standing}</p>
        {course ? <p>Site built for {course}</p> : null}
      </div>
    );
  }
}

export default LegacyBadge;
