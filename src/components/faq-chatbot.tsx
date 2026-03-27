"use client";

import { FormEvent, useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  ExternalLink,
  MessageCircleQuestion,
  Search,
  SendHorizonal,
  X,
} from "lucide-react";
import { cn } from "@/lib/utils";
import {
  getFaqByQuestion,
  getSuggestedQuestions,
  searchFaqs,
  type FAQSearchResult,
} from "@/lib/faq";

type ChatMessage = {
  id: string;
  role: "assistant" | "user";
  text: string;
  results?: FAQSearchResult[];
  suggestions?: string[];
};

const initialSuggestions = getSuggestedQuestions(4);

const initialMessage: ChatMessage = {
  id: "assistant-welcome",
  role: "assistant",
  text: "Welcome to the BOCRA FAQ assistant. I can only answer from official BOCRA FAQ content stored locally on this site.",
  suggestions: initialSuggestions,
};

function SourceLink({ href }: { href: string }) {
  return (
    <Link
      href={href}
      target="_blank"
      rel="noreferrer"
      className="inline-flex items-center gap-1 text-xs font-medium text-blue-700 transition-colors hover:text-blue-900"
    >
      Source page
      <ExternalLink className="h-3.5 w-3.5" />
    </Link>
  );
}

function ResultCard({ result }: { result: FAQSearchResult }) {
  return (
    <article className="rounded-2xl border border-blue-100 bg-white/95 p-4 shadow-sm">
      <div className="mb-2 flex items-center justify-between gap-3">
        <span className="rounded-full bg-blue-50 px-2.5 py-1 text-[0.65rem] font-semibold uppercase tracking-[0.18em] text-blue-700">
          {result.category}
        </span>
        <SourceLink href={result.sourceUrl} />
      </div>
      <h4 className="text-sm font-semibold text-slate-900">{result.question}</h4>
      <p className="mt-2 text-sm leading-6 text-slate-600">{result.answer}</p>
      {result.relatedQuestions?.length ? (
        <p className="mt-3 text-xs text-slate-500">
          Related: {result.relatedQuestions.slice(0, 2).join(" ")}
        </p>
      ) : null}
    </article>
  );
}

function SuggestionButton({
  question,
  onSelect,
}: {
  question: string;
  onSelect: (question: string) => void;
}) {
  return (
    <button
      type="button"
      onClick={() => onSelect(question)}
      className="rounded-full border border-blue-200 bg-white px-3 py-2 text-left text-xs font-medium text-slate-700 transition hover:border-blue-300 hover:bg-blue-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2"
    >
      {question}
    </button>
  );
}

export function FAQChatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [messages, setMessages] = useState<ChatMessage[]>([initialMessage]);
  const launcherRef = useRef<HTMLButtonElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const messagesRef = useRef<HTMLDivElement>(null);
  const messageCountRef = useRef(1);

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const focusFrame = window.requestAnimationFrame(() => {
      inputRef.current?.focus();
    });

    return () => window.cancelAnimationFrame(focusFrame);
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const messagesContainer = messagesRef.current;

    if (!messagesContainer) {
      return;
    }

    messagesContainer.scrollTo({
      top: messagesContainer.scrollHeight,
      behavior: "smooth",
    });
  }, [isOpen, messages]);

  function createMessageId(prefix: string) {
    messageCountRef.current += 1;
    return `${prefix}-${messageCountRef.current}`;
  }

  function closePanel() {
    setIsOpen(false);
    launcherRef.current?.focus();
  }

  function answerQuestion(rawQuestion: string) {
    const nextQuestion = rawQuestion.trim();

    if (!nextQuestion) {
      return;
    }

    const directMatch = getFaqByQuestion(nextQuestion);
    const results = directMatch ? [directMatch].map((item) => ({
      ...item,
      score: 999,
      matchedTerms: [],
    })) : searchFaqs(nextQuestion);

    const nextMessages: ChatMessage[] = [
      {
        id: createMessageId("user"),
        role: "user",
        text: nextQuestion,
      },
    ];

    if (results.length > 0) {
      const relatedPrompts = results
        .flatMap((result) => result.relatedQuestions ?? [])
        .slice(0, 3);

      nextMessages.push({
        id: createMessageId("assistant"),
        role: "assistant",
        text:
          results.length === 1
            ? "I found the closest official BOCRA answer below."
            : "Here are the closest official BOCRA FAQ matches I found.",
        results,
        suggestions: relatedPrompts.length > 0 ? relatedPrompts : undefined,
      });
    } else {
      nextMessages.push({
        id: createMessageId("assistant"),
        role: "assistant",
        text:
          "I could not find a confident match in the local BOCRA FAQ data. Try one of these questions instead.",
        suggestions: getSuggestedQuestions(4),
      });
    }

    setMessages((currentMessages) => [...currentMessages, ...nextMessages]);
    setQuery("");
    window.requestAnimationFrame(() => {
      inputRef.current?.focus();
    });
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    answerQuestion(query);
  }

  return (
    <div
      className="pointer-events-none fixed inset-x-3 bottom-3 z-50 sm:inset-x-auto sm:right-6 sm:bottom-6"
      onKeyDown={(event) => {
        if (event.key === "Escape" && isOpen) {
          closePanel();
        }
      }}
    >
      <div className="pointer-events-auto flex flex-col items-end gap-3">
        {isOpen ? (
          <section
            id="bocra-faq-chatbot"
            role="dialog"
            aria-labelledby="bocra-faq-chatbot-title"
            aria-describedby="bocra-faq-chatbot-description"
            className="flex h-[min(78vh,42rem)] w-full max-w-[24rem] flex-col overflow-hidden rounded-[1.75rem] border border-blue-100 bg-white shadow-[0_24px_80px_rgba(15,23,42,0.18)] backdrop-blur sm:w-[24rem]"
          >
            <div className="border-b border-blue-100 bg-gradient-to-br from-blue-950 via-blue-900 to-blue-700 px-5 py-4 text-white">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-[0.7rem] font-semibold uppercase tracking-[0.22em] text-blue-200">
                    BOCRA Support
                  </p>
                  <h2
                    id="bocra-faq-chatbot-title"
                    className="mt-1 text-lg font-semibold"
                  >
                    FAQ Assistant
                  </h2>
                  <p
                    id="bocra-faq-chatbot-description"
                    className="mt-1 text-sm text-blue-100"
                  >
                    Deterministic answers from official BOCRA FAQ content only.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={closePanel}
                  className="rounded-full border border-white/15 bg-white/10 p-2 text-white transition hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-blue-900"
                  aria-label="Close FAQ assistant"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div
              ref={messagesRef}
              className="flex-1 overflow-y-auto bg-[radial-gradient(circle_at_top,_rgba(219,234,254,0.65),_transparent_48%),linear-gradient(180deg,_#f8fbff_0%,_#ffffff_36%,_#f8fafc_100%)] px-4 py-4"
            >
              <div aria-live="polite" className="space-y-4">
                {messages.map((message) => (
                  <div
                    key={message.id}
                    className={cn(
                      "flex",
                      message.role === "user" ? "justify-end" : "justify-start"
                    )}
                  >
                    <div
                      className={cn(
                        "max-w-[90%] rounded-3xl px-4 py-3 shadow-sm",
                        message.role === "user"
                          ? "rounded-br-md bg-blue-900 text-white"
                          : "rounded-bl-md border border-slate-200 bg-white text-slate-800"
                      )}
                    >
                      <p className="text-sm leading-6">{message.text}</p>

                      {message.results?.length ? (
                        <div className="mt-3 space-y-3">
                          {message.results.map((result) => (
                            <ResultCard key={result.id} result={result} />
                          ))}
                        </div>
                      ) : null}

                      {message.suggestions?.length ? (
                        <div className="mt-3 flex flex-wrap gap-2">
                          {message.suggestions.map((suggestion) => (
                            <SuggestionButton
                              key={`${message.id}-${suggestion}`}
                              question={suggestion}
                              onSelect={answerQuestion}
                            />
                          ))}
                        </div>
                      ) : null}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <form
              onSubmit={handleSubmit}
              className="border-t border-slate-200 bg-white px-4 py-4"
            >
              <label htmlFor="bocra-faq-input" className="sr-only">
                Ask a BOCRA FAQ question
              </label>
              <div className="flex items-center gap-2 rounded-2xl border border-slate-200 bg-slate-50 px-3 py-2 focus-within:border-blue-400 focus-within:bg-white focus-within:ring-2 focus-within:ring-blue-100">
                <Search className="h-4 w-4 shrink-0 text-slate-400" />
                <input
                  ref={inputRef}
                  id="bocra-faq-input"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="Ask about complaints, type approval, rights..."
                  className="h-10 flex-1 bg-transparent text-sm text-slate-800 outline-none placeholder:text-slate-400"
                />
                <button
                  type="submit"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-blue-900 text-white transition hover:bg-blue-800 disabled:cursor-not-allowed disabled:bg-slate-300"
                  disabled={!query.trim()}
                  aria-label="Send question"
                >
                  <SendHorizonal className="h-4 w-4" />
                </button>
              </div>
              <p className="mt-2 text-xs leading-5 text-slate-500">
                Answers come from local BOCRA FAQ data and include source links when available.
              </p>
            </form>
          </section>
        ) : null}

        <button
          ref={launcherRef}
          type="button"
          aria-expanded={isOpen}
          aria-controls="bocra-faq-chatbot"
          onClick={() => setIsOpen((currentState) => !currentState)}
          className="group inline-flex items-center gap-3 rounded-full border border-blue-200 bg-white px-4 py-3 text-sm font-semibold text-slate-900 shadow-[0_14px_40px_rgba(15,23,42,0.15)] transition hover:-translate-y-0.5 hover:border-blue-300 hover:shadow-[0_18px_50px_rgba(15,23,42,0.22)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2"
        >
          <span className="flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-blue-950 via-blue-800 to-cyan-600 text-white shadow-inner">
            <MessageCircleQuestion className="h-5 w-5" />
          </span>
          <span className="flex flex-col items-start pr-1">
            <span>Ask BOCRA</span>
            <span className="text-xs font-medium text-slate-500">
              Official FAQ answers
            </span>
          </span>
          <ArrowUpRight className="h-4 w-4 text-slate-400 transition group-hover:text-blue-700" />
        </button>
      </div>
    </div>
  );
}
