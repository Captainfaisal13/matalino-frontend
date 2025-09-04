import React from "react";

const XIcon = ({ width = "24px", height = "24px" }) => {
  return (
    <svg
      focusable="false"
      width={width}
      height={height}
      className="icon icon--close   "
      viewBox="0 0 14 14"
    >
      <path
        d="M13 13L1 1M13 1L1 13"
        stroke="currentColor"
        strokeWidth="1.5"
        fill="none"
      ></path>
    </svg>
  );
};

export default XIcon;
