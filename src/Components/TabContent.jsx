import Style from "./tab.module.css";

export default function TabContent({
  tabContentData = [],
  tab,
  tabType = "",
  image = null,
  subheading = "",
  title = "",
}) {
  if (!tabContentData.length) return <p>No Tab Content</p>;

  const tabContentFilter =
    tab === "All"
      ? tabContentData
      : tabContentData.filter((data) => data[tabType] === tab);
  return (
    <>
      {tabContentFilter.map((content, index) => {
        return (
          <div key={index} className={Style.tabCard}>
            {image && content[image] && (
              <img src={content[image]} className={Style.tabCardImage} />
            )}
            <div className={Style.tabText}>
              {subheading && content[subheading] && (
                <p>{content[subheading]}</p>
              )}
              {title && content[title] && <h3>{content[title]}</h3>}
            </div>
          </div>
        );
      })}
    </>
  );
}
