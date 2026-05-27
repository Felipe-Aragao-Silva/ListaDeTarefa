import { useState } from "react";
import {
  TouchableOpacity,
  View,
  StyleSheet,
  FlatList,
  Text,
  TextInput,
} from "react-native";

export default function TodoScreen({ navigation }) {
  //estado para armazenar o texto digitado no input
  const [task, setTask] = useState ('');

  // lista fixa
  const [TaskList, setTaskList] = useState ([
    { id: "1", text: "Estudar React Native", completed: false },
    { id: "2", text: "Academia às 18h", completed: true },
    { id: "3", text: "Ler um livro", completed: true },
  ]);

  //Adicionar nova tarefa
  const handleAddTask = () => {
    console.log(task)

    // remover espaços e verificar se o campo está vazio
    if(task.trim() === '') return

    //criar um novo objeto de tarefa
    const newTask = {
      //criar um ID unico baseado na data atual
      id: Date.now().toString(),
      //texto digitado pelo usuario
      text: task,
      //a tarefa inicia como nãao concluida
      completed: false
    };

    setTaskList([...TaskList, newTask]);

    setTask('');
  };
  
  // função para excluir tarefa
  const handleDeleteTask = (id) =>{
      console.log(id)

      //filtrar todas as tarefas diferentes do ID informado
      const filteredTask = TaskList.filter(item => item.id !== id) 

      //atualizar a lista
      setTaskList(filteredTask)
  };

  const handleToggleTask = (id, completed) => {
 
    console.log(id, completed);
    const updatedTasks = TaskList.map(item => {
      if (item.id === id) {
        return { ...item, completed: !completed }
      }
      return item;
    });
    setTaskList
    (updatedTasks);
  };
  
  // função apenas visual para redenrizar cada item
  const renderTodoItem = ({ item }) => (
    <View style={styles.taskContainer}>
      <TouchableOpacity style={styles.taskTextContainer} onPress={() => handleToggleTask(item.id, item.completed)}>
        <View style={[styles.circle, item.completed && styles.circleCompleted]}>
          {item.completed && <Text style={styles.checkMark}>✓</Text>}
          <Text style={styles.checkMark}></Text>
        </View>

        <Text
          style={[styles.taskText, item.completed && styles.taskTextCompleted]}
        >
          {item.text} 
        </Text>

      </TouchableOpacity>
      <TouchableOpacity style={styles.deleteButton} onPress={() => handleDeleteTask(item.id) }>
        <Text style={styles.deleteButtonText}>X</Text>
      </TouchableOpacity>
    </View>
  );
  return (
    <View style={styles.container}>
      <View style={styles.headerContainer}>
        <Text style={styles.title}>Minha Lista de Tarefas</Text>
        <Text style={styles.subtitle}>  {TaskList.filter((task) => !task.completed).length} tarefa pendente</Text>
      </View>
      <FlatList
        data={TaskList}
        renderItem={renderTodoItem}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContainer}
        //componente exive se a lista estiver vazia
        ListEmptyComponent={
          <Text style={styles.emptyText}>
            Nenhuma tarefa por aqui. Aproveite o dia!
          </Text>
        }
      />

      
      <View style={styles.inputContainer}>
        <TextInput
          style={styles.input}
          placeholder="Adicionar nova tarefa"
          placeholderTextColor="#999"
          //valor digitado
          value={task}

          //autualiza o estado ao digitar
          onChangeText={setTask}
        />
        <TouchableOpacity style={styles.addButton} onPress={handleAddTask}>
          <Text style={styles.addButtonText}>+</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  taskContainer: {
    backgroundColor: "#fff",
    padding: 16,
    borderRadius: 12,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 12,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 4,
    elevation: 2,
  },
  taskTextContainer: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
  },
  circle: {
    width: 24,
    height: 24,
    borderRadius: 11,
    borderWidth: 2,
    borderColor: "#0066cc",
    alignItems: "center",
    marginRight: 12,
  },
  circleCompleted: {
    backgroundColor: "#0066cc",
    borderColor: "#0066cc",
  },
  taskText: {
    fontSize: 16,
    color: "#1a1c1e",
    flex: 1,
  },
  taskTextCompleted: {
    textDecorationLine: "line-through",
    color: '#999',
  },
  container: {
    flex: 1,
    backgroundColor: "#f5f7fa",
    paddingTop: 60,
  },
  headerContainer: {
    marginBottom: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#1a1c1e",
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 14,
    color: "#6c727f",
    marginTop: 4,
  },
  checkMark: {
    color: "#ffffffff",
    fontSize: 12,
    fontWeight: "bold",
  },
  inputContainer: {
    position: "absolute",
    bottom: 34,
    left: 24,
    right: 24,
    flexDirection: "row",
    alignItems: "center",
  },
  input: {
    flex: 1,
    height: 52,
    backgroundColor: "#fff",
    borderRadius: 12,
    paddingHorizontal: 16,
    fontSize: 16,
    color: "#1a1c1e",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.04,
    shadowRadius: 4,
    elevation: 4,
  },
  addButton: {
    width: 52,
    height: 52,
    backgroundColor: "#0066cc",
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 6,
    elevation: 4,
  },
  addButtonText: {
    color: "#fff",
    fontSize: 24,
    fontWeight: "300",
  },

  emptyText:{
    textAlign:'center',
    color:'#6c727f',
    marginTop:40,
    fontSize:16,
  }
});
