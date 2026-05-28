import { useState } from "react";
import Button from "./Button";
import InputField from "./InputField";

// 1. Receive the new onAddFriend prop from App.js
export default function FormAddFriend({ onAddFriend }) {
  // 2. Set up state for both inputs
  const [name, setName] = useState("");
  const [image, setImage] = useState("https://i.pravatar.cc/48");

  function handleSubmit(e) {
    e.preventDefault();

    // Guard clause: don't submit if inputs are empty
    if (!name || !image) return;

    // 3. Generate the unique ID
    const id = crypto.randomUUID();

    const newFriend = {
      id: id,
      name: name,
      image: `${image}?u=${id}`,
      balance: 0,
    };

    // 6. Send the friend up to App.js
    onAddFriend(newFriend);

    // 7. Reset the form inputs back to default
    setName("");
    setImage("https://i.pravatar.cc/48");
  }

  return (
    <form onSubmit={handleSubmit} className="form-add-friend">
      <InputField
        type="text"
        label="👫 Friend name"
        id="name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <InputField
        type="text"
        label="🌄 Image URL"
        id="image"
        value={image}
        onChange={(e) => setImage(e.target.value)}
      />
      <Button>Add</Button>
    </form>
  );
}
