import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, Image, TouchableOpacity, ScrollView } from 'react-native';

import Logo from './assets/Productos/a.jpg'
import Header from './assets/Productos/a.jpg'

export default function App() {
  return (
    <ScrollView contentContainerStyle={styles.container}>

      
      <Image
        source={Header}
        style={styles.headerImage}
      />

      <View style={styles.tarjetas}>
        <Text style={styles.Titulo}>Producto1</Text>

        <Image
          source={Logo}
          style={styles.ImgProducto}
        />

        <TouchableOpacity
          style={styles.Boton}
          onPress={() => { alert('Prado Bañate') }}
        >
          <Text style={styles.subtitulo}>Agregar al Carrito</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.tarjetas}>
        <Text style={styles.Titulo}>Producto1</Text>

        <Image
          source={Logo}
          style={styles.ImgProducto}
        />

        <TouchableOpacity
          style={styles.Boton}
          onPress={() => { alert('Prado Bañate') }}
        >
          <Text style={styles.subtitulo}>Agregar al Carrito</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.tarjetas}>
        <Text style={styles.Titulo}>Producto1</Text>

        <Image
          source={Logo}
          style={styles.ImgProducto}
        />

        <TouchableOpacity
          style={styles.Boton}
          onPress={() => { alert('Prado Bañate') }}
        >
          <Text style={styles.subtitulo}>Agregar al Carrito</Text>
        </TouchableOpacity>
      </View>

      
      <View style={styles.footer}>
        <Text style={styles.footerText}>
          © 2026 Mi Tienda - Todos los derechos reservados
        </Text>
      </View>

      <StatusBar style="auto" />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 5,
  },

  headerImage: {
    width: '100%',
    height: 200,
    resizeMode: 'cover',
    marginBottom: 20,
  },

  ImgProducto: {
    width: 250,
    height: 250,
    resizeMode: 'contain',
  },

  Titulo: {
    textAlign: 'center',
    fontSize: 30,
    margin: 10,
    color: '#304080',
    fontWeight: 'bold',
  },

  Boton: {
    padding: 15,
    borderRadius: 10,
    backgroundColor: '#384090',
    width: 180,
    marginTop: 10,
  },

  subtitulo: {
    textAlign: 'center',
    color: '#fff',
  },

  footer: {
    width: '100%',
    backgroundColor: '#304080',
    paddingVertical: 20,
    marginTop: 30,
    alignItems: 'center',
  },

  footerText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});