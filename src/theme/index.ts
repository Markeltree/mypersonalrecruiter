"use client";

import { createTheme, type MantineColorsTuple } from "@mantine/core";

const brand: MantineColorsTuple = [
  "#eef3fb",
  "#d9e2f2",
  "#afc2e6",
  "#83a0da",
  "#5e83cf",
  "#4671c9",
  "#3967c7",
  "#2b57b0",
  "#224d9e",
  "#12305f",
];

const accent: MantineColorsTuple = [
  "#e5fbf7",
  "#d4f3ec",
  "#abe5d8",
  "#7ed6c3",
  "#59c9b1",
  "#41c1a6",
  "#32bda1",
  "#21a68c",
  "#11947c",
  "#00806a",
];

export const theme = createTheme({
  primaryColor: "brand",
  primaryShade: { light: 7, dark: 5 },
  colors: { brand, accent },
  fontFamily: "var(--font-inter), -apple-system, BlinkMacSystemFont, Segoe UI, sans-serif",
  headings: {
    fontFamily: "var(--font-serif), Georgia, serif",
    fontWeight: "600",
  },
  defaultRadius: "md",
  cursorType: "pointer",
  components: {
    Card: { defaultProps: { withBorder: true, radius: "lg", padding: "lg" } },
    Paper: { defaultProps: { radius: "lg" } },
    Button: { defaultProps: { radius: "md" } },
    Badge: { defaultProps: { radius: "sm", variant: "light" } },
  },
});
