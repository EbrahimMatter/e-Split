import Bill from "./components/bill";
import Button from "./components/Button";
import FromAddFriend from "./components/FormAddFriend";
import FriendsList from "./components/FriendsList";
import { useState } from "react";

// 1. Move your initial array here so App can control the balances
const initialFriends = [
  {
    id: 118836,
    name: "Clark",
    image: "https://i.pravatar.cc/48?u=118836",
    balance: -7,
  },
  {
    id: 933372,
    name: "Sarah",
    image: "https://i.pravatar.cc/48?u=933372",
    balance: 20,
  },
  {
    id: 499476,
    name: "Anthony",
    image: "https://i.pravatar.cc/48?u=499476",
    balance: 0,
  },
];

export default function App() {
  // Add the array to state
  const [friends, setFriends] = useState(initialFriends);

  const [addFriend, setAddFriend] = useState(false);

  // 2. Change false to null, so it can hold the friend object when clicked
  const [selectFriend, setSelectFriend] = useState(null);

  function handleAddFried() {
    setAddFriend((prevState) => !prevState);
  }
  // Add this function to App.js
  function handleAddFriendSubmit(newFriend) {
    setFriends((currentFriends) => [...currentFriends, newFriend]);
    setAddFriend(false); // Closes the form automatically!
  }

  function handleSplitBill(value) {
    setFriends((currentFriend) =>
      currentFriend.map((friend) =>
        friend.id === selectFriend?.id
          ? { ...friend, balance: friend.balance + value }
          : friend,
      ),
    );
    setSelectFriend(null);
  }

  return (
    <div className="app">
      <div className="sidebar">
        {/* 3. Pass the friends and the select state down as props */}
        <FriendsList
          friends={friends}
          onSelection={setSelectFriend}
          selectedFriend={selectFriend}
        />

        {addFriend && <FromAddFriend onAddFriend={handleAddFriendSubmit} />}

        <Button onClick={handleAddFried}>
          {addFriend ? "Close" : "Add Friend"}
        </Button>
      </div>

      {/* 4. Pass the selected friend's name into the Bill! */}
      {selectFriend && (
        <Bill name={selectFriend.name} handleSplitBill={handleSplitBill} />
      )}
    </div>
  );
}
