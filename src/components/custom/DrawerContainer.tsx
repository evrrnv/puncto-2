import { FC } from 'react';

import { Drawer, DrawerContent } from '@/components';
import { useDrawer } from '@/hooks/useDrawer';

const DrawerContainer: FC = () => {
  const { drawers, closeDrawer } = useDrawer();

  return (
    <>
      {drawers.map(({ id, content, isOpen }) => (
        <Drawer
          key={id}
          open={isOpen}
          onOpenChange={(open) => {
            if (!open) closeDrawer(id);
          }}
        >
          <DrawerContent>{content}</DrawerContent>
        </Drawer>
      ))}
    </>
  );
};

export default DrawerContainer;
