import Style from "./tab.module.css";

export default function TabButton({
  tabButtonData = [],
  tab,
  setTab,
  tabType = "",
}) {
  if (!tabButtonData.length) return <p>No Tab Data</p>;

  const tabButton = [
    "All",
    ...new Set(tabButtonData.map((tabItem) => tabItem[tabType])),
  ];

  function tabClicked(tabValue) {
    setTab(tabValue);
  }
  return (
    <>
      {tabButton.map((list) => {
        return (
          <button
            key={list}
            className={`${Style.tabButton} ${
              list === tab && Style.tabButtonActive
            }`}
            onClick={() => tabClicked(list)}
          >
            {list}
          </button>
        );
      })}
    </>
  );
}
