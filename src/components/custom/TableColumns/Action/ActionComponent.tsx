import { FC } from 'react';

interface ActionComponentProps {
  symbol: React.ReactNode;
  onClick: () => void;
}

const ActionComponent: FC<ActionComponentProps> = ({ symbol, onClick }) => {
  const handleClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    onClick();
  };

  return <div onClick={handleClick}>{symbol}</div>;
};

export default ActionComponent;
