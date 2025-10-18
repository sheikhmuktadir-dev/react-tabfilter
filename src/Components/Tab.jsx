import { useState } from "react";
import Style from "./tab.module.css";
import TabButton from "./TabButton";
import tabData from "./TabData.json";
import TabContent from "./TabContent";

export default function Tab() {
  const [tab, setTab] = useState("All");

  if (!tabData?.items?.length) return null;

  return (
    <div className={Style.tabSection}>
      <div className={Style.tabButtonArea}>
        <TabButton
          tabButtonData={tabData.items}
          tab={tab}
          setTab={setTab}
          tabType="carType"
        />
      </div>

      <div className={Style.tabContentArea}>
        <TabContent
          tabContentData={tabData.items}
          tab={tab}
          tabType="carType"
          image="image"
          subheading="brand"
          title="title"
        />
      </div>
    </div>
  );
}
