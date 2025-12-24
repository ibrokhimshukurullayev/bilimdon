"use client";

import { X } from "lucide-react";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
}

export function Modal({ isOpen, onClose, title, children }: ModalProps) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  if (!mounted || !isOpen) return null;

  return createPortal(
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="relative w-full max-w-lg bg-white dark:bg-navy-light rounded-2xl shadow-2xl animate-in zoom-in-95 duration-200 border border-ocean-blue/20">
        <div className="flex items-center justify-between p-6 border-b border-gray-200 dark:border-gray-700">
          <h2 className="text-2xl font-bold text-ocean-blue">{title}</h2>
          <button
            onClick={onClose}
            className="p-2 text-gray-500 hover:text-ocean-orange transition-colors rounded-full hover:bg-gray-100 dark:hover:bg-navy"
          >
            <X size={24} />
          </button>
        </div>
        <div className="p-6 text-gray-600 dark:text-gray-300">
          {children}
        </div>
      </div>
    </div>,
    document.body
  );
}
