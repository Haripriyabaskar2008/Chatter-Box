
import Sidebar from './Sidebar';
import ChatHeader from './ChatHeader';
import MessageBubble from './MessageBubble';

function Layout() {
  return (
    <table width="100%">
      <tbody>
        <tr>
          <td width="25%" valign="top">
            <Sidebar />
          </td>

          <td width="75%" valign="top">
            <ChatHeader name="CHATTER BOX" />

            <h2>What can I help with?</h2>

            <MessageBubble
              text="Hi! Can you help me learn Python?"
              sender="me"
              time="4:30 PM"
            />

            <MessageBubble
              text="Of course! I can help you learn Python."
              sender="ai"
              time="4:31 PM"
            />

            <br />

            <input
              type="text"
              placeholder="Ask anything..."
            />

            <button>Send</button>
          </td>
        </tr>
      </tbody>
    </table>
  );
}

export default Layout;
