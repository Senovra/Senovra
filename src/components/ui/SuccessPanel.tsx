"use client";

import { useEffect, useRef } from "react";
import { Button } from "@/components/ui/Button";
import { Celebration } from "@/components/ui/Celebration";

interface SuccessPanelProps {
  title: string;
  message: string;
  actionLabel: string;
  onAction: () => void;
}

/** What visitors see after a message is sent: the celebration, a thank-you and one button. */
export function SuccessPanel({ title, message, actionLabel, onAction }: SuccessPanelProps) {
  const headingRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    headingRef.current?.focus();
  }, []);

  return (
    <div role="status" className="py-4 text-center">
      <Celebration />
      <p className="meta mt-4 text-status-live">Sent</p>
      <h2 ref={headingRef} tabIndex={-1} className="display-md mt-3 outline-none">
        {title}
      </h2>
      <p className="lead mx-auto mt-4 max-w-md">{message}</p>
      <div className="mt-8 flex justify-center">
        <Button variant="ghost" onClick={onAction} icon={false}>
          {actionLabel}
        </Button>
      </div>
    </div>
  );
}