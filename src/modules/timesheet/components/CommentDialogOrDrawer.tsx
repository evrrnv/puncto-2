'use client';

import { useEffect, useRef, useState } from 'react';

import { MessageSquare } from 'lucide-react';

import {
  DrawerContent as CustomDrawerContent,
  Dialog,
  DialogClose,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  Drawer,
  DrawerClose,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
  ElementWithTooltip,
} from '@/components';
import { Button, Textarea } from '@/components/ui';
import { useResponsiveDialog } from '@/hooks';
import { useSubmitOnShortcut } from '@/hooks/useSubmitOnShortcut';

type Props = {
  comment?: string;
  onChange: (value: string) => void;
};

export const CommentDialogOrDrawer = ({ comment = '', onChange }: Props) => {
  const [value, setValue] = useState(comment);
  const [isOpen, setIsOpen] = useState(false);
  const { isMobile } = useResponsiveDialog();

  const triggerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    setValue(comment);
  }, [comment]);

  const handleOpenChange = (newOpenState: boolean) => {
    setIsOpen(newOpenState);
    if (!newOpenState) {
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          triggerRef.current?.blur();
        });
      });
    }
  };

  const handleSave = () => {
    onChange(value);
    setIsOpen(false);
  };

  const handleKeyDownForSubmit = useSubmitOnShortcut(handleSave);

  const Content = (
    <>
      <Textarea
        className="w-full min-h-[120px]"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder="Kommentar hinzufügen..."
      />
      <div className="flex justify-end gap-2 mt-4">
        <DialogClose asChild>
          <Button variant="outline" onClick={() => setIsOpen(false)}>
            Abbrechen
          </Button>
        </DialogClose>
        <DialogClose asChild>
          <Button onClick={handleSave}>Speichern</Button>
        </DialogClose>
      </div>
    </>
  );

  return isMobile ? (
    <Drawer open={isOpen} onOpenChange={handleOpenChange}>
      <DrawerTrigger asChild>
        <Button ref={triggerRef} variant="expandedRowIcon" size="icon">
          <ElementWithTooltip
            tooltipText={
              comment ? 'Kommentar bearbeiten' : 'Kommentar hinzufügen'
            }
          >
            <MessageSquare
              className="w-5 h-5 cursor-pointer"
              stroke={
                comment
                  ? 'hsl(var(--icon-expanded-stroke))'
                  : 'hsl(var(--muted-foreground))'
              }
              fill={comment ? 'hsl(var(--icon-expanded-fill))' : 'transparent'}
            />
          </ElementWithTooltip>
        </Button>
      </DrawerTrigger>
      <CustomDrawerContent onKeyDown={handleKeyDownForSubmit}>
        <DrawerHeader>
          <DrawerTitle>Kommentar</DrawerTitle>
        </DrawerHeader>
        <div className="p-4">{Content}</div>
        <DrawerFooter>
          <DrawerClose asChild>
            <Button variant="outline" onClick={() => setIsOpen(false)}>
              Schließen
            </Button>
          </DrawerClose>
        </DrawerFooter>
      </CustomDrawerContent>
    </Drawer>
  ) : (
    <Dialog open={isOpen} onOpenChange={handleOpenChange}>
      <DialogTrigger asChild>
        <Button ref={triggerRef} variant="expandedRowIcon" size="icon">
          <ElementWithTooltip
            tooltipText={
              comment ? 'Kommentar bearbeiten' : 'Kommentar hinzufügen'
            }
          >
            <MessageSquare
              className="w-5 h-5 cursor-pointer"
              stroke={
                comment
                  ? 'hsl(var(--icon-expanded-stroke))'
                  : 'hsl(var(--muted-foreground))'
              }
              fill={comment ? 'hsl(var(--icon-expanded-fill))' : 'transparent'}
            />
          </ElementWithTooltip>
        </Button>
      </DialogTrigger>
      <DialogContent
        className="sm:max-w-lg sm:rounded-lg p-6"
        onKeyDown={handleKeyDownForSubmit}
      >
        <DialogHeader>
          <DialogTitle>Kommentar</DialogTitle>
        </DialogHeader>
        <div className="pt-2">{Content}</div>
      </DialogContent>
    </Dialog>
  );
};
