import { useState } from 'react';
import { StyleSheet, Text, View, ScrollView, FlatList, Switch } from 'react-native';
import GoalInput from './components/GoalInput';
import GoalItem from './components/GoalItem';

export default function App() {
  const [courseGoals, setCourseGoals] = useState([]);
  const [useFlatList, setUseFlatList] = useState(true); 
  function addGoalHandler(enteredGoalText) {
    setCourseGoals((currentCourseGoals) => [
      ...currentCourseGoals,
      { text: enteredGoalText, key: Math.random().toString() },
    ]);
  }

  return (
    <View style={styles.appContainer}>
      <Text style={styles.header}>Notes</Text>
      
      
      <GoalInput onAddGoal={addGoalHandler} />

      
      <View style={styles.switchContainer}>
        <Text style={styles.switchLabel}>
          {useFlatList ? "Experimental: FlatList Mode" : "Experimental: ScrollView Mode"}
        </Text>
        <Switch
          value={useFlatList}
          onValueChange={(newValue) => setUseFlatList(newValue)}
          thumbColor={useFlatList ? "#4682b4" : "#ccc"}
          trackColor={{ true: "#87cefa", false: "#d3d3d3" }}
        />
      </View>

      
      <View style={styles.goalsContainer}>
        {useFlatList ? (
          <FlatList
            data={courseGoals}
            renderItem={(itemData) => (
              <GoalItem text={itemData.item.text} />
            )}
          />
        ) : (
          <ScrollView>
            {courseGoals.map((goal) => (
              <GoalItem key={goal.key} text={goal.text} />
            ))}
          </ScrollView>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  appContainer: {
    flex: 1,
    paddingTop: 50,
    paddingHorizontal: 16,
    backgroundColor: '#f0f8ff',
  },
  header: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
    color: '#333',
  },
  switchContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 15,
  },
  switchLabel: {
    fontSize: 16,
    marginRight: 10,
    color: '#333',
  },
  goalsContainer: {
    flex: 5,
    marginTop: 10,
  },
});
