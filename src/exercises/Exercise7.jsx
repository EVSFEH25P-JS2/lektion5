import { useState } from "react";
import "./Exercise7.css";

class Tab {
  constructor(label, content) {
    this.label = label;
    this.content = content;
  }
}

function Exercise7Tabs({ tabs }) {
  const [activeTab, setActiveTab] = useState(0);

  const tab = tabs[activeTab];

  return (
    <div className="exercise7-tabs">
      <div className="exercise7-tab-header">
        <ul>
          {tabs.map((all, index) => (
            <li key={index}>
              <button
                className={
                  "exercise7-tab-btn" + (activeTab === index ? " active" : "")
                }
                onClick={() => setActiveTab(index)}
              >
                {all.label}
              </button>
            </li>
          ))}
        </ul>
      </div>

      <div className="exercise7-tab-body">{tab.content}</div>
    </div>
  );
}

export default Exercise7Tabs;
export { Tab };
