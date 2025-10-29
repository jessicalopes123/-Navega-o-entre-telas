import{View,Text,Image,Button} from 'react-native';
import mascara from '../css/estilo';

export default function Home({navigation}){
  return(
      <View style={mascara.fundo}>
      <Button title="Galeria Fotos" 
      onPress={()=>navigation.navigate('GaleriaFotos')} color='#e1e'/>
      
      <Button title="Cadrastro de Cliente" 
      onPress={()=>navigation.navigate('cadcliente')}color='#e3e'/>
      
      <Button title="Contatos" 
      onPress={()=>navigation.navigate('Contatos')}color='#e8e'/>
      <Button title="Sobre" 
      onPress={()=>navigation.navigate('Sobre')}color='#0f0'/>
      <Button title="Historia" 
      onPress={()=>navigation.navigate('Historia')}color='#03e'/>
      <Button title="Vendas" 
      onPress={()=>navigation.navigate('Vendas')}color='#e5e'/>
  
  
  
  
  </View>
  )
}

