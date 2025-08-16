import React from "react";
import { StatusBar } from "expo-status-bar";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import { QueryProvider } from "./src/providers/QueryProvider";
import { UIProvider } from "./src/providers/UIProvider";
import ListScreen from "./src/screens/ListScreen";

export default function App() {
  return (
    <SafeAreaProvider>
      <QueryProvider>
        <UIProvider>
          <SafeAreaView style={{ flex: 1 }}>
            <StatusBar style="dark" />
            <ListScreen />
          </SafeAreaView>
        </UIProvider>
      </QueryProvider>
    </SafeAreaProvider>
  );
}
