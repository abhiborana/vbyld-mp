"use client";

import { useChat } from "@ai-sdk/react";
import { DefaultChatTransport } from "ai";
import { MessageCircle } from "lucide-react";
import { useState } from "react";
import Button from "@/components/ui/button";
import Input from "@/components/ui/input";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { EVENT } from "@/lib/constants";
import { interpolate } from "@/lib/i18n/dictionaries";
import { useLocale } from "@/providers/localeProvider";

const ChatBot = () => {
  const { t } = useLocale();
  const [input, setInput] = useState("");
  const { messages, sendMessage, status } = useChat({
    transport: new DefaultChatTransport({ api: "/api/chat" }),
  });

  const isBusy = status === "submitted" || status === "streaming";

  return (
    <div id="ask" className="fixed right-4 bottom-4 z-50">
      <Sheet>
        <SheetTrigger asChild>
          <Button className="h-12 rounded-full px-4 shadow-[0_6px_14px_#bc471747]">
            <MessageCircle className="h-5 w-5" />
            {t.chat.trigger}
          </Button>
        </SheetTrigger>
        <SheetContent title={t.chat.title} className="bg-[#fafafa]">
          <div className="flex min-h-0 flex-1 flex-col">
            <p className="border-b border-[#e0e0e0] px-4 py-3 text-sm text-[#4a4a4a]">
              {interpolate(t.chat.intro, {
                name: EVENT.admin.name,
                phone: EVENT.admin.phone,
              })}
            </p>
            <div className="flex-1 space-y-3 overflow-y-auto px-4 py-4">
              {messages.length === 0 ? (
                <div className="rounded-[18px] border border-[#e0e0e0] bg-white p-4 text-sm text-[#4a4a4a]">
                  {t.chat.empty}
                </div>
              ) : null}
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={
                    message.role === "user"
                      ? "ml-8 rounded-md bg-[#f15b43] px-3 py-2 text-sm text-white"
                      : "mr-8 rounded-md border border-[#e0e0e0] bg-white px-3 py-2 text-sm text-[#1f2937]"
                  }
                >
                  {message.parts.map((part, index) =>
                    part.type === "text" ? (
                      <span key={`${message.id}-${index}`}>{part.text}</span>
                    ) : null,
                  )}
                </div>
              ))}
            </div>
            <form
              className="flex gap-2 border-t border-[#e0e0e0] bg-white p-4"
              onSubmit={(event) => {
                event.preventDefault();
                const text = input.trim();
                if (!text || isBusy) return;
                sendMessage({ text });
                setInput("");
              }}
            >
              <Input
                value={input}
                onChange={(event) => setInput(event.target.value)}
                placeholder={t.chat.placeholder}
                aria-label={t.chat.placeholder}
                disabled={isBusy}
              />
              <Button type="submit" disabled={isBusy || !input.trim()}>
                {t.chat.send}
              </Button>
            </form>
          </div>
        </SheetContent>
      </Sheet>
    </div>
  );
};

export default ChatBot;
