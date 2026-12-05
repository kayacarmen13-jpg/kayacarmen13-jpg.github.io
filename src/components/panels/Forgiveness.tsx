
import { useState } from "react";

const actions = [
  { text: "CLICK to be saved!", response: "you have been saved." },
  { text: "CLICK to be forgiven!", response: "you have been forgiven." },
  { text: "CLICK to be pure!", response: "you have been purified." },
  { text: "CLICK to forget!", response: "you have been forgotten." },
];

export default function Forgiveness() {
  const [clicks, setClicks] = useState<Record<number, number>>({});

  return (
    <div className="forgiveness-content">
      {actions.map((action, index) => {
        const count = clicks[index] || 0;

        return (
          <div className="forgiveness-line" key={action.text}>
            <button
              className="forgiveness-link"
              onClick={() =>
                setClicks((previous) => ({
                  ...previous,
                  [index]: count + 1,
                }))
              }
            >
              {action.text}
            </button>

            {count > 0 && (
              <span className="forgiveness-response">
                {action.response}
                {count > 1 && " again".repeat(count - 1)}
              </span>
            )}
          </div>
        );
      })}
    </div>
  );
}
