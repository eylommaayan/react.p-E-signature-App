import React from "react";

export default function Title({ classes = "", children }) {
  return <h1 className={classes}>{children}</h1>;
}