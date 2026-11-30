"use client";

import { useChat } from "@ai-sdk/react";
import { DefaultChatTransport } from "ai";
import {
  CheckIcon,
  CopyIcon,
  MessageCircle,
  RefreshCcwIcon,
} from "lucide-react";
import { type ComponentProps, useEffect, useState } from "react";
import DicebearAvatar from "@/components/dicebearAvatar";
import Markdown from "@/components/markdown";
import { Bubble, BubbleContent } from "@/components/ui/bubble";
import Button from "@/components/ui/button";
import Input from "@/components/ui/input";
import { Marker, MarkerContent, MarkerIcon } from "@/components/ui/marker";
import {
  Message,
  MessageAvatar,
  MessageContent,
  MessageFooter,
} from "@/components/ui/message";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Spinner } from "@/components/ui/spinner";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { EVENT } from "@/lib/constants";
import { interpolate } from "@/lib/i18n/dictionaries";
import { getVisitorName } from "@/lib/visitorStorage";
import { useLocale } from "@/providers/localeProvider";

const messageText = (message: {
  parts: Array<{ type: string; text?: string }>;
}) =>
  message.parts
    .filter((part) => part.type === "text")
    .map((part) => part.text ?? "")
    .join("");

type MessageActionProps = ComponentProps<typeof Button> & {
  label: string;
};

const MessageAction = ({ label, children, ...props }: MessageActionProps) => (
  <Tooltip>
    <TooltipTrigger
      render={
        <Button
          type="button"
          variant="ghost"
          size="icon-sm"
          aria-label={label}
          {...props}
        />
      }
    >
      {children}
    </TooltipTrigger>
    <TooltipContent>
      <p>{label}</p>
    </TooltipContent>
  </Tooltip>
);

const ChatBot = () => {
  const { t } = useLocale();
  const [input, setInput] = useState("");
  const [visitorName, setVisitorName] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const { messages, sendMessage, regenerate, status } = useChat({
    transport: new DefaultChatTransport({ api: "/api/chat" }),
  });

  useEffect(() => {
    const sync = () => setVisitorName(getVisitorName());
    sync();
    window.addEventListener("storage", sync);
    window.addEventListener("vbyld-visitor-updated", sync);
    return () => {
      window.removeEventListener("storage", sync);
      window.removeEventListener("vbyld-visitor-updated", sync);
    };
  }, []);

  useEffect(() => {
    if (!copiedId) return;
    const timeout = window.setTimeout(() => setCopiedId(null), 2000);
    return () => window.clearTimeout(timeout);
  }, [copiedId]);

  const isBusy = status === "submitted" || status === "streaming";
  const lastMessage = messages[messages.length - 1];
  const lastAssistantText =
    lastMessage?.role === "assistant" ? messageText(lastMessage) : "";
  const showThinking =
    status === "submitted" ||
    (status === "streaming" && lastAssistantText.trim().length === 0);
  const userSeed = visitorName?.trim() || "guest";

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
            <div className="flex-1 space-y-6 overflow-y-auto px-4 py-4">
              {messages.length === 0 ? (
                <div className="rounded-[18px] border border-[#e0e0e0] bg-white p-4 text-sm text-[#4a4a4a]">
                  {t.chat.empty}
                </div>
              ) : null}
              {messages.map((message) => {
                const text = messageText(message);

                if (message.role === "user") {
                  return (
                    <Message key={message.id} align="end">
                      <MessageAvatar>
                        <DicebearAvatar
                          seed={userSeed}
                          alt={userSeed}
                          size={32}
                        />
                      </MessageAvatar>
                      <MessageContent>
                        <Bubble align="end" variant="muted">
                          <BubbleContent>{text}</BubbleContent>
                        </Bubble>
                      </MessageContent>
                    </Message>
                  );
                }

                if (!text.trim() && showThinking) {
                  return null;
                }

                const isCopied = copiedId === message.id;

                return (
                  <Message key={message.id}>
                    <MessageAvatar>
                      <DicebearAvatar seed="VBYLD" alt="VBYLD" size={32} />
                    </MessageAvatar>
                    <MessageContent className="gap-2">
                      <Markdown>{text}</Markdown>
                      <MessageFooter className="gap-1 px-0">
                        <MessageAction
                          label={isCopied ? "Copied" : "Copy"}
                          onClick={() => {
                            void navigator.clipboard.writeText(text);
                            setCopiedId(message.id);
                          }}
                        >
                          {isCopied ? (
                            <CheckIcon className="h-4 w-4" />
                          ) : (
                            <CopyIcon className="h-4 w-4" />
                          )}
                        </MessageAction>
                        <MessageAction
                          label="Retry"
                          onClick={() => regenerate({ messageId: message.id })}
                        >
                          <RefreshCcwIcon className="h-4 w-4" />
                        </MessageAction>
                      </MessageFooter>
                    </MessageContent>
                  </Message>
                );
              })}
              {showThinking ? (
                <Message>
                  <MessageAvatar>
                    <DicebearAvatar seed="VBYLD" alt="VBYLD" size={32} />
                  </MessageAvatar>
                  <MessageContent>
                    <Marker role="status">
                      <MarkerIcon>
                        <Spinner />
                      </MarkerIcon>
                      <MarkerContent className="shimmer">
                        {t.chat.thinking}
                      </MarkerContent>
                    </Marker>
                  </MessageContent>
                </Message>
              ) : null}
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
