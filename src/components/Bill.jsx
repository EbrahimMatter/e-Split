import { useState } from "react";
import Button from "./Button";
import InputField from "./InputField";

export default function Bill({ name, handleSplitBill }) {
  const [bill, setBill] = useState("");
  const [paidByUser, setPaidByUser] = useState("");
  const [whoIsPaying, setWhoIsPaying] = useState("user");
  const paidByFriend = bill ? bill - paidByUser : "";
  function handleSubmit(e) {
    e.preventDefault();

    if (!bill || !paidByUser) return;

    handleSplitBill(whoIsPaying === "user" ? paidByFriend : -paidByFriend);
  }

  return (
    <form className="form-split-bill" onSubmit={handleSubmit}>
      <h2>Split a bill with {name}</h2>

      <InputField
        label="💰 Bill value"
        id="bill_value"
        name="bill"
        type="number"
        value={bill}
        onChange={(e) =>
          setBill(e.target.value === "" ? "" : Number(e.target.value))
        }
      />

      <InputField
        label="🧍‍♀️ Your expense"
        id="user_expense"
        name="user_expense"
        type="number"
        value={paidByUser}
        onChange={(e) =>
          setPaidByUser(+e.target.value > bill ? paidByUser : +e.target.value)
        }
      />

      <InputField
        label={`👫 ${name}'s expense`}
        id="friend_expense"
        type="text"
        disabled={true}
        value={paidByFriend}
      />

      <>
        <label htmlFor="payer">🤑 Who is paying the bill</label>
        <select
          id="payer"
          name="payer"
          value={whoIsPaying}
          onChange={(e) => setWhoIsPaying(e.target.value)}
        >
          <option value="user">You</option>
          <option value="friend">{name}</option>
        </select>
      </>

      <Button>Split bill</Button>
    </form>
  );
}
