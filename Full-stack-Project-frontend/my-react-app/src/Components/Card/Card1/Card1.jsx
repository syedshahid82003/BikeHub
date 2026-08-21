import { useState } from "react";
import "./card1.css";

function Card1() {
  return (
    <div className="Main-Image">
      <img
        src="https://placehold.co/1200x500?text=RIDE+MORE.+PAY+LESS."
        alt="Bike rental banner"
        className="Main-Image__bg"
      />
      <div className="Main-Image__overlay">
        <div className="Main-Image__heading">
          <h1>RIDE MORE.</h1>
          <h1>PAY LESS.</h1>
        </div>
        <p className="Main-Image__text">
          Rent the best bikes for every journey or buy your dream bike at the
          best price
        </p>
        <div className="Main-Image__actions">
          <button className="btn btn--primary">RENT A BIKE</button>
          <button className="btn btn--outline">BUY A BIKE</button>
        </div>
      </div>
    </div>
  );
}

export default Card1;