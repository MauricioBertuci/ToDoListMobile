import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
// npx expo install @react-navigation/bottom-tabs
// import { Main } from "./Main";
import  Tarefas  from './Terefas';
import  TarefasCompletas  from './TarefasCompletas';
import { Ionicons } from "@expo/vector-icons"
import Main from './Main';

const Tabs = createBottomTabNavigator();

export function Routes(){
    return(
        <Tabs.Navigator>
{/* Adicionar Tarefas */}
            <Tabs.Screen
            name="main"
            component={Main}
            options={{
                tabBarShowLabel: false, //oculta o nome da pagina
                headerShown: false, //Oculta cabeçalho
                tabBarIcon:({focused, size, color}) => {
                    if(focused){
                        return <Ionicons name="home" size={size} color={color}></Ionicons>
                    }
                    return(
                        <Ionicons name="home-outline" size={size} color={color}></Ionicons>
                    )
                },
            }}
            >
            </Tabs.Screen>

{/* Tarefas */}
            <Tabs.Screen
            name='tarefas'
            component={Tarefas}
            options={{
                tabBarShowLabel: false,
                headerShown:false,
                tabBarIcon:({focused,size,color}) => {
                    if(focused){
                        return <Ionicons name="lock-open" size={size} color={color}></Ionicons>
                    }
                    return(
                        <Ionicons name="lock-closed-outline" size={size} color={color}></Ionicons>
                    )
                }
            }}
            ></Tabs.Screen>

{/* Tarefas Completas */}
            <Tabs.Screen
            name='tarefasCompletas'
            component={TarefasCompletas}
            options={{
                tabBarShowLabel: false,
                headerShown:false,
                tabBarIcon:({focused,size,color}) => {
                    if(focused){
                        return <Ionicons name="lock-open" size={size} color={color}></Ionicons>
                    }
                    return(
                        <Ionicons name="lock-closed-outline" size={size} color={color}></Ionicons>
                    )
                }
            }}
            ></Tabs.Screen> 

        </Tabs.Navigator>
    )
}