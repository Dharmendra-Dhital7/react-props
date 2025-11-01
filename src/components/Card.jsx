import React from "react";

const Card = (props) => {
  console.log(props);
  return (
    <div className="parent">
      <div className="card">
        <img src={props.img} />
        <h1>{props.user}</h1>
        <p>{props.bio}</p>
        <button>view profile</button>
      </div>
    </div>
  );
};

export default Card;
