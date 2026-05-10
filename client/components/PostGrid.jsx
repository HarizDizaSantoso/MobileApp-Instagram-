import { View, Image, Text, TouchableOpacity, useWindowDimensions } from "react-native";
import Feather from "@expo/vector-icons/Feather";
import { useState } from "react";
import { useNavigation } from "@react-navigation/native";

export default function PostGrid({ posts = [], userId }) {
  const { width } = useWindowDimensions();
  const imageSize = width / 3;
  const [activeTab, setActiveTab] = useState(0);
  const navigation = useNavigation();

  const tabs = [
    { icon: "grid" },
    { icon: "play-circle" },
    { icon: "refresh-cw" },
    { icon: "user" },
  ];

  return (
    <View>
      {/* Grid Tabs */}
      <View style={{ flexDirection: "row", borderTopWidth: 0.5, borderTopColor: "#333" }}>
        {tabs.map((tab, index) => (
          <TouchableOpacity
            key={index}
            onPress={() => setActiveTab(index)}
            style={{
              flex: 1,
              alignItems: "center",
              paddingVertical: 10,
              borderBottomWidth: activeTab === index ? 2 : 0,
              borderBottomColor: "white",
            }}
          >
            <Feather
              name={tab.icon}
              size={22}
              color={activeTab === index ? "white" : "gray"}
            />
          </TouchableOpacity>
        ))}
      </View>

      {/* Post Grid */}
      <View style={{ flexDirection: "row", flexWrap: "wrap" }}>
        {posts.map((post) => (
          <TouchableOpacity
            key={post._id}
            onPress={() =>
              navigation.navigate("PostDetail", {
                userId: userId || post.authorId,
                postId: post._id,
              })
            }
          >
            <Image
              source={{ uri: post.imgUrl }}
              style={{ width: imageSize, height: imageSize, borderWidth: 1, borderColor: "#111" }}
            />
          </TouchableOpacity>
        ))}
        {posts.length === 0 && (
          <View style={{ flex: 1, alignItems: "center", paddingTop: 40, paddingBottom: 20 }}>
            <Feather name="camera-off" size={40} color="#444" />
            <Text style={{ color: "#555", marginTop: 12 }}>No posts yet</Text>
          </View>
        )}
      </View>
    </View>
  );
}