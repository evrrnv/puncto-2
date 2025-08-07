const ArrowSelect = ({
  fill = 'none',
  stroke = '#000000',
  className = '',
  size = '16',
  ...rest
}) => (
  <svg
    id="Layer_3"
    data-name="Layer 3"
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 16 16"
    width={size}
    height={size}
    className={className}
    {...rest}
  >
    <g fill={fill}>
      <path d="M0 0h24v24h-24Z"></path>
      <path
        stroke={stroke}
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M4 6l4 4 4-4"
      ></path>
    </g>
  </svg>
);

export default ArrowSelect;
