"use client";

import React from "react";
import { Provider } from "react-redux";
import reduxStore from "@/app/redux";

// No PersistGate: the store holds only static site content (not persisted),
// and a gate would render nothing during static export, leaving empty HTML.
export default function ReduxProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  return <Provider store={reduxStore}>{children}</Provider>;
}
