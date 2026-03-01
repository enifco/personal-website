"use client";

import { useState } from "react";
import {
  ChatContainer,
  ConversationHeader,
  MainContainer,
  Message,
  MessageInput,
  MessageList,
  TypingIndicator,
} from "@chatscope/chat-ui-kit-react";
import type { MessageModel } from "@chatscope/chat-ui-kit-react";

type TwinApiMessage = {
  role: "user" | "assistant";
  content: string;
};

const quickPrompts = [
  "What is Eitan's current role and focus?",
  "What are his strongest strategy and operations capabilities?",
  "What kind of opportunities is he most interested in?",
];

const initialMessage: MessageModel = {
  message:
    "Hi - I am Eitan's Digital Twin. Ask me about his career journey, certifications, strategic strengths, and the problems he likes to solve.",
  sender: "Digital Twin",
  direction: "incoming",
  position: "single",
  sentTime: "Now",
};

function getSentTime(): string {
  return new Date().toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
  });
}

function toApiMessages(messages: MessageModel[]): TwinApiMessage[] {
  return messages
    .map((message) => {
      const role: TwinApiMessage["role"] =
        message.direction === "outgoing" || message.direction === 1
          ? "user"
          : "assistant";

      return {
        role,
        content: typeof message.message === "string" ? message.message.trim() : "",
      };
    })
    .filter((message) => message.content.length > 0);
}

type DigitalTwinResponse = {
  answer?: string;
  error?: string;
};

export default function DigitalTwinWidget() {
  const [messages, setMessages] = useState<MessageModel[]>([initialMessage]);
  const [isThinking, setIsThinking] = useState(false);
  const [error, setError] = useState("");

  const askDigitalTwin = async (rawQuestion: string) => {
    const question = rawQuestion.trim();
    if (!question || isThinking) {
      return;
    }

    setError("");
    const outgoingMessage: MessageModel = {
      message: question,
      sender: "You",
      direction: "outgoing",
      position: "single",
      sentTime: getSentTime(),
    };

    const nextMessages = [...messages, outgoingMessage];
    setMessages(nextMessages);
    setIsThinking(true);

    try {
      const response = await fetch("/api/digital-twin", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ messages: toApiMessages(nextMessages) }),
      });

      const payload = (await response.json()) as DigitalTwinResponse;
      if (!response.ok || !payload.answer) {
        throw new Error(
          payload.error ?? "Digital Twin could not answer right now.",
        );
      }

      const incomingMessage: MessageModel = {
        message: payload.answer,
        sender: "Digital Twin",
        direction: "incoming",
        position: "single",
        sentTime: getSentTime(),
      };

      setMessages((previous) => [...previous, incomingMessage]);
    } catch (requestError) {
      const errorMessage =
        requestError instanceof Error
          ? requestError.message
          : "An unexpected error occurred while reaching Digital Twin.";

      setError(errorMessage);
      setMessages((previous) => [
        ...previous,
        {
          message:
            "I hit a temporary issue reaching the model. Please try again in a moment.",
          sender: "Digital Twin",
          direction: "incoming",
          position: "single",
          sentTime: getSentTime(),
        },
      ]);
    } finally {
      setIsThinking(false);
    }
  };

  const handleSend = (
    innerHtml: string,
    textContent: string,
    innerText: string,
  ) => {
    const prompt = innerText?.trim() || textContent?.trim() || innerHtml.trim();
    void askDigitalTwin(prompt);
  };

  return (
    <div className="modern-twin-widget">
      <p className="modern-chat-helper">
        This assistant is tuned to Eitan&apos;s professional profile and works in
        real time with OpenRouter.
      </p>

      <div className="modern-quick-prompts">
        {quickPrompts.map((prompt) => (
          <button
            key={prompt}
            type="button"
            className="modern-prompt-chip"
            onClick={() => void askDigitalTwin(prompt)}
            disabled={isThinking}
          >
            {prompt}
          </button>
        ))}
      </div>

      <div className="modern-chat-frame">
        <MainContainer responsive>
          <ChatContainer>
            <ConversationHeader>
              <ConversationHeader.Content
                userName="Eitan Digital Twin"
                info="Live career Q&A via OpenRouter"
              />
            </ConversationHeader>

            <MessageList
              typingIndicator={
                isThinking ? (
                  <TypingIndicator content="Digital Twin is thinking..." />
                ) : undefined
              }
            >
              {messages.map((message, index) => (
                <Message key={`twin-message-${index}`} model={message} />
              ))}
            </MessageList>

            <MessageInput
              placeholder="Ask a question about Eitan's career..."
              attachButton={false}
              sendButton
              disabled={isThinking}
              onSend={handleSend}
            />
          </ChatContainer>
        </MainContainer>
      </div>

      <p className="modern-chat-error">{error || " "}</p>
    </div>
  );
}
