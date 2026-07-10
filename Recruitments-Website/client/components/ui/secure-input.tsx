import React from 'react';
import { Input } from './input';
import { Textarea } from './textarea';

interface SecureInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  secure?: boolean;
}

interface SecureTextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  secure?: boolean;
}

/**
 * Secure Input component that prevents copy-paste operations
 */
export const SecureInput = React.forwardRef<HTMLInputElement, SecureInputProps>(
  ({ secure = true, onPaste, onCopy, onCut, onKeyDown, ...props }, ref) => {
    const handlePaste = (e: React.ClipboardEvent<HTMLInputElement>) => {
      if (secure) {
        e.preventDefault();
        return false;
      }
      onPaste?.(e);
    };

    const handleCopy = (e: React.ClipboardEvent<HTMLInputElement>) => {
      if (secure) {
        e.preventDefault();
        return false;
      }
      onCopy?.(e);
    };

    const handleCut = (e: React.ClipboardEvent<HTMLInputElement>) => {
      if (secure) {
        e.preventDefault();
        return false;
      }
      onCut?.(e);
    };

    const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
      if (secure) {
        // Disable Ctrl+C, Ctrl+V, Ctrl+A, Ctrl+X
        if (e.ctrlKey && ['c', 'v', 'a', 'x'].includes(e.key.toLowerCase())) {
          e.preventDefault();
          return false;
        }
      }
      onKeyDown?.(e);
    };

    return (
      <Input
        ref={ref}
        {...props}
        onPaste={handlePaste}
        onCopy={handleCopy}
        onCut={handleCut}
        onKeyDown={handleKeyDown}
        style={{
          ...props.style,
          userSelect: secure ? 'none' : props.style?.userSelect,
          WebkitUserSelect: secure ? 'none' : props.style?.WebkitUserSelect,
          MozUserSelect: secure ? 'none' : props.style?.MozUserSelect,
          msUserSelect: secure ? 'none' : props.style?.msUserSelect,
        }}
      />
    );
  }
);

SecureInput.displayName = 'SecureInput';

/**
 * Secure Textarea component that prevents copy-paste operations
 */
export const SecureTextarea = React.forwardRef<HTMLTextAreaElement, SecureTextareaProps>(
  ({ secure = true, onPaste, onCopy, onCut, onKeyDown, ...props }, ref) => {
    const handlePaste = (e: React.ClipboardEvent<HTMLTextAreaElement>) => {
      if (secure) {
        e.preventDefault();
        return false;
      }
      onPaste?.(e);
    };

    const handleCopy = (e: React.ClipboardEvent<HTMLTextAreaElement>) => {
      if (secure) {
        e.preventDefault();
        return false;
      }
      onCopy?.(e);
    };

    const handleCut = (e: React.ClipboardEvent<HTMLTextAreaElement>) => {
      if (secure) {
        e.preventDefault();
        return false;
      }
      onCut?.(e);
    };

    const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
      if (secure) {
        // Disable Ctrl+C, Ctrl+V, Ctrl+A, Ctrl+X
        if (e.ctrlKey && ['c', 'v', 'a', 'x'].includes(e.key.toLowerCase())) {
          e.preventDefault();
          return false;
        }
      }
      onKeyDown?.(e);
    };

    return (
      <Textarea
        ref={ref}
        {...props}
        onPaste={handlePaste}
        onCopy={handleCopy}
        onCut={handleCut}
        onKeyDown={handleKeyDown}
        style={{
          ...props.style,
          userSelect: secure ? 'none' : props.style?.userSelect,
          WebkitUserSelect: secure ? 'none' : props.style?.WebkitUserSelect,
          MozUserSelect: secure ? 'none' : props.style?.MozUserSelect,
          msUserSelect: secure ? 'none' : props.style?.msUserSelect,
        }}
      />
    );
  }
);

SecureTextarea.displayName = 'SecureTextarea';
