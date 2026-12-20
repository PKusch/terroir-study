import { Component } from "react";
import { isDownloadError } from "./downloads.js";

// If a screen breaks, say so and keep the rest of the app working. Without
// this, one error anywhere would leave the whole page blank. App.jsx gives it
// a new key for each tab, so moving to another tab starts clean.
export class SafetyNet extends Component {
  state = { broken: false, download: false };

  static getDerivedStateFromError(error) {
    return { broken: true, download: isDownloadError(error) };
  }

  render() {
    if (!this.state.broken) return this.props.children;
    return (
      <div role="alert" style={{ background: "#1E1E1E", border: "1px solid #7a4a4a", borderRadius: "10px", padding: "16px", fontSize: "14px", color: "#D5D0C4", lineHeight: 1.6 }}>
        <p style={{ margin: "0 0 10px" }}>
          {this.state.download
            ? "This part of the app could not be downloaded. The connection may have dropped, or a newer version may have just come out. Your saved progress has not been touched."
            : "Something went wrong on this screen. Your saved progress has not been touched. Try it again, or open another tab."}
        </p>
        <button onClick={() => (this.state.download ? window.location.reload() : this.setState({ broken: false }))} style={{ background: "#C4A962", color: "#1a1a1a", border: "none", borderRadius: "8px", padding: "10px 18px", fontSize: "13px", fontWeight: 600, cursor: "pointer" }}>
          {this.state.download ? "Reload the app" : "Try again"}
        </button>
      </div>
    );
  }
}
