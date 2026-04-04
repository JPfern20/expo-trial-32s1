import { useState } from 'react';
import { View, TextInput, Button, StyleSheet } from 'react-native';

function GoalInput(props) {
  const [enteredGoalText, setEnteredText] = useState('');

  function textInputHandler(enteredText) {
    setEnteredText(enteredText);
  }

  function addGoalHandler() {
    props.onAddGoal(enteredGoalText);
    setEnteredText(''); // reset input field
  }

  return (
    <View style={styles.inputContainer}>
      <TextInput
        placeholder="What's on your mind?"
        style={styles.textInput}
        onChangeText={textInputHandler}
        value={enteredGoalText}
      />
      <Button title="Save Note" onPress={addGoalHandler} color={'#3f7579'} />
    </View>
  );
}

export default GoalInput;

const styles = StyleSheet.create({
  inputContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 24,
    borderBottomWidth: 1,
    borderBottomColor: '#cccccc',
    paddingBottom: 24,
  },
  textInput: {
    borderWidth: 1,
    borderColor: '#cccccc',
    width: '70%',
    marginRight: 8,
    padding: 13,
    backgroundColor: '#fff',
    borderRadius: 6,
  },
});
