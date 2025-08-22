import { createDrawerNavigator } from "@react-navigation/drawer";
import { AntDesign, MaterialIcons } from "@expo/vector-icons";
import { corSecundaria } from "../styles/Estilos";

import Principal from "./Principal";
import Contas from "./Contas";
import Categorias from "./Categorias";

const Drawer = createDrawerNavigator();

export default function MenuDrawer() {
  return (
    <Drawer.Navigator
      screenOptions={{
        headerStyle: {
          backgroundColor: corSecundaria,
          elevation: 4,
          
        },
        headerTintColor: "#fff",
      }}
    >
      <Drawer.Screen
        name="Principal"
        component={Principal}
        options={{
          title: "Principal",
          drawerIcon: ({ size, color }) => (
            <AntDesign name="home" size={size} color={color} />
          ),
        }}
      />
      <Drawer.Screen name="Contas" component={Contas}
      options={{
          title: "Contas",
          drawerIcon: ({ size, color }) => (
            <MaterialIcons name="account-circle" size={size} color={color} />
          ),
        }}
      />
      <Drawer.Screen name="Categorias" component={Categorias}
      options={{
          title: "Categorias",
          drawerIcon: ({ size, color }) => (
            <MaterialIcons name="category" size={size} color={color} />
          ),
        }}
      />
    </Drawer.Navigator>
  );
}
