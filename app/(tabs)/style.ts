import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F3F4F6",
    paddingBottom: 16,
    paddingTop: 10
  },

  heroWrapper: {
    paddingHorizontal: 20,
    paddingTop: 32,
    paddingBottom: 8,
  },

  heroCard: {
    borderRadius: 20,
    padding: 16,
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#E5E7EB",
    shadowColor: "#000",
    shadowOpacity: 0.06,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 6 },
    elevation: 3,
  },

  mainCard: {
    flex: 1,
    marginTop: 8,
    marginHorizontal: 16,
    backgroundColor: "#FFFFFF",
    borderRadius: 20,
    padding: 16,
    borderWidth: 1,
    borderColor: "#E5E7EB",
    shadowColor: "#000",
    shadowOpacity: 0.04,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
    elevation: 2,
  },

  heroLabel: {
    fontSize: 11,
    color: "#6B7280",
    textTransform: "uppercase",
    letterSpacing: 0.8,
    marginBottom: 4,
  },
  heroGreeting: {
    fontSize: 20,
    fontWeight: "800",
    color: "#111827",
  },
  heroSubtitle: {
    marginTop: 4,
    fontSize: 13,
    color: "#4B5563",
  },

  heroChipsRow: {
    flexDirection: "row",
    gap: 10,
    marginTop: 14,
  },
  heroChip: {
    flex: 1,
    paddingVertical: 10,
    paddingHorizontal: 12,
    borderRadius: 14,
    backgroundColor: "#F9FAFF",
    borderWidth: 1,
    borderColor: "#E0E7FF",
  },
  heroChipBasic: {
    borderColor: "#E0E7FF",
    backgroundColor: "#EEF2FF",
  },
  heroChipPro: {
    borderColor: "#FACC15",
    backgroundColor: "#FEF3C7",
  },
  heroChipLabel: {
    fontSize: 11,
    color: "#6B7280",
    marginBottom: 2,
  },
  heroChipValue: {
    fontSize: 14,
    fontWeight: "700",
    color: "#111827",
  },
  heroChipHint: {
    fontSize: 11,
    marginTop: 2,
    color: "#6B7280",
  },

  actions: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    marginBottom: 16,
  },
  actionBtn: {
    flexGrow: 1,
    padding: 14,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
  },
  actionText: { color: "#fff", fontWeight: "700", fontSize: 14 },

  limitPill: {
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 14,
    backgroundColor: "#EEF2FF",
    alignItems: "flex-start",
  },
  limitText: { fontWeight: "800", color: "#4F46E5", fontSize: 14 },
  limitSubText: { fontSize: 11, color: "#6B7280", marginTop: 2 },

  listBox: { flex: 1, marginTop: 4 },
  listHeaderRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-end",
    marginBottom: 8,
  },
  sectionTitle: {
    color: "#111827",
    fontWeight: "700",
    fontSize: 16,
  },
  sectionHint: {
    fontSize: 11,
    color: "#6B7280",
  },

  planItem: {
    paddingVertical: 12,
    paddingHorizontal: 12,
    borderRadius: 14,
    backgroundColor: "#F9FAFB",
    borderWidth: 1,
    borderColor: "#E5E7EB",
  },
  planRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  planTitle: { fontSize: 15, fontWeight: "600", color: "#111827" },
  planPeriod: { fontSize: 12, marginTop: 2, color: "#6B7280" },
  planMetaRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 4,
    flexWrap: "wrap",
  },
  planMetaText: {
    fontSize: 11,
    color: "#4B5563",
  },
  planMetaDot: {
    marginHorizontal: 4,
    fontSize: 11,
    color: "#9CA3AF",
  },

  separator: { height: 10 },

  // Compact graph styles for history screen
  graphRow: {
    marginBottom: 8,
  },
  graphBarContainer: {
    height: 8,
    backgroundColor: "#E5E7EB",
    borderRadius: 999,
    overflow: "hidden",
  },
  graphBarFill: {
    height: 8,
    backgroundColor: "#4F46E5",
    borderRadius: 999,
  },

  // Modal
  modalOverlay: {
    position: "absolute",
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    backgroundColor: "rgba(15,23,42,0.6)",
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  modalCard: {
    width: "100%",
    maxWidth: 520,
    maxHeight: "80%", // so ScrollView can scroll
    backgroundColor: "#F9FAFB",
    borderRadius: 18,
    padding: 18,
    gap: 14,
    borderWidth: 1,
    borderColor: "#E5E7EB",
    shadowColor: "#000",
    shadowOpacity: 0.2,
    shadowRadius: 18,
    shadowOffset: { width: 0, height: 12 },
    elevation: 8,
  },
  modalTitle: { fontSize: 18, fontWeight: "800", color: "#111827" },

  inputLabel: { marginBottom: 6, color: "#4B5563", fontSize: 13 },
  input: {
    borderWidth: 1,
    borderColor: "#D1D5DB",
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 10,
    backgroundColor: "#FFFFFF",
    color: "#111827",
  },

  rangeHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 8,
  },
  rangeText: { fontSize: 12, color: "#4B5563" },
  clearBtn: {
    paddingVertical: 6,
    paddingHorizontal: 10,
    borderRadius: 999,
    backgroundColor: "#E5E7EB",
  },
  clearBtnText: { fontWeight: "600", color: "#111827", fontSize: 12 },

  modalActions: {
    flexDirection: "row",
    justifyContent: "flex-end",
    gap: 10,
    marginTop: 10,
  },
  modalBtn: {
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 999,
    alignItems: "center",
    minWidth: 110,
  },
  btnLight: { backgroundColor: "#E5E7EB" },
  btnPrimary: { backgroundColor: "#4F46E5" },
  modalBtnText: { color: "#fff", fontWeight: "700", fontSize: 14 },

  // Long-press actions sheet
  actionsSheet: {
    width: "100%",
    maxWidth: 360,
    backgroundColor: "#FFFFFF",
    borderRadius: 18,
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderWidth: 1,
    borderColor: "#E5E7EB",
    shadowColor: "#000",
    shadowOpacity: 0.25,
    shadowRadius: 20,
    shadowOffset: { width: 0, height: 14 },
    elevation: 10,
  },
  actionsSheetTitle: {
    fontSize: 14,
    fontWeight: "700",
    marginBottom: 8,
    paddingHorizontal: 4,
    color: "#111827",
  },
  actionsItem: {
    paddingVertical: 10,
    paddingHorizontal: 4,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: "#E5E7EB",
  },
  actionsItemText: {
    fontSize: 14,
    fontWeight: "500",
    color: "#111827",
  },

  // Upgrade modal styles (for free plan budget limit)
  upgradeOverlay: {
    flex: 1,
    backgroundColor: "rgba(15,23,42,0.6)",
    justifyContent: "center",
    alignItems: "center",
    padding: 24,
  },
  upgradeCard: {
    width: "100%",
    maxWidth: 380,
    backgroundColor: "#FFFFFF",
    borderRadius: 18,
    padding: 18,
    borderWidth: 1,
    borderColor: "#E5E7EB",
    shadowColor: "#000",
    shadowOpacity: 0.25,
    shadowRadius: 18,
    shadowOffset: { width: 0, height: 10 },
    elevation: 8,
  },
  upgradeTitle: {
    fontSize: 18,
    fontWeight: "800",
    color: "#111827",
    marginBottom: 6,
  },
  upgradeText: {
    fontSize: 13,
    color: "#4B5563",
    lineHeight: 19,
  },
  upgradeBadgeRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
    marginTop: 10,
    marginBottom: 4,
  },
  upgradeBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 999,
    backgroundColor: "#EEF2FF",
  },
  upgradeBadgeText: {
    fontSize: 11,
    color: "#4F46E5",
    fontWeight: "600",
  },
  upgradeActions: {
    flexDirection: "row",
    justifyContent: "flex-end",
    marginTop: 14,
    gap: 8,
  },
  upgradeBtn: {
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 999,
    alignItems: "center",
    minWidth: 110,
  },
  upgradePrimary: {
    backgroundColor: "#4F46E5",
  },
  upgradeGhost: {
    backgroundColor: "#E5E7EB",
  },
  upgradeBtnText: {
    fontSize: 14,
    fontWeight: "700",
    color: "#F9FAFB",
  },
  safeArea: {
  flex: 1,
},

historyList: {
  paddingBottom: 20,
},

historyCard: {
  flexDirection: "row",
  alignItems: "center",
  padding: 16,
  marginBottom: 12,
  borderRadius: 16,
  backgroundColor: "#FFFFFF",
  borderWidth: 1,
  borderColor: "#E5E7EB",
  shadowColor: "#000",
  shadowOpacity: 0.05,
  shadowRadius: 10,
  shadowOffset: { width: 0, height: 4 },
  elevation: 2,
},

historyIcon: {
  width: 48,
  height: 48,
  borderRadius: 24,
  backgroundColor: "#EEF2FF",
  justifyContent: "center",
  alignItems: "center",
},

historyInfo: {
  flex: 1,
  marginLeft: 14,
},

historyTitle: {
  fontSize: 15,
  fontWeight: "700",
  color: "#111827",
},

historyDate: {
  marginTop: 4,
  fontSize: 12,
  color: "#6B7280",
},

historyPoints: {
  fontSize: 16,
  fontWeight: "800",
},

historyPositive: {
  color: "#16A34A",
},

historyNegative: {
  color: "#D97706",
},
});
