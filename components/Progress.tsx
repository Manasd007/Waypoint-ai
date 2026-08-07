"use client";
import { AppProgressBar as ProgressBar } from "next-nprogress-bar";

const Progress = () => {
  return (
    <ProgressBar
      height="4px"
      color="#0066FF"

      startPosition={0.3}
      options={{
        showSpinner: true,
        trickle: true,
        trickleSpeed: 200,
        minimum: 0.3,
      }}

      style={`
        #nprogress .bar {
          background: #0066FF;
          box-shadow: 0 0 12px #0066FF, 0 0 6px #0066FF;
          height: 4px;
        }
        #nprogress .peg {
          box-shadow: 0 0 12px #0066FF, 0 0 6px #0066FF;
        }
        #nprogress .spinner-icon {
          width: 20px;
          height: 20px;
          border-top-color: #0066FF;
          border-left-color: #0066FF;
        }
      `}
    />
  );
};

export default Progress;
