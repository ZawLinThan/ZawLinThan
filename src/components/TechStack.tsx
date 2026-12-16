import { useState } from "react";

interface TechStackProps {
  items: string[];
  limit?: number;
}

const TechStack = ({ items, limit = items.length }: TechStackProps) => {
  const [expanded, setExpanded] = useState(false);
  const visible = expanded ? items : items.slice(0, limit);
  return (
    <ul className="tags" aria-label="Technologies">
      {visible.map((item) => (
        <li key={item}>{item}</li>
      ))}
      {items.length > limit && (
        <li className="stack-more">
          <button
            type="button"
            aria-expanded={expanded}
            onClick={() => setExpanded(!expanded)}
          >
            {expanded ? "Less −" : "More +"}
          </button>
        </li>
      )}
    </ul>
  );
};

export default TechStack;
