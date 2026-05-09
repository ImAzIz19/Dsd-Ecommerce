import React from "react";
import "./Card.css";
import "react-circular-progressbar/dist/styles.css";

const Card = ({ title, color, barValue, value, png: Png }) => {
  return (
    <div
      className="CompactCard"
      style={{
        background: color.backGround,
        boxShadow: color.boxShadow,
      }}
    >
      <div className="radialBar">
        <span>{title}</span>
      </div>
      <div className="detail">
        <Png />
        <span>${value}</span>
        <span>Last 24 hours</span>
      </div>
    </div>
  );
};

export default Card;
