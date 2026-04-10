import React, { useState, useRef, useEffect } from "react";
import { ArrowUp, Paperclip, Square, Globe, BrainCog } from "lucide-react";
import { cn } from "../../lib/utils";

// Embedded CSS for scrollbars
if (typeof document !== 'undefined') {
  const styles = `
    *:focus-visible { outline-offset: 0 !important; --ring-offset: 0 !important; }
    textarea::-webkit-scrollbar { width: 6px; }
    textarea::-webkit-scrollbar-track { background: transparent; }
    textarea::-webkit-scrollbar-thumb { background-color: #444444; border-radius: 3px; }
    textarea::-webkit-scrollbar-thumb:hover { background-color: #555555; }
  `;
  const styleSheet = document.createElement("style");
  styleSheet.innerText = styles;
  document.head.appendChild(styleSheet);
}

const Textarea = React.forwardRef<HTMLTextAreaElement, React.TextareaHTMLAttributes<HTMLTextAreaElement>>(({ className, ...props }, ref) => (
  <textarea
    className={cn(
      "flex w-full rounded-md border-none bg-transparent px-3 py-2.5 text-base text-gray-100 placeholder:text-gray-400 focus-visible:outline-none focus-visible:ring-0 disabled:cursor-not-allowed disabled:opacity-50 min-h-[44px] resize-none scrollbar-thin hover:scrollbar-thumb-[#555555]",
      className
    )}
    ref={ref}
    rows={1}
    {...props}
  />
));
Textarea.displayName = "Textarea";

interface PromptInputBoxProps {
  onSend?: (message: string) => void;
  isLoading?: boolean;
  placeholder?: string;
  className?: string;
}

export const PromptInputBox = React.forwardRef<HTMLDivElement, PromptInputBoxProps>((props, ref) => {
  const { onSend = () => {}, isLoading = false, placeholder = "Type your message here...", className } = props;
  const [input, setInput] = useState("");
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  // Auto-resize textarea
  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = "auto";
      textareaRef.current.style.height = `${Math.min(textareaRef.current.scrollHeight, 240)}px`;
    }
  }, [input]);

  const handleSubmit = () => {
    if (input.trim()) {
      onSend(input);
      setInput("");
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
  };

  return (
    <div 
      ref={ref}
      className={cn(
        "relative rounded-3xl border border-[#333333] bg-[#1F2023]/80 backdrop-blur-xl p-2 shadow-[0_8px_30px_rgba(0,0,0,0.4)] transition-all duration-300 focus-within:border-[#8B5CF6]/50 focus-within:shadow-[0_0_40px_rgba(139,92,246,0.15)] group",
        isLoading && "border-[#8B5CF6]/50 animate-pulse",
        className
      )}
    >
      <div className="flex items-end gap-2">
        <button className="p-2.5 text-gray-400 hover:text-gray-200 hover:bg-[#333333] rounded-full transition-colors flex-shrink-0 mb-0.5">
          <Paperclip className="h-5 w-5" />
        </button>
        
        <Textarea
          ref={textareaRef}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder={placeholder}
          disabled={isLoading}
          className="py-3"
        />

        <button
          onClick={handleSubmit}
          disabled={!input.trim() || isLoading}
          className={cn(
            "p-2.5 rounded-full transition-all duration-300 flex-shrink-0 mb-0.5 shadow-lg",
            input.trim() && !isLoading
              ? "bg-gradient-to-r from-[#1EAEDB] to-[#8B5CF6] text-white hover:shadow-[#8B5CF6]/25 hover:scale-105 cursor-pointer"
              : "bg-[#333333] text-gray-500 cursor-not-allowed"
          )}
        >
          {isLoading ? <Square className="h-5 w-5 fill-current animate-spin" /> : <ArrowUp className="h-5 w-5" />}
        </button>
      </div>

      <div className="flex items-center gap-3 px-3 pb-1 pt-2 border-t border-[#333333]/50 mt-2">
        <button className="flex items-center gap-1.5 text-xs text-gray-400 hover:text-[#1EAEDB] transition-colors">
          <Globe className="h-3.5 w-3.5" /> Search
        </button>
        <button className="flex items-center gap-1.5 text-xs text-gray-400 hover:text-[#8B5CF6] transition-colors">
          <BrainCog className="h-3.5 w-3.5" /> Think
        </button>
      </div>
    </div>
  );
});
PromptInputBox.displayName = "PromptInputBox";