import { StyleSheet } from "react-native";

// Base UI palette — deep indigo-charcoal, not generic navy.
export const colors = {
  background: "#121319",
  header: "#191b24",
  surface: "#1e2029",
  primary: "#6c63ff", // electric indigo — used for CTAs, active states, progress
  text: "#f2f1f7",
  textSecondary: "#8b899c",
  success: "#4ade80", // correct answer feedback
  alert: "#ff5c5c", // wrong answer feedback
  border: "#2a2d3a",
};

// Topic accent colors — pulled straight from each technology's real
// brand identity, so a "CSS" badge actually looks like CSS, etc.
// Use these for topic tags, chips, and per-topic progress bars.
export const topicColors = {
  css: "#2965f1", // CSS official blue
  html: "#e34c26", // HTML5 official orange
  javascript: "#f0db4f", // JS official yellow (pair with dark text, not on its own)
  git: "#f05033", // Git official orange-red
  react: "#61dafb", // React official cyan
  nodejs: "#83cd29", // Node official green
};

export const globalStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    paddingTop: 60,
    paddingHorizontal: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: colors.text,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: colors.textSecondary,
    marginTop: 30,
    marginBottom: 16,
  },
  empty: {
    color: colors.textSecondary,
    fontSize: 14,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  card: {
    backgroundColor: colors.surface,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 16,
  },
});
