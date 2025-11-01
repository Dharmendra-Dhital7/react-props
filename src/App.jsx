import React from "react";
import Card from "./components/Card.jsx";

const App = () => {
  return (
    <div className="parent">
      <Card
        user="Sijan Dhital"
        bio="Hello i am Sijan Dhital"
        age={18}
        img="https://i.pinimg.com/736x/a2/aa/83/a2aa83f541227e9ce7e16091f42468ce.jpg"
      />
      <Card
        user="vijan Dhital"
        bio="Hello i am Vijan Dhital"
        age={15}
        img="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSgQq0u0HyQUTByoZM9y1dYOo3PMbxVXehKOg&s"
      />
    </div>
  );
};

export default App;
