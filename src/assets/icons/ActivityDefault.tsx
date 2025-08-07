const ActivityDefault = ({
  fill = '#ffffff',
  stroke = '#000000',
  className = '',
}) => (
  <svg
    id="Layer_3"
    data-name="Layer 3"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    viewBox="0 0 24 24"
  >
    {/* Background rectangle inside the icon */}
    <rect
      x="3"
      y="3"
      width="18"
      height="18"
      rx="5"
      fill={fill} // This sets the background inside the icon
    />

    <line
      x1="11"
      y1="12"
      x2="17"
      y2="12"
      fill={fill}
      stroke={stroke}
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.5"
    />
    <line
      x1="11"
      y1="16"
      x2="17"
      y2="16"
      fill={fill}
      stroke={stroke}
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.5"
    />
    <line
      x1="7"
      y1="12"
      x2="8"
      y2="12"
      fill={fill}
      stroke={stroke}
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.5"
    />
    <line
      x1="7"
      y1="16"
      x2="8"
      y2="16"
      fill={fill}
      stroke={stroke}
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.5"
    />
    <line
      x1="11"
      y1="8"
      x2="17"
      y2="8"
      fill={fill}
      stroke={stroke}
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.5"
    />
    <rect
      x="3"
      y="3"
      width="18"
      height="18"
      rx="5"
      strokeWidth="1.5"
      stroke={stroke}
      strokeLinecap="round"
      strokeLinejoin="round"
      fill="none"
    />
    <line
      x1="7"
      y1="8"
      x2="8"
      y2="8"
      fill={fill}
      stroke={stroke}
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.5"
    />
  </svg>
);

export default ActivityDefault;
