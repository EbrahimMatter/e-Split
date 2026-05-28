import Button from "./Button";

export default function Friend({ friend, onSelection, selectedFriend }) {
  // Check if this friend's ID matches the selected friend's ID
  // (We use ?. just in case selectedFriend is null)
  const isSelected = selectedFriend?.id === friend.id;

  return (
    // If they are selected, we add a special CSS class to highlight the row
    <li className={isSelected ? "selected" : ""}>
      <img src={friend.image} alt={friend.name} />
      <h3>{friend.name}</h3>

      {/* Notice we use friend.balance and friend.name now */}
      {friend.balance < 0 && (
        <p className="red">
          You owe {friend.name} ${Math.abs(friend.balance)}
        </p>
      )}

      {friend.balance > 0 && (
        <p className="green">
          {friend.name} owes you ${Math.abs(friend.balance)}
        </p>
      )}

      {friend.balance === 0 && <p>You and {friend.name} are even</p>}

      {/* When clicked, send this friend object up to App.js! */}
      <Button onClick={() => onSelection(friend)}>
        {isSelected ? "Close" : "Select"}
      </Button>
    </li>
  );
}
