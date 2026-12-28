"use client";

import { createContext, useContext } from "react";
import { usePathname } from "next/navigation";
import { localizeHref, splitLocale } from "@/lib/i18n/locales.mjs";
import { SHELL_MESSAGES } from "@/lib/i18n/content/shell.mjs";

const MessagesContext = createContext({});

/** Gives the components of one page their translated text. */
export function TranslationProvider({ messages, children }) {
  return (
    <MessagesContext.Provider value={messages}>{children}</MessagesContext.Provider>
  );
}

/**
 * `t("English text")` returns the text in the page's language, or the English
 * text itself when it is not translated. `localHref` keeps links in the
 * visitor's language where the target page exists in it.
 */
export function useTranslation() {
  const { locale } = splitLocale(usePathname());
  const messages = useContext(MessagesContext);
  return {
    locale,
    messages,
    t: (english) =>
      messages.text?.[english] ?? SHELL_MESSAGES[locale]?.[english] ?? english,
    localHref: (href) => localizeHref(href, locale),
  };
}
