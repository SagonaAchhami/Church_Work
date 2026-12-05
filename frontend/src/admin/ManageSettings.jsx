
import { useState } from "react";
import ContentManager from "./ContentManager";

const contentTypes = [
  {
    value: "announcement",
    label: "Announcements and News",
    description: "Publish news, announcements and college updates."
  },
  {
    value: "gallery",
    label: "Gallery",
    description: "Manage gallery entries and image information."
  },
  {
    value: "admission",
    label: "Admissions",
    description: "Manage admission notices and application information."
  },
  {
    value: "homepage",
    label: "Homepage Sections",
    description: "Manage homepage banners and section content."
  },
  {
    value: "setting",
    label: "Website Settings",
    description: "Manage contact details, social links and website settings."
  }
];

export default function ManageSettings() {
  const [selected, setSelected] = useState("announcement");
  const current = contentTypes.find((item) => item.value === selected);

  return (
    <div>
      <div className="admin-page-heading">
        <div>
          <p className="admin-eyebrow">WEBSITE CONTROL</p>
          <h1>Website Content</h1>
          <p>Manage announcements, gallery, admissions and other sections.</p>
        </div>
      </div>

      <div className="admin-content-tabs">
        {contentTypes.map((item) => (
          <button
            key={item.value}
            className={selected === item.value ? "active" : ""}
            onClick={() => setSelected(item.value)}
          >
            {item.label}
          </button>
        ))}
      </div>

      <ContentManager
        key={selected}
        type={selected}
        heading={current.label}
        description={current.description}
      />
    </div>
  );
}
