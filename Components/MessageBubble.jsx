
function MessageBubble({ text, sender, time }) {
  return (
    <div>
      <p>{sender === "me" ? "You" : "AI Assistant"}</p>
      <p>{text}</p>
      <small>{time}</small>
    </div>
  );
}

export default MessageBubble;
