import { StatusBar } from 'expo-status-bar';
import { View, Text, StyleSheet } from 'react-native';

export default function App() {

  const nombreUsuario ='Stefany';

  const Saludo = (nombre: string) =>{
    return `¡Hola, ${nombre}! Bienvenido a la aplicación.`;
  };

 const edad =20;

 const mensajeEdad= edad >= 18
 ? 'Mayor de edad'
 :'Menor de edad';

 const tareas = [
  { id: 1, nombre: 'Estudiar Contabilidad Gerencial'},
  { id: 2, nombre: 'Practicar JavaScript'},
  { id: 3, nombre: 'Hacer la tarea de Programacion Movil'},
  { id: 4, nombre: 'Entregar el proyecto de Ingles'}
 ];

 return(
  <View style={styles.container}>

  <Text  style={styles.titulo}>
    Ejercicios de Fundamentos
    </Text>

<View style={styles.seccion}>
        <Text style={styles.subtitulo}>
           
        </Text>

        <Text style={styles.texto}>
          Nombre del usuario: {nombreUsuario}
        </Text>

        <Text style={styles.saludo}>
          {Saludo(nombreUsuario)}
        </Text>
      </View>


      <View style={styles.seccion}>
        <Text style={styles.subtitulo}>
            
        </Text>

        <Text style={styles.texto}>
          Edad: {edad}
        </Text>

        <Text style={styles.condicion}>
          {mensajeEdad}
        </Text>
      </View>

       <View style={styles.seccion}>
        <Text style={styles.subtitulo}>
          Lista
        </Text>

         {tareas.map((tarea) => (
          <Text key={tarea.id} style={styles.tarea}>
             {tarea.nombre}
          </Text>
        ))}
      </View>

    </View>

      ); 
  }
  const styles = StyleSheet.create({

    container: {
    flex: 1,
    backgroundColor: '#f5a484',
    padding: 25,
    paddingTop: 60,
  },
  titulo: {
    fontSize: 26,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 30,
  },
  seccion: {
    backgroundColor: 'white',
    padding: 20,
    marginBottom: 20,
    borderRadius: 10,
  },
  subtitulo: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 15,
  },
  texto: {
    fontSize: 17,
    marginBottom: 10,
  },
  saludo: {
    fontSize: 17,
    marginBottom: 5,
  },
  condicion: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  tarea: {
    fontSize: 17,
    marginBottom: 8,
  },
});