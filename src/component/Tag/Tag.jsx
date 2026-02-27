import React from "react";
import "./tag.css";
import { tagStyle, tagkeyMap } from "../../constant/common";
const Tag = (props) => {
  const { tagName, selectedTag, selected } = props;

  const key = tagkeyMap[tagName];

  return (
    <>
      <button
        type="button"
        style={selected ? tagStyle[key] : {}}
        className="tag"
        onClick={() => selectedTag(tagName)}
      >
        {tagName}
      </button>
    </>
  );
};

export default Tag;
