import React from "react";
import { GluestackUIProvider } from "@gluestack-ui/themed";
import { config } from "@gluestack-ui/config";

type Props = {
  children: React.ReactNode;
};

export function UIProvider({ children }: Props) {
  return <GluestackUIProvider config={config}>{children}</GluestackUIProvider>;
}
