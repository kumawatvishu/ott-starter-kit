import React from "react";
import { AppContext } from "./AppContext";

export function useProfiles(userId = 1) {
  const { appState } = React.useContext(AppContext);
  if (appState.profiles) {
    return appState.profiles.filter((profile) => profile.userId === userId);
  }
  return [];
}
