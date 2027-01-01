
import ChatListItem from './ChatListItem';

function Sidebar() {
  const chats = [
    { name: "Python Basics" },
    { name: "Project Ideas" },
    { name: "Machine Learning" },
    { name: "General Questions" }
  ];

  return (
    <div>
      <h2>CHATTER BOX</h2>

      <button>+ New Chat</button>

      <h3>Chat History</h3>

      {chats.map((chat, index) => (
        <ChatListItem
          key={index}
          name={chat.name}
        />
      ))}
    </div>
  );
}

export default Sidebar;
