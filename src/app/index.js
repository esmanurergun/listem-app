import { useEffect } from "react";
import { View, Text, StyleSheet } from "react-native";
import { useRouter } from "expo-router";

export default function Acilis() {
  const router = useRouter();

  useEffect(() => {
    const zamanlayici = setTimeout(() => router.replace("/liste"), 2000);
    return () => clearTimeout(zamanlayici);
  }, []);

  return (
    <View style={styles.ekran}>
      <Text style={styles.ad}>Listem</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  ekran: { flex: 1, backgroundColor: "#C9DAE8", alignItems: "center", justifyContent: "center" },
  ad: { fontSize: 36, fontWeight: "bold", color: "#1F2A36" },
});