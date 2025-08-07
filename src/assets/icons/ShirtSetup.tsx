const ShirtSetup = ({
  fill = '#ffffff',
  stroke = '#000000',
  className = '',
}) => (
  <svg
    id="Layer_3"
    data-name="Layer 3"
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    className={className}
  >
    <g>
      <path
        d="M6.5,20.9c-.3-.4-.5-.8-.5-1.3v-.5s-2.1,0-2.1,0c-.5,0-.9-.3-1-.8l-.8-4.2c-.1-.6,0-1.3,0-1.9l1.5-5.1c.2-.6.7-1.1,1.3-1.3l2-.7s1.4-1.4,1.4-1.4c.4-.4.9-.6,1.4-.6h4.3c.5,0,1,.2,1.4.6,0,0,1.4,1.4,1.4,1.4l2,.7c.6.2,1.1.7,1.3,1.3l1.5,5.1c.2.6.2,1.3,0,1.9l-.8,4.2c0,.5-.5.8-1,.8h-2.1s0,.5,0,.5c0,.9-.6,1.7-1.5,1.9-3,.7-6.1.7-9.1,0-.4-.1-.7-.3-1-.6Z"
        fill={fill}
        stroke={stroke}
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.5px"
      />
      <path
        d="M12.7,6.9l2.4.8h0c.5.2,1.1-.1,1.3-.6l.7-2.1-1.4-1.4h0c-.4-.4-.9-.6-1.4-.6h-4.3c-.5,0-1,.2-1.4.6l-1.4,1.4.7,2.1h0c.2.5.7.8,1.3.6l2.4-.8"
        fill={fill}
        stroke={stroke}
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.5px"
      />
      <line
        x1="12"
        y1="8"
        x2="12"
        y2="22"
        stroke={stroke}
        strokeWidth="1.5px"
      />
      <path
        d="M18,12v7.5s0,0,0,0c0,.9-.6,1.7-1.5,1.9h0c-3,.7-6.1.7-9.1,0h0c-.9-.2-1.5-1-1.5-1.9v-7.5"
        fill={fill}
        stroke={stroke}
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.5px"
      />
      <path
        d="M7,5l-2,.7h0c-.6.2-1.1.7-1.3,1.3l-1.5,5.1h0c-.2.6-.2,1.3,0,1.9l.8,4.2h0c0,.5.5.8,1,.8h2.1"
        fill={fill}
        stroke={stroke}
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.5px"
      />
      <path
        d="M17,5l2,.7h0c.6.2,1.1.7,1.3,1.3l1.5,5.1h0c.2.6.2,1.3,0,1.9l-.8,4.2h0c0,.5-.5.8-1,.8h-2.1"
        fill={fill}
        stroke={stroke}
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.5px"
      />
      <polyline
        points="9.1 3.1 12 8 14.9 3.1"
        fill={fill}
        stroke={stroke}
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.5px"
      />
    </g>
  </svg>
);

export default ShirtSetup;
