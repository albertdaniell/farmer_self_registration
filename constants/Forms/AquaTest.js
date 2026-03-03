import React, { useState } from 'react';
import { ScrollView, View, Text, TextInput, Button, StyleSheet, TouchableOpacity } from 'react-native';
import uuid from 'react-native-uuid';
import { AQUACULTURE_FORM } from './AquacultureForm';
// import { AQUACULTURE_FORM } from './AquacultureFormTest';

const AquacultureFormTest = () => {
  const [formData, setFormData] = useState(AQUACULTURE_FORM);

  // Function to update values in nested related questions
  const updateNestedValues = (sectionIndex, optionIndex, relatedIndex, value) => {
    setFormData(prevFormData =>
      prevFormData.map((section, sIdx) => {
        if (sIdx === sectionIndex) {
          return {
            ...section,
            options: section.options.map((option, oIdx) => {
              if (oIdx === optionIndex) {
                const updatedQuestions = option.questions.map((question, qIdx) => {
                  if (qIdx === relatedIndex) {
                    return { ...question, value };
                  }
                  return question;
                });
                return { ...option, questions: updatedQuestions };
              }
              return option;
            }),
          };
        }
        return section;
      })
    );
  };

  // Function to handle checkbox selection and add related questions
  const handleCheckboxChange = (sectionIndex, optionIndex, value, relatedQuestions) => {
    setFormData(prevFormData =>
      prevFormData.map((section, sIdx) => {
        if (sIdx === sectionIndex) {
          return {
            ...section,
            options: section.options.map((option, oIdx) => {
              if (oIdx === optionIndex) {
                // Toggle value in the option
                const updatedValue = option.value.includes(value)
                  ? option.value.filter(item => item !== value) // Remove if exists
                  : [...option.value, value]; // Add if not exists

                // Add related questions if value is added
                const updatedQuestions = !option.value.includes(value)
                  ? [...(option.questions || []), ...relatedQuestions]
                  : option.questions.filter(
                      question => !relatedQuestions.some(rq => rq.name === question.name)
                    ); // Remove related questions if unchecked

                return { ...option, value: updatedValue, questions: updatedQuestions };
              }
              return option;
            }),
          };
        }
        return section;
      })
    );
  };

  return (
    <ScrollView style={styles.container}>
      {formData.map((section, sectionIndex) => (
        <View key={sectionIndex} style={styles.section}>
          <Text style={styles.label}>{section.label}</Text>
          {section.options.map((option, optionIndex) => (
            <View key={optionIndex} style={styles.optionContainer}>
              <TouchableOpacity
                // value={option.value.includes(option.name)}
                onValueChange={() =>
                  handleCheckboxChange(
                    sectionIndex,
                    optionIndex,
                    option.name,
                    option.questions?.map(question => ({
                      ...question,
                      id: uuid.v4(), // Ensure unique IDs
                    })) || []
                  )
                }
              />
              <Text style={styles.optionText}>{option.name}</Text>
              {option.questions?.map((question, qIdx) => (
                <View key={qIdx} style={styles.relatedQuestionContainer}>
                  <Text style={styles.relatedLabel}>{question.label}</Text>
                  <TextInput
                    style={styles.input}
                    value={question.value}
                    onChangeText={text =>
                      updateNestedValues(sectionIndex, optionIndex, qIdx, text)
                    }
                  />
                </View>
              ))}
            </View>
          ))}
        </View>
      ))}
      <Button title="Submit" onPress={() => console.log(formData)} />
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 16,
    backgroundColor: '#f8f8f8',
  },
  section: {
    marginBottom: 24,
  },
  label: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  optionContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  optionText: {
    marginLeft: 8,
  },
  relatedQuestionContainer: {
    marginLeft: 32,
    marginTop: 8,
  },
  relatedLabel: {
    fontSize: 14,
    marginBottom: 4,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 4,
    padding: 8,
    fontSize: 14,
    backgroundColor: '#fff',
  },
});

export default AquacultureFormTest;
