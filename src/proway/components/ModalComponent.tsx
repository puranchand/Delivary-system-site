import React, { ChangeEvent, forwardRef, useEffect, useState } from 'react';
import { KeenIcon, Menu, MenuItem, MenuToggle } from '@/components';
import { Tab, TabPanel, Tabs, TabsList } from '@/components/tabs';
import { DropdownCrud2 } from '@/partials/dropdowns/general';
import { useViewport } from '@/hooks';
import { useLanguage } from '@/i18n';
import {
  ModalSearchDocs,
  ModalSearchMixed,
  ModalSearchSettings,
  ModalSearchIntegrations,
  ModalSearchUsers,
  ModalSearchEmpty,
  ModalSearchNoResults,
  IModalSearchDocsItem,
  IModalSearchUsersItem,
  IModalSearchSettingsItem,
  IModalSearchIntegrationsItem
} from './';
import {
  Dialog,
  DialogBody,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle
} from '@/components/ui/dialog';
interface IModalSearchProps {
  open: boolean;
  onOpenChange: () => void;
}

const ModalComponent = forwardRef<HTMLDivElement, IModalSearchProps>(({ open, onOpenChange }) => {
 
  const [searchInput, setSearchInput] = useState('');

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        className="max-w-[600px] top-[5%] lg:top-[15%] translate-y-0 [&>button]:top-8 [&>button]:end-7"
      >
        <DialogHeader className="py-4">
          <DialogTitle></DialogTitle>
          <DialogDescription></DialogDescription>
          <KeenIcon icon="magnifier" className="text-gray-700 text-xl" />
          <input
            type="text"
            name="query"
            value={searchInput}
            className="input px-0 border-none bg-transparent shadow-none ms-2.5"
            onChange={(e) => setSearchInput(e.target.value)}
            placeholder="Tap to start search"
          />
        </DialogHeader>
        <DialogBody className="p-0 pb-5">
          <h2>Hi Website</h2>
        </DialogBody>
      </DialogContent>
    </Dialog>
  );
});

export { ModalComponent };
