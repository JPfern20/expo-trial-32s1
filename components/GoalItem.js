import { View, Text, StyleSheet } from 'react-native';

function GoalItem(props) {
  return (
    <View style={styles.goalItem}>
      <Text style={styles.goalText}>{props.text}</Text>
    </View>
  );
}

export default GoalItem;

const styles = StyleSheet.create({
  goalItem: {
    marginVertical: 8,
    padding: 12,
    backgroundColor: '#4682b4',
    borderRadius: 6,
  },
  goalText: {
    color: '#fff',
    fontSize: 16,
  },
});
