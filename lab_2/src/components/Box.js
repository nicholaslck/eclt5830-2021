import React from "react";

const Box = ({ status = "", className, onClick }) => {
  let _status = status;
  if (_status !== "X" && _status !== "O") {
    _status = "";
  }

  return (
    <button className={`col ${className} `} onClick={onClick}>
      {_status}
    </button>
  );
};

export default Box;
