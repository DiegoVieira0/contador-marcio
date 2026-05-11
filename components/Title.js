import { Text, StyleSheet } from 'react-native';
import PropTypes from 'prop-types';

export default function Title({ completed }) {
  return (
    <Text style={styles.title}>
      {completed
        ? 'Parabéns, você atingiu o limite!'
        : 'Olá, Márcio e alunos! Um prazer te ver aqui!'}
    </Text>
  );
}

Title.propTypes = {
  completed: PropTypes.bool.isRequired,
};

const styles = StyleSheet.create({
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#4B3621',
    textAlign: 'center',
    marginBottom: 15,
  },
});