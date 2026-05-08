import { StyleSheet, Text, View, ScrollView, Image } from "react-native";
import AntDesign from "@expo/vector-icons/AntDesign";
import Feather from "@expo/vector-icons/Feather";
import {
  useFonts,
  GrandHotel_400Regular,
} from "@expo-google-fonts/grand-hotel";
import { LinearGradient } from "expo-linear-gradient";

export default function Beranda() {
  const user = [
    {
      _id: "1",
      name: "Gisell Maf",
      username: "gisellmaf",
      profilePicture: "https://i.pravatar.cc/100?img=1",
    },
    {
      _id: "2",
      name: "Nadine Abigail",
      username: "nadine_abigail_",
      profilePicture: "https://i.pravatar.cc/100?img=2",
    },
    {
      _id: "3",
      name: "Vonny Feli",
      username: "vonnyfeli",
      profilePicture: "https://i.pravatar.cc/100?img=3",
    },
  ];

  const [fontsLoaded] = useFonts({
    GrandHotel: GrandHotel_400Regular,
  });

  if (!fontsLoaded) return null;

  return (
    <View style={[styles.container]}>
      <View
        style={{
          flex: 1,
          backgroundColor: "red",
          alignItems: "center",
          justifyContent: "space-between",
          paddingTop: 30,
          paddingHorizontal: 10,
          flexDirection: "row",
        }}
      >
        <AntDesign name="plus" size={24} color="white" />
        <Text
          style={{ color: "white", fontSize: 40, fontFamily: "GrandHotel" }}
        >
          Instagram
        </Text>
        <Feather name="heart" size={24} color="white" />
      </View>

      <View style={{ height: 130, backgroundColor: "darkorange" }}>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{
            paddingHorizontal: 8,
            paddingVertical: 10,
            alignItems: "center",
          }}
        >
          {/* Your Story */}
          <View
            style={{ alignItems: "center", marginHorizontal: 8, width: 85 }}
          >
            <View>
              <Image
                source={{ uri: "https://i.pravatar.cc/100?img=10" }}
                style={{ width: 75, height: 75, borderRadius: 37.5 }}
              />
              <View
                style={{
                  position: "absolute",
                  bottom: 0,
                  right: 0,
                  backgroundColor: "#3578f0",
                  borderRadius: 12,
                  width: 22,
                  height: 22,
                  alignItems: "center",
                  justifyContent: "center",
                  borderWidth: 2,
                  borderColor: "darkorange",
                }}
              >
                <Text
                  style={{ color: "white", fontSize: 14, fontWeight: "bold" }}
                >
                  +
                </Text>
              </View>
            </View>
            <Text style={{ color: "white", fontSize: 11, marginTop: 5 }}>
              Your story
            </Text>
          </View>

          {user.map((item) => (
            <View
              key={item._id}
              style={{ alignItems: "center", marginHorizontal: 8, width: 85 }}
            >
              <LinearGradient
                colors={["#f09433", "#e6683c", "#dc2743", "#cc2366", "#bc1888"]}
                style={{ borderRadius: 42, padding: 3 }}
              >
                <View
                  style={{
                    borderRadius: 40,
                    borderWidth: 2,
                    borderColor: "darkorange",
                  }}
                >
                  <Image
                    source={{ uri: item.profilePicture }}
                    style={{ width: 75, height: 75, borderRadius: 37.5 }}
                  />
                </View>
              </LinearGradient>
              <Text
                style={{ color: "white", fontSize: 11, marginTop: 5 }}
                numberOfLines={1}
              >
                {item.username}
              </Text>
            </View>
          ))}
        </ScrollView>
      </View>

      <View style={{ flex: 7, backgroundColor: "green" }}></View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#111",
  },
});
