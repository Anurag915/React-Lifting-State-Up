import React from "react";

const Card = (props) => {
  return (
    <div>
      <input type="text" onChange={(e) => props.setName(e.target.value)} />
      <p>The title of the card is {props.title} Name state variable ki value inside card:{props.name}</p>
    </div>
  );
};

export default Card;
