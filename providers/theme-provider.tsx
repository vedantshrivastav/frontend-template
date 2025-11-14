"use-client";
import {
  ThemeProviderProps,
  ThemeProvider as NextThemeProvider,
} from "next-themes";
import React from "react";

export const ThemeProvider = ({ children, ...props }: ThemeProviderProps) => {
  return <NextThemeProvider {...props}>{children}</NextThemeProvider>;
};
