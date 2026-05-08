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
      <ScrollView style={{ flex: 1, backgroundColor: "#111" }}>
        <View
          style={{
            height: 90,
            alignItems: "center",
            justifyContent: "space-between",
            paddingTop: 20,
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

        <View style={{ height: 120 }}>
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
                  colors={[
                    "#f09433",
                    "#e6683c",
                    "#dc2743",
                    "#cc2366",
                    "#bc1888",
                  ]}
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

        {/* Feed */}
        <View>
          {/* Post Card */}
          <View style={styles.postCard}>
            {/* Post Header */}
            <View style={styles.postHeader}>
              <View style={styles.postHeaderLeft}>
                <Image
                  source={{ uri: "https://i.pravatar.cc/100?img=5" }}
                  style={styles.postAvatar}
                />
                <View>
                  <View
                    style={{
                      flexDirection: "row",
                      alignItems: "center",
                      gap: 4,
                    }}
                  >
                    <Text style={styles.postUsername}>jkt48.michie_</Text>
                    <Feather name="check-circle" size={12} color="#3578f0" />
                  </View>
                  <Text style={styles.postSubtitle}>
                    2 days ago · Rolling Stones · My Girl
                  </Text>
                </View>
              </View>
              <View
                style={{ flexDirection: "row", alignItems: "center", gap: 10 }}
              >
                <View style={styles.followButton}>
                  <Text
                    style={{ color: "white", fontWeight: "bold", fontSize: 13 }}
                  >
                    Follow
                  </Text>
                </View>
                <Feather name="more-vertical" size={20} color="white" />
              </View>
            </View>

            {/* Post Image */}
            <Image
              source={{
                uri: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=600",
              }}
              style={styles.postImage}
            />

            {/* Post Actions */}
            <View style={styles.postActions}>
              <View style={styles.postActionsLeft}>
                <Feather name="heart" size={24} color="white" />
                <Feather name="message-circle" size={24} color="white" />
                <Feather name="repeat" size={24} color="white" />
                <Feather name="send" size={24} color="white" />
              </View>
              <Feather name="bookmark" size={24} color="white" />
            </View>

            {/* Post Stats */}
            <View style={styles.postStats}>
              <Text style={styles.statText}>♡ 99.3K</Text>
              <Text style={styles.statText}>💬 453</Text>
              <Text style={styles.statText}>⟳ 7,927</Text>
              <Text style={styles.statText}>✈ 2,917</Text>
            </View>

            {/* Post Footer */}
            <View style={styles.postFooter}>
              <Text style={styles.postLikedBy}>
                Liked by <Text style={{ fontWeight: "bold" }}>azm_ama11</Text>{" "}
                and others
              </Text>
              <Text style={styles.postCaption}>
                <Text style={{ fontWeight: "bold" }}>jkt48.michie_ </Text>
                missing the surabaya heat
              </Text>
              <Text style={styles.postTranslate}>See translation</Text>
            </View>
          </View>

          {/* Post Card 2 */}
          <View style={styles.postCard}>
            <View style={styles.postHeader}>
              <View style={styles.postHeaderLeft}>
                <Image
                  source={{ uri: "https://i.pravatar.cc/100?img=2" }}
                  style={styles.postAvatar}
                />
                <View>
                  <View
                    style={{
                      flexDirection: "row",
                      alignItems: "center",
                      gap: 4,
                    }}
                  >
                    <Text style={styles.postUsername}>nadine_abigail_</Text>
                  </View>
                  <Text style={styles.postSubtitle}>1 day ago</Text>
                </View>
              </View>
              <View
                style={{ flexDirection: "row", alignItems: "center", gap: 10 }}
              >
                <View style={styles.followButton}>
                  <Text
                    style={{ color: "white", fontWeight: "bold", fontSize: 13 }}
                  >
                    Follow
                  </Text>
                </View>
                <Feather name="more-vertical" size={20} color="white" />
              </View>
            </View>
            <Image
              source={{
                uri: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600",
              }}
              style={styles.postImage}
            />
            <View style={styles.postActions}>
              <View style={styles.postActionsLeft}>
                <Feather name="heart" size={24} color="white" />
                <Feather name="message-circle" size={24} color="white" />
                <Feather name="repeat" size={24} color="white" />
                <Feather name="send" size={24} color="white" />
              </View>
              <Feather name="bookmark" size={24} color="white" />
            </View>
            <View style={styles.postStats}>
              <Text style={styles.statText}>♡ 12.1K</Text>
              <Text style={styles.statText}>💬 89</Text>
              <Text style={styles.statText}>⟳ 431</Text>
              <Text style={styles.statText}>✈ 210</Text>
            </View>
            <View style={styles.postFooter}>
              <Text style={styles.postLikedBy}>
                Liked by <Text style={{ fontWeight: "bold" }}>gisellmaf</Text>{" "}
                and others
              </Text>
              <Text style={styles.postCaption}>
                <Text style={{ fontWeight: "bold" }}>nadine_abigail_ </Text>
                beautiful view from the top 🏔️
              </Text>
            </View>
          </View>

          {/* Post Card 3 */}
          <View style={styles.postCard}>
            <View style={styles.postHeader}>
              <View style={styles.postHeaderLeft}>
                <Image
                  source={{ uri: "https://i.pravatar.cc/100?img=3" }}
                  style={styles.postAvatar}
                />
                <View>
                  <View
                    style={{
                      flexDirection: "row",
                      alignItems: "center",
                      gap: 4,
                    }}
                  >
                    <Text style={styles.postUsername}>vonnyfeli</Text>
                    <Feather name="check-circle" size={12} color="#3578f0" />
                  </View>
                  <Text style={styles.postSubtitle}>3 hours ago</Text>
                </View>
              </View>
              <View
                style={{ flexDirection: "row", alignItems: "center", gap: 10 }}
              >
                <Feather name="more-vertical" size={20} color="white" />
              </View>
            </View>
            <Image
              source={{
                uri: "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=600",
              }}
              style={styles.postImage}
            />
            <View style={styles.postActions}>
              <View style={styles.postActionsLeft}>
                <Feather name="heart" size={24} color="white" />
                <Feather name="message-circle" size={24} color="white" />
                <Feather name="repeat" size={24} color="white" />
                <Feather name="send" size={24} color="white" />
              </View>
              <Feather name="bookmark" size={24} color="white" />
            </View>
            <View style={styles.postStats}>
              <Text style={styles.statText}>♡ 45.7K</Text>
              <Text style={styles.statText}>💬 312</Text>
              <Text style={styles.statText}>⟳ 1,204</Text>
              <Text style={styles.statText}>✈ 876</Text>
            </View>
            <View style={styles.postFooter}>
              <Text style={styles.postLikedBy}>
                Liked by <Text style={{ fontWeight: "bold" }}>vonnyfeli</Text>{" "}
                and others
              </Text>
              <Text style={styles.postCaption}>
                <Text style={{ fontWeight: "bold" }}>vonnyfeli </Text>
                sunset never gets old 🌅
              </Text>
            </View>
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#111",
  },

  postCard: {
    marginBottom: 12,
    borderBottomWidth: 0.5,
    borderBottomColor: "#333",
  },

  postHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 12,
    paddingVertical: 10,
  },

  postHeaderLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },

  postAvatar: {
    width: 38,
    height: 38,
    borderRadius: 19,
  },

  postUsername: {
    color: "white",
    fontWeight: "bold",
    fontSize: 13,
  },

  postSubtitle: {
    color: "#aaa",
    fontSize: 11,
    marginTop: 2,
  },

  followButton: {
    backgroundColor: "transparent",
    borderWidth: 1,
    borderColor: "white",
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 4,
  },

  postImage: {
    width: "100%",
    height: 380,
  },

  postActions: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 12,
    paddingVertical: 10,
  },

  postActionsLeft: {
    flexDirection: "row",
    gap: 16,
  },

  postStats: {
    flexDirection: "row",
    gap: 16,
    paddingHorizontal: 12,
    paddingBottom: 6,
  },

  statText: {
    color: "#ccc",
    fontSize: 13,
  },

  postFooter: {
    paddingHorizontal: 12,
    paddingBottom: 12,
    gap: 4,
  },

  postLikedBy: {
    color: "white",
    fontSize: 13,
  },

  postCaption: {
    color: "white",
    fontSize: 13,
  },

  postTranslate: {
    color: "#aaa",
    fontSize: 13,
  },
});
