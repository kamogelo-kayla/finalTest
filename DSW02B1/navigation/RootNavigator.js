import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useAuth } from "../context/AuthContext";
import AuthNavigator from "./AuthNavigator";
import AppNavigator from "./AppNavigator";
import OnboardingScreen from "../screens/Onboarding";

export default function RootNavigator() {
  const { user, loading } = useAuth();
  const [first, setFirst] = React.useState(true);

  React.useEffect(() => {
    (async () => {
      const seen = await AsyncStorage.getItem("onboarded");
      setFirst(seen !== "true");
    })();
  }, []);

  if (loading) return null; // splash screen omitted for brevity

  return (
    <NavigationContainer>
      {first ? (
        <OnboardingScreen setFirst={setFirst} />
      ) : !user ? (
        <AuthNavigator />
      ) : (
        <AppNavigator />
      )}
    </NavigationContainer>
  );
}
