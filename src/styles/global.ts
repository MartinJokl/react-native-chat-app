import { StyleSheet } from "react-native";


export const colors = {
  bgLight: 'hsl(0, 0%, 14%)',
  bg: 'hsl(0, 0%, 8%)',
  bgDark: 'hsl(0, 0%, 0%)',

  text: 'hsl(0, 0%, 95%)',
  mutedText: 'hsl(0, 0%, 60%)',

  border: 'hsl(0, 0%, 40%)',
}

export const globalStyles = StyleSheet.create({
  container: {
    backgroundColor: colors.bg,
    borderColor: colors.border,
    borderWidth: 1,
    borderRadius: 8,
    padding: 8,
  },
  title: {
    fontSize: 28,
    margin: 4,
    fontWeight: 'bold',
    color: colors.text,
    textAlign: 'center'
  },
  subTitle: {
    fontSize: 22,
    margin: 4,
    fontWeight: 'bold',
    color: colors.text,
    textAlign: 'center'
  },
  text: {
    fontSize: 18,
    color: colors.mutedText,
  },
});