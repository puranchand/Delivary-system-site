import React, { ChangeEvent, forwardRef, useEffect, useState } from 'react';
import { KeenIcon } from '@/components';
import {
  Dialog,
  DialogBody,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle
} from '@/components/ui/dialog';
import { useResponsive } from '@/hooks';
interface IModalSearchProps {
  open: boolean;
  onOpenChange: () => void;
  className?: string;
  content: any 
}

const ModalComponent = forwardRef<HTMLDivElement, IModalSearchProps>(({ open, onOpenChange, className = "", content }) => {
  
  // const desktopMode = useResponsive('up', 'sm');
  // const mobileMode = useResponsive('down', 'sm');

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        className={className ? className : `max-w-[600px] top-[5%] lg:top-[15%] translate-y-0 [&>button]:top-8 [&>button]:end-7`}
      >
        {/* <DialogHeader className="py-4">
          <DialogTitle>Title</DialogTitle>
          <DialogDescription></DialogDescription>
        </DialogHeader> */}
        <DialogBody className="p-0 py-2 flex justify-center">
          {content}
        </DialogBody>
      </DialogContent>
    </Dialog>
  );
});

export { ModalComponent };
