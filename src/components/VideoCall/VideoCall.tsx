import { useState } from "react";

function VideoCall() {
  const [isCalling, setIsCalling] = useState(false);
  const [micOn, setMicOn] = useState(true);
  const [cameraOn, setCameraOn] = useState(true);
  const [screenShare, setScreenShare] = useState(false);

  return (
    <div className="bg-white p-4 rounded-xl shadow mt-6">
      <h2 className="text-lg font-semibold mb-4">📹 Video Call</h2>

      {/* Video Screen */}
      <div className="w-full h-64 bg-gray-200 rounded-lg flex items-center justify-center mb-4">
        {isCalling ? (
          <p className="text-gray-700">
            {screenShare ? "🖥️ Screen Sharing..." : "📹 Live Video"}
          </p>
        ) : (
          <p className="text-gray-500">Not in call</p>
        )}
      </div>

      {/* Controls */}
      <div className="flex gap-3 flex-wrap">

        {/* Start / End Call */}
        {!isCalling ? (
          <button
            onClick={() => setIsCalling(true)}
            className="bg-green-500 text-white px-4 py-2 rounded"
          >
            ▶️ Start Call
          </button>
        ) : (
          <button
            onClick={() => setIsCalling(false)}
            className="bg-red-500 text-white px-4 py-2 rounded"
          >
            ⛔ End Call
          </button>
        )}

        {/* Mic Toggle */}
        <button
          onClick={() => setMicOn(!micOn)}
          className={`px-4 py-2 rounded ${
            micOn ? "bg-blue-500 text-white" : "bg-gray-400 text-white"
          }`}
        >
          {micOn ? "🎤 Mic ON" : "🔇 Mic OFF"}
        </button>

        {/* Camera Toggle */}
        <button
          onClick={() => setCameraOn(!cameraOn)}
          className={`px-4 py-2 rounded ${
            cameraOn ? "bg-blue-500 text-white" : "bg-gray-400 text-white"
          }`}
        >
          {cameraOn ? "📹 Camera ON" : "🚫 Camera OFF"}
        </button>

        {/* Screen Share */}
        <button
          onClick={() => setScreenShare(!screenShare)}
          className={`px-4 py-2 rounded ${
            screenShare ? "bg-purple-500 text-white" : "bg-gray-400 text-white"
          }`}
        >
          {screenShare ? "🖥️ Stop Share" : "🖥️ Share Screen"}
        </button>
      </div>
    </div>
  );
}

export default VideoCall;