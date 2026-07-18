import { useEffect, useRef } from "react";

function VideoPlayer() {
  const videoRef = useRef(null);

  useEffect(() => {
    navigator.mediaDevices
      .getUserMedia({ video: true, audio: true })
      .then((stream) => {
        videoRef.current.srcObject = stream;
      })
      .catch((err) => {
        console.error(err);
      });
  }, []);

  return (
    <div>
      <h2>My Camera</h2>
      <video
        ref={videoRef}
        autoPlay
        playsInline
        width="500"
      />
    </div>
  );
}

export default VideoPlayer;