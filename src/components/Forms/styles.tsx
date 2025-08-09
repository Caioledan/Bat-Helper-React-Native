import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  logo: {
    display: "flex",
    marginTop: 10,
  },
  forms: {
    width: "100%",
    gap: 20,
    paddingHorizontal: 30,
    marginTop: 5,
  },
  input: {
    width: "100%",
    borderWidth: 1,
    borderRadius: 6,
  },
  inputGroup: {
    width: "100%",
  },
  button: {
    alignSelf: "center",
    display: "flex",
    textAlign: "center",
    backgroundColor: "#585858",
    color: "white",
    padding: 10,
    width: "40%",
    borderRadius: 8,
    fontSize: 20,
    marginTop: 10,
  },
  text: {
    fontSize: 16,
    fontWeight: "bold",
    marginBottom: 5,
  },
});