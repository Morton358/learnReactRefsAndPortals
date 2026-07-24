
import { useState, useRef } from "react";

export default function Player() {
  const [name, setName] = useState(null);
  const nameInputRef = useRef();
  const handleSetName = () => {
    setName(nameInputRef.current.value);
    nameInputRef.current.value = "";
  };
  return (
    <section id="player">
      <h2>Welcome {name && name !== "" ? name : "unknown entity"}</h2>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleSetName();
        }}
      >
        <input
          type="text"
          ref={nameInputRef}
        />
        <button type="submit">Set Name</button>
      </form>
    </section>
  );
}
