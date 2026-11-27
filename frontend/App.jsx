import React, { useState } from "react";
import WelcomeScreen from "./components/WelcomeScreen";
import CountySelector from "./components/CountySelector";
import ClanSelector from "./components/ClanSelector";
import ClanDetails from "./components/ClanDetails";
import DonateScreen from "./components/DonateScreen";
import CommentScreen from "./components/CommentScreen";

export default function App() {
  const [screen, setScreen] = useState("welcome");
  const [selectedCounty, setSelectedCounty] = useState(null);
  const [selectedClanData, setSelectedClanData] = useState(null);

  const renderScreen = () => {
    switch (screen) {
      case "welcome":
        return (
          <WelcomeScreen
            onSelectOption={(opt) => {
              if (opt === "clan") setScreen("county");
              else if (opt === "donate") setScreen("donate");
              else if (opt === "comment") setScreen("comment");
            }}
          />
        );

      case "county":
        return (
          <CountySelector
            onSelectCounty={(county) => {
              setSelectedCounty(county);
              setScreen("clan");
            }}
            onBack={() => setScreen("welcome")}
          />
        );

      case "clan":
        return (
          <ClanSelector
            county={selectedCounty}
            onSelectClan={(clan) => {
              setSelectedClanData(clan);
              setScreen("details");
            }}
            onBack={() => setScreen("county")}
          />
        );

      case "details":
        return (
          <ClanDetails
            clan={selectedClanData?.name}
            county={selectedCounty}
            description={selectedClanData?.description}
            onBack={() => setScreen("clan")}
          />
        );

      case "donate":
        return (
          <DonateScreen
            onBack={() => setScreen("welcome")}
          />
        );

      case "comment":
        return (
          <CommentScreen
            onBack={() => setScreen("welcome")}
          />
        );

      default:
        return (
          <WelcomeScreen
            onSelectOption={() => {}}
          />
        );
    }
  };

  return <div>{renderScreen()}</div>;
}