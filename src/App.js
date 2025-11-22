import React, { useRef, useEffect, useState } from "react";
import "./App.css";
import * as facemesh from "@tensorflow-models/face-landmarks-detection";
import Webcam from "react-webcam";
import { drawMesh } from "./utilities";
import * as tf from "@tensorflow/tfjs";
import '@tensorflow/tfjs-backend-webgl';


function App() {
  const webcamRef = useRef(null);
  const canvasRef = useRef(null);
  const [fps, setFps] = useState(0);

  const runFacemesh = async () => {
    const net = await facemesh.load(facemesh.SupportedPackages.mediapipeFacemesh);
    let lastTime = Date.now();

    setInterval(async () => {
      await detect(net);
      const now = Date.now();
      setFps(Math.round(1000 / (now - lastTime)));
      lastTime = now;
    }, 10);
  };

  const detect = async (net) => {
    if (
      webcamRef.current &&
      webcamRef.current.video.readyState === 4
    ) {
      const video = webcamRef.current.video;
      const videoWidth = video.videoWidth;
      const videoHeight = video.videoHeight;

      // Keep original video & canvas size assignments
      webcamRef.current.video.width = videoWidth;
      webcamRef.current.video.height = videoHeight;
      canvasRef.current.width = videoWidth;
      canvasRef.current.height = videoHeight;

      const face = await net.estimateFaces({ input: video });

      const ctx = canvasRef.current.getContext("2d");
      ctx.clearRect(0, 0, videoWidth, videoHeight);
      requestAnimationFrame(() => drawMesh(face, ctx));
    }
  };

  useEffect(() => {
    runFacemesh();
  }, []);

  return (
    <div className="App">
      <h1>AI Face Landmark Detection</h1>
      <div className="video-container">
        {/* Keep exact video styles like original */}
        <Webcam
          ref={webcamRef}
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            margin: "auto",
            width: 640,
            height: 480,
            zIndex: 1,
            borderRadius: "20px",
            boxShadow: "0 10px 30px rgba(0,255,180,0.3)",
          }}
        />
        <canvas
          ref={canvasRef}
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            margin: "auto",
            width: 640,
            height: 480,
            zIndex: 2,
            borderRadius: "20px",
          }}
        />
        <div className="fps-display">{fps} FPS</div>
      </div>
    </div>
  );
}

export default App;
