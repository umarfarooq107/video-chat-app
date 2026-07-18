import { useEffect } from "react";
import VideoPlayer from "./components/VideoPlayer";
import socket from "./socket";

function App() {

  useEffect(() => {
    socket.on("connect", () => {
      console.log("Connected:", socket.id);
    });

    return () => {
      socket.off("connect");
    };
  }, []);

  return (
    <div>
      <h1>Video Chat</h1>
      <VideoPlayer />
    </div>
  );
}

export default App;