import React from 'react';

const meta = {
  title: 'Design System/Colors',
};

export default meta;

const ColorBox = ({ name, color }: { name: string; color: string }) => (
  <div className="flex flex-col items-center text-sm">
    <div
      className="w-16 h-16 rounded border"
      style={{ backgroundColor: color }}
    />
    <code className="mt-2">{name}</code>
  </div>
);

export const Palette = () => (
  <div className="grid grid-cols-3 gap-4">
    {[
      ['Primary', '#3B7F4B'],
      ['Primary Hover', '#66A36F'],
      ['Sidebar BG', '#F5F6F3'],
      ['Page BG', '#FDFDFB'],
      ['Border', '#E1E2DE'],
      ['Text', '#1E1E1E'],
      ['Muted Text', '#7A7A7A'],
      ['Table Focus Row', '#EAF1E5'],
      ['Table Focus Light', '#F9FAF5'],
      ['Chip Success', '#EDF8ED'],
      ['Chip Warning', '#FFF8E6'],
      ['Chip Error', '#FEECEC'],
      ['Chip Info', '#F1F4F8'],
      ['Chip Gray', '#F6F7F5'],
    ].map(([name, hex]) => (
      <ColorBox key={name} name={name} color={hex} />
    ))}
  </div>
);
