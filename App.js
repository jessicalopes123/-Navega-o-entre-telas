// navegabilidade igual o A do html
import {NavigationContainer} from
'@react-navigation/native';
//caminho  ou ação para fazer ligamento
import {createNativeStackNavigator} from
'@react-navigation/native-stack';

import Home from './janelas/home';
import Contatos from './janelas/contatos';
import GaleriaFotos from './janelas/galeriaFotos';
import Cadcliente from './janelas/cadcliente';
import Sobre from './janelas/sobre';
import Historia from './janelas/historia';
import Vendas from './janelas/vendas';




const Telas = createNativeStackNavigator();

export default function App(){
  return(
    <NavigationContainer>
    <Telas.Navigator initialRouteName="Home">
     <Telas.Screen name="Home" component={Home}/>
     <Telas.Screen name="Contatos" component={Contatos}/>
     <Telas.Screen name="GaleriaFotos" component={GaleriaFotos}/>
     <Telas.Screen name="cadcliente" component={Cadcliente}/>
     <Telas.Screen name="Sobre" component={Sobre}/>
     <Telas.Screen name="Historia" component={Historia}/>
     <Telas.Screen name="Vendas" component={Vendas}/>
     </Telas.Navigator> 
    </NavigationContainer>
  )
}