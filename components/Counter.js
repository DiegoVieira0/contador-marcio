import { Text, StyleSheet } from 'react-native';
import PropTypes from 'prop-types';

export default function Counter({ value }) {
  return (
    <Text style={styles.counter}>
      {String(value).padStart(2, '0')}/10
    </Text>
  );
}

Counter.propTypes = {
  value: PropTypes.number.isRequired,
};

const styles = StyleSheet.create({
  counter: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#4B3621',
  },
});