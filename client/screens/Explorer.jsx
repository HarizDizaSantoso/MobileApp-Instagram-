import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  ScrollView,
  Image,
  useWindowDimensions,
} from "react-native";
import Feather from "@expo/vector-icons/Feather";
import Ionicons from "@expo/vector-icons/Ionicons";
import AntDesign from "@expo/vector-icons/AntDesign";
import { useNavigation } from "@react-navigation/native";

const categories = [
  "For you",
  "Casual chic",
  "K-Drama",
  "Billiards",
  "Travel",
  "Food",
  "Sport",
  "Music",
];

const gridItems = [
  { id: "1", image: "https://i.pravatar.cc/300?img=1", views: "14.6M" },
  { id: "2", image: "https://i.pravatar.cc/300?img=2", views: "5" },
  { id: "3", image: "https://i.pravatar.cc/300?img=3", views: "279K" },
  { id: "4", image: "https://i.pravatar.cc/300?img=4", views: "21.9M" },
  { id: "5", image: "https://i.pravatar.cc/300?img=5", views: "3.6M" },
  { id: "6", image: "https://i.pravatar.cc/300?img=6", views: "3.5M" },
  { id: "7", image: "https://i.pravatar.cc/300?img=7", views: "231K" },
  { id: "8", image: "https://i.pravatar.cc/300?img=8", views: "64.6K" },
  { id: "9", image: "https://i.pravatar.cc/300?img=9", views: "34.1K" },
  { id: "10", image: "https://i.pravatar.cc/300?img=10", views: "8.2M" },
  { id: "11", image: "https://i.pravatar.cc/300?img=11", views: "1.3M" },
  { id: "12", image: "https://i.pravatar.cc/300?img=12", views: "420K" },
];

export default function Explorer() {
  const { width } = useWindowDimensions();
  const colWidth = (width - 4) / 3;
  const navigation = useNavigation();

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Search Bar */}
      <View
        style={{ height: 120, justifyContent: "center", paddingHorizontal: 12 }}
      >
        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            gap: 10,
            paddingTop: 30,
          }}
        >
          <TouchableOpacity
            onPress={() => navigation.navigate("Search")}
            style={{
              flex: 1,
              flexDirection: "row",
              alignItems: "center",
              backgroundColor: "#1a1a1a",
              borderRadius: 12,
              paddingHorizontal: 12,
              paddingVertical: 10,
              gap: 8,
            }}
          >
            <Feather name="search" size={18} color="#aaa" />
            <Text style={{ color: "#aaa", fontSize: 15 }}>Search</Text>
          </TouchableOpacity>
          <TouchableOpacity>
            <Ionicons name="options-outline" size={26} color="white" />
          </TouchableOpacity>
        </View>
      </View>

      {/* Category Tags */}
      <View
        style={{
          height: 50,
          justifyContent: "center",
        }}
      >
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{
            paddingHorizontal: 12,
            gap: 8,
            alignItems: "center",
          }}
        >
          {/* For you - active */}
          <TouchableOpacity
            style={{
              backgroundColor: "#d2d2d2",
              borderRadius: 20,
              paddingHorizontal: 14,
              paddingVertical: 6,
            }}
          >
            <Text style={{ color: "black", fontWeight: "600", fontSize: 13 }}>
              For you
            </Text>
          </TouchableOpacity>

          {/* Add button */}
          <TouchableOpacity
            style={{
              backgroundColor: "#333",
              borderRadius: 20,
              paddingHorizontal: 10,
              paddingVertical: 6,
            }}
          >
            <AntDesign name="plus" size={16} color="white" />
          </TouchableOpacity>

          {/* Other categories */}
          {categories.slice(1).map((cat) => (
            <TouchableOpacity
              key={cat}
              style={{
                backgroundColor: "#333",
                borderRadius: 20,
                paddingHorizontal: 14,
                paddingVertical: 6,
              }}
            >
              <Text style={{ color: "white", fontSize: 13 }}>{cat}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      {/* Photo Grid */}
      <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 2 }}>
        {gridItems.map((item) => (
          <TouchableOpacity key={item.id} style={{ position: "relative" }}>
            <Image
              source={{ uri: item.image }}
              style={{ width: colWidth, height: colWidth * 1.3 }}
            />
            <View
              style={{
                position: "absolute",
                bottom: 6,
                left: 6,
                flexDirection: "row",
                alignItems: "center",
                gap: 4,
              }}
            >
              <Ionicons name="eye-outline" size={13} color="white" />
              <Text style={{ color: "white", fontSize: 12, fontWeight: "600" }}>
                {item.views}
              </Text>
            </View>
          </TouchableOpacity>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#111",
  },
});
