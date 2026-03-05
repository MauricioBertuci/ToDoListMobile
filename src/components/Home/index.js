import { NavigationContainer } from "@react-navigation/native";
// npx expo install @react-navigation/native react-native-screens react-native-safe-area-context
import { Routes } from "../routes";


export default function Home() {

    return (
        <NavigationContainer>
            <Routes></Routes>
        </NavigationContainer>
    )
}