import { useRef, useState } from "react";
export default function Player() {
  const [enteredPlayerName, setEnteredPlayerName] = useState();
  const playerName = useRef();
  const [submitted, setSubmitted] = useState(false);

  function handleClick(){
    setEnteredPlayerName(playerName.current.value);
    playerName.current.value = '';
    //setSubmitted(true);
  }
  return (
    <section id="player">
      <h2>Welcome, {enteredPlayerName ?? ' what is your name?'}</h2>
      <p>
        <input ref={playerName} type="text"/>
        <button onClick={handleClick}>Set Name</button>
      </p>
    </section>
  );
}
