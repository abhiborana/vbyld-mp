"use client";

import * as Dialog from "@radix-ui/react-dialog";
import { X } from "lucide-react";
import type { ComponentProps, ReactNode } from "react";
import cn from "@/lib/cn";

const Sheet = Dialog.Root;
const SheetTrigger = Dialog.Trigger;
const SheetClose = Dialog.Close;

const SheetContent = ({
  className,
  children,
  title,
  ...props
}: ComponentProps<typeof Dialog.Content> & {
  children: ReactNode;
  title: string;
}) => (
  <Dialog.Portal>
    <Dialog.Overlay className="fixed inset-0 z-50 bg-[#081854]/40 data-[state=open]:animate-in data-[state=closed]:animate-out" />
    <Dialog.Content
      className={cn(
        "fixed inset-y-0 right-0 z-50 flex h-full w-full max-w-md flex-col border-l border-[#e0e0e0] bg-white shadow-[0_8px_24px_#0f172a0f] outline-none",
        className,
      )}
      {...props}
    >
      <div className="flex shrink-0 items-center justify-between border-b border-[#e0e0e0] px-4 py-3">
        <Dialog.Title className="text-lg font-semibold text-[#081854]">
          {title}
        </Dialog.Title>
        <Dialog.Close className="rounded-[4px] p-1 text-[#081854] hover:bg-[#f2f2f2]">
          <X className="h-5 w-5" />
          <span className="sr-only">Close</span>
        </Dialog.Close>
      </div>
      <div className="flex min-h-0 flex-1 flex-col">{children}</div>
    </Dialog.Content>
  </Dialog.Portal>
);

export { Sheet, SheetTrigger, SheetClose, SheetContent };
