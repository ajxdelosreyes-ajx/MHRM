import { auth } from "@/lib/firebase";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { Image } from "expo-image";
import { useRouter } from "expo-router";
import { useRef, useState } from "react";
import {
  Dimensions,
  FlatList,
  NativeScrollEvent,
  NativeSyntheticEvent,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const ONBOARD_KEY = "has_seen_onboarding";

const { width } = Dimensions.get("window");

const SLIDES = [
  {
    key: "welcome",
    title: "Welcome to Trackora",
    subtitle: "Scan receipts and keep your spending on track.",
    image: require("../assets/images/splash-icon.png"),
  },
  {
    key: "receipt",
    title: "Scan your receipt",
    subtitle: "Take a photo and Trackora reads the store, date, and total.",
    image: require("../assets/images/onboarding-receipt.gif"),
  },
  {
    key: "extract",
    title: "Review the details",
    subtitle: "Check extracted items, then save them to a budget plan.",
    image: require("../assets/images/onboarding-extract.gif"),
  },
  {
    key: "budget",
    title: "Stay on budget",
    subtitle: "See where your money goes and how much you have left.",
    image: require("../assets/images/onboarding-budget.gif"),
  },
];

export default function OnboardingScreen() {
  const router = useRouter();
  const listRef = useRef<FlatList<(typeof SLIDES)[number]>>(null);
  const [index, setIndex] = useState(0);
  const last = index === SLIDES.length - 1;

  const finish = async () => {
    await AsyncStorage.setItem(ONBOARD_KEY, "1");
    router.replace(auth.currentUser ? "/(tabs)" : "/login");
  };

  const goNext = () => {
    if (last) {
      void finish();
      return;
    }
    listRef.current?.scrollToIndex({ index: index + 1, animated: true });
  };

  const onScroll = (e: NativeSyntheticEvent<NativeScrollEvent>) => {
    const next = Math.round(e.nativeEvent.contentOffset.x / width);
    if (next !== index) setIndex(next);
  };

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.topBar}>
        <Text style={styles.brand}>Trackora</Text>
        <Pressable onPress={() => void finish()} hitSlop={12}>
          <Text style={styles.skip}>Skip</Text>
        </Pressable>
      </View>

      <FlatList
        ref={listRef}
        data={SLIDES}
        keyExtractor={(item) => item.key}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onScroll={onScroll}
        scrollEventThrottle={16}
        renderItem={({ item }) => (
          <View style={styles.slide}>
            <View style={styles.imageCard}>
              <Image
                source={item.image}
                style={styles.image}
                contentFit="contain"
              />
            </View>
            <Text style={styles.title}>{item.title}</Text>
            <Text style={styles.subtitle}>{item.subtitle}</Text>
          </View>
        )}
      />

      <View style={styles.footer}>
        <View style={styles.dots}>
          {SLIDES.map((slide, i) => (
            <View
              key={slide.key}
              style={[styles.dot, i === index && styles.dotActive]}
            />
          ))}
        </View>
        <Pressable style={styles.button} onPress={goNext}>
          <Text style={styles.buttonText}>
            {last ? "Get started" : "Next"}
          </Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: "#fff" },
  topBar: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    paddingTop: 8,
  },
  brand: { fontSize: 18, fontWeight: "800", color: "#4F46E5" },
  skip: { fontSize: 15, fontWeight: "600", color: "#6B7280" },
  slide: {
    width,
    paddingHorizontal: 28,
    alignItems: "center",
    justifyContent: "center",
  },
  imageCard: {
    width: width - 56,
    height: width - 56,
    maxHeight: 360,
    borderRadius: 24,
    backgroundColor: "#F5F3FF",
    alignItems: "center",
    justifyContent: "center",
    overflow: "hidden",
    marginBottom: 28,
  },
  image: { width: "88%", height: "88%" },
  title: {
    fontSize: 26,
    fontWeight: "800",
    color: "#111827",
    textAlign: "center",
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 16,
    lineHeight: 24,
    color: "#6B7280",
    textAlign: "center",
  },
  footer: { paddingHorizontal: 20, paddingBottom: 24, gap: 16 },
  dots: {
    flexDirection: "row",
    justifyContent: "center",
    gap: 8,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: "#DDD6FE",
  },
  dotActive: { width: 22, backgroundColor: "#4F46E5" },
  button: {
    backgroundColor: "#4F46E5",
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: "center",
  },
  buttonText: { color: "#fff", fontWeight: "700", fontSize: 16 },
});
