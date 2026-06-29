// "use client";
// import { createContext, useContext, useState, ReactNode } from "react";

// const SetupContext = createContext({
//   activeTab: "home",
//   setActiveTab: (_: string) => {},
// });

// export function SetupProvider({ children }: { children: ReactNode }) {
//   const [activeTab, setActiveTab] = useState("home");

//   return (
//     <SetupContext.Provider value={{ activeTab, setActiveTab }}>
//       {children}
//     </SetupContext.Provider>
//   );
// }

// // Custom hook to use the setup state anywhere
// export const useSetup = () => useContext(SetupContext);
