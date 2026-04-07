import { useState } from "react";

function Exercise2() {
  const [input, setInput] = useState("");
  const [hovered, setHovered] = useState(false);

  const handleClick = () => {
    console.log("Button clicked!");
  };

  const handleChange = (event) => {
    console.log(event.nativeEvent.data);
    setInput(event.target.value);
  };

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={hovered ? { background: "red" } : {}}
    >
      <button onClick={handleClick}>Log text</button>

      <input value={input} onChange={handleChange} />
      <p>{input}</p>
      <button onClick={() => setInput("")}>Clear input</button>
    </div>
  );
}

export default Exercise2;
