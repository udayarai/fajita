import { Icon } from "react-icons-kit";
import { star } from "react-icons-kit/fa/star";

const StarIcon = ({ color, onClick, onMouseOver, onMouseLeave }) => (
  <span
    style={{ cursor: "pointer", color }}
    onClick={onClick}
    onMouseOver={onMouseOver}
    onMouseLeave={onMouseLeave}
  >
    <Icon icon={star} size={24} /> 
  </span>
);

export default StarIcon;