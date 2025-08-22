import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import Login from "./src/pages/Login";
import MenuDrawer from "./src/pages/MenuDrawer";
import CadContas from "./src/pages/CadContas";
import { corSecundaria } from "./src/styles/Estilos";
import Categorias from "./src/pages/Categorias"


const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        screenOptions={{
          headerStyle: {
            backgroundColor: corSecundaria,
            elevation: 4,
          },
          headerTintColor: "#fff",
        }}
      >
        <Stack.Screen
          options={{ headerShown: false }}
          name="Login"
          component={Login}
        />
        <Stack.Screen
          name="MenuPrincipal"
          component={MenuDrawer}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          options={{ title: "Cadastro de Contas" }}
          name="CadContas"
          component={CadContas}
        />
        <Stack.Screen
          options={{ title: "Cadastro de Contas" }}
          name="Categorias"
          component={Categorias}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
