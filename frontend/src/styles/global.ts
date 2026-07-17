import { StyleSheet } from "react-native";


export const colors = {
  bgLight: 'hsl(0, 0%, 14%)',
  bg: 'hsl(0, 0%, 8%)',
  bgDark: 'hsl(0, 0%, 0%)',

  modalBackdrop: 'hsla(0, 0%, 0%, 0.6)',

  text: 'hsl(0, 0%, 95%)',
  mutedText: 'hsl(0, 0%, 60%)',

  border: 'hsl(0, 0%, 40%)',

  primary: 'hsl(56, 100%, 60%)',

  success: 'hsl(114, 100%, 60%)',
  error: 'hsl(5, 100%, 63%)'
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
    fontSize: 22,
    margin: 4,
    fontWeight: 'bold',
    color: colors.text,
    textAlign: 'center'
  },
  subTitle: {
    fontSize: 18,
    margin: 4,
    color: colors.text,
    textAlign: 'center'
  },
  text: {
    fontSize: 18,
    color: colors.mutedText,
  },
  centeredText: {
    fontSize: 18,
    color: colors.mutedText,
    textAlign: 'center'
  },
  input: {
    backgroundColor: colors.bg,
    color: colors.text,
    borderColor: colors.border,
    borderWidth: 1,
    borderRadius: 8,
    fontSize: 18,
    marginBottom: 12,
    alignContent: 'center'
  },
  primaryButton: {
    backgroundColor: colors.primary,
    padding: 6,
    marginVertical: 8,
    borderRadius: 8,
  },
  secondaryButton: {
    backgroundColor: colors.mutedText,
    padding: 6,
    marginVertical: 8,
    borderRadius: 8,
  },
  dangerButton: {
    backgroundColor: colors.error,
    padding: 6,
    marginVertical: 8,
    borderRadius: 8,
  },
  buttonText: {
    fontSize: 18,
    textAlign: 'center'
  },
  formContainer: {
    paddingHorizontal: 8,
  },
  feedbackText: {
    fontSize: 18,
    textAlign: 'center'
  },
  link: {
    fontSize: 18,
    color: colors.mutedText,
    textDecorationLine: 'underline',
  },
  horizontalWrapper: {
    display: 'flex',
    flexDirection: 'row',
    gap: 8,
    alignItems: 'center',
    justifyContent: 'space-between'
  },
  grow: {
    flexGrow: 1
  },
  modalContainer: {
    backgroundColor: colors.bg,
    borderColor: colors.border,
    borderWidth: 1,
    borderRadius: 8,
    marginVertical: 'auto',
    marginHorizontal: 16,
    padding: 16,
  }
});