import { PrettyChatWindow } from "react-chat-engine-pretty";

const ChatsPage = (props) => {
  return (
    <div className="background">
      <PrettyChatWindow
        projectId="f319ec65-850d-4cca-9a79-70b38e0ef1b0"
        username={props.user.username}
        secret={props.user.secret}
        style={{height: '100vh'}}
      />
    </div>
  );
};

export default ChatsPage;