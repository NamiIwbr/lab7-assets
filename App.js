import React from "react";
import { View, Text, Image, ScrollView, StyleSheet } from "react-native";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import { useFonts } from "expo-font";
import { Ionicons } from "@expo/vector-icons";

const departments = [
  {
    name: "Мэдээллийн технологийн тэнхим",
    icon: "desktop-outline",
  },
  {
    name: "Компьютерийн ухааны тэнхим",
    icon: "code-slash-outline",
  },
  {
    name: "Электроникийн тэнхим",
    icon: "hardware-chip-outline",
  },
  {
    name: "Холбооны инженерчлэлийн тэнхим",
    icon: "cellular-outline",
  },
  {
    name: "Кибер аюулгүй байдлын тэнхим",
    icon: "shield-checkmark-outline",
  },
  {
    name: 'Нэмэлт dep',
    icon: 'checkmark-circle'
  }
];

export default function App() {
  const [fontsLoaded] = useFonts({
    Montserrat: require("./assets/fonts/Montserrat-Regular.ttf"),
    MontserratBold: require("./assets/fonts/Montserrat-Bold.ttf"),
  });
  if (!fontsLoaded) {
    return null;
  }

  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.headerText}>Сургуулийн мэдээлэл</Text>
          <Image
            source={require("./assets/images/logo.png")}
            style={styles.logo}
          />
        </View>

        <View style={styles.imageBox}>
          <Image
            source={require("./assets/images/campus.jpg")}
            style={styles.image}
          />
          <View style={styles.imageText}>
            <Text style={styles.schoolName}>
              Мэдээлэл Холбооны Технологийн Их Сургууль
            </Text>
          </View>
        </View>

        <ScrollView>
          <View style={styles.section}>
            <Text style={styles.title}>Сургуулийн тухай</Text>
            <Text style={styles.text}>ШУТИС-н салбар сургууль бөгөөд .. онд үүсгэн байгуулагдсан.</Text>
          </View>
          <View style={styles.section}>
            <Text style={styles.title}>Сургуулийн тэнхимүүд</Text>
            {departments.map((item) => (
              <View key={item.name} style={styles.card}>
                <View style={styles.iconBox}>
                  <Ionicons name={item.icon} size={25} color="#4355B9" />
                </View>
                <Text style={styles.cardText}>{item.name}</Text>
                <Ionicons name="chevron-forward" size={20} color="#667085" />
              </View>
            ))}
          </View>
        </ScrollView>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F4F6FB",
  },
  header: {
    height: 60,
    paddingHorizontal: 20,
    backgroundColor: "#4355B9",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  logo: {
    width: 24,
    height: 45,
    resizeMode: "contain",
  },
  headerText: {
    color: "white",
    fontSize: 17,
    fontFamily: "MontserratBold",
  },
  imageBox: {
    height: 210,
  },
  image: {
    width: "100%",
    height: "100%",
  },
  imageText: {
    position: "absolute",
    bottom: 0,
    width: "100%",
    padding: 18,
    backgroundColor: "rgba(0,0,0,0.5)",
  },
  schoolName: {
    color: "white",
    fontSize: 19,
    fontFamily: "MontserratBold",
  },
  section: {
    paddingHorizontal: 18,
    marginTop: 22,
  },
  title: {
    fontSize: 18,
    fontFamily: "MontserratBold",
    color: "#202A44",
    marginBottom: 12,
  },
  text: {
    fontSize: 13,
    fontFamily: "Montserrat",
    color: "#667085",
    lineHeight: 22,
  },
  card: {
    flexDirection: "row",
    alignItems: "center",
    padding: 13,
    borderRadius: 12,
    marginBottom: 10,
    backgroundColor: "#FFFFFF",
  },
  iconBox: {
    width: 45,
    height: 45,
    borderRadius: 10,
    backgroundColor: "#E9ECFF",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },
  cardText: {
    flex: 1,
    fontSize: 13,
    fontFamily: "MontserratBold",
    color: "#202A44",
  },
});
