import {
  StyleSheet,
  Text,
  View,
  Image,
  TouchableOpacity,
  ScrollView,
  useWindowDimensions,
  Modal,
} from "react-native";
import Feather from "@expo/vector-icons/Feather";
import AntDesign from "@expo/vector-icons/AntDesign";
import { useContext, useState } from "react";
import { AuthContext } from "../contexts/AuthContext";
import { deleteItemAsync } from "expo-secure-store";
import { useNavigation } from "@react-navigation/native";
import { gql } from "@apollo/client";
import { useQuery } from "@apollo/client/react";

const GET_USER = gql`
  query GetUserById($_id: ID) {
    getUserById(_id: $_id) {
      _id
      name
      username
      email
      following {
        _id
        username
      }
      followers {
        _id
        username
      }
    }
  }
`;

const GET_ALL_POSTS = gql`
  query GetAllPosts {
    getAllPosts {
      _id
      imgUrl
      authorId
      content
    }
  }
`;

export default function Profile() {
  const { width } = useWindowDimensions();
  const imageSize = width / 3;
  const { setIsSignedIn, currentUser } = useContext(AuthContext);
  const [menuVisible, setMenuVisible] = useState(false);
  const navigation = useNavigation();

  const { data: userData } = useQuery(GET_USER, {
    variables: { _id: currentUser?._id },
    skip: !currentUser?._id,
  });

  const { data: postsData } = useQuery(GET_ALL_POSTS);

  const profile = userData?.getUserById;
  const myPosts = postsData?.getAllPosts?.filter(
    (p) => p.authorId === currentUser?._id
  ) || [];

  const handleLogout = async () => {
    await deleteItemAsync("token");
    setIsSignedIn(false);
    setMenuVisible(false);
  };

  const suggestions = [
    { id: "1", username: "trust1ngmylo...", mutual: "1 mutual", img: 7, verified: true },
    { id: "2", username: "Jakarta Inside", mutual: "1 mutual", img: 8, verified: true },
    { id: "3", username: "gisellmaf", mutual: "2 mutual", img: 1, verified: false },
    { id: "4", username: "nadine_abigail_", mutual: "3 mutual", img: 2, verified: true },
    { id: "5", username: "vonnyfeli", mutual: "1 mutual", img: 3, verified: false },
  ];

  const highlights = [
    { id: "1", label: "👕", img: 15 },
    { id: "2", label: "Travel", img: 20 },
    { id: "3", label: "Food", img: 25 },
    { id: "4", label: "Daily", img: 30 },
  ];

  const posts = [
    "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=300",
    "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=300",
    "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=300",
    "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=300",
    "https://images.unsplash.com/photo-1493770348161-369560ae357d?w=300",
    "https://images.unsplash.com/photo-1498837167922-ddd27525d352?w=300",
    "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=300",
    "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=300",
    "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=300",
  ];

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Header */}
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
        <AntDesign name="plus" size={22} color="white" />
        <View style={{ flexDirection: "row", alignItems: "center", gap: 6 }}>
          <Feather name="lock" size={14} color="white" />
          <Text style={{ color: "white", fontSize: 18, fontWeight: "bold" }}>
            {profile?.username || currentUser?.username || ""}
          </Text>
          <Feather name="chevron-down" size={16} color="white" />
        </View>
        <View style={{ flexDirection: "row", gap: 16, alignItems: "center" }}>
          <Feather name="aperture" size={22} color="white" />
          <TouchableOpacity onPress={() => setMenuVisible(true)}>
            <Feather name="menu" size={22} color="white" />
          </TouchableOpacity>
        </View>
      </View>

      {/* Burger Menu Modal */}
      <Modal transparent visible={menuVisible} animationType="fade" onRequestClose={() => setMenuVisible(false)}>
        <TouchableOpacity style={{ flex: 1 }} activeOpacity={1} onPress={() => setMenuVisible(false)}>
          <View style={{ position: "absolute", top: 90, right: 10, backgroundColor: "#222", borderRadius: 10, paddingVertical: 8, minWidth: 180, shadowColor: "#000", shadowOpacity: 0.4, shadowRadius: 10, elevation: 10 }}>
            <TouchableOpacity
              onPress={() => { setMenuVisible(false); navigation.navigate("AddPost"); }}
              style={{ flexDirection: "row", alignItems: "center", gap: 12, paddingHorizontal: 16, paddingVertical: 12, borderBottomWidth: 0.5, borderBottomColor: "#333" }}
            >
              <Feather name="plus-square" size={18} color="white" />
              <Text style={{ color: "white", fontSize: 15, fontWeight: "600" }}>Add Post</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={handleLogout} style={{ flexDirection: "row", alignItems: "center", gap: 12, paddingHorizontal: 16, paddingVertical: 12 }}>
              <Feather name="log-out" size={18} color="#ff4444" />
              <Text style={{ color: "#ff4444", fontSize: 15, fontWeight: "600" }}>Logout</Text>
            </TouchableOpacity>
          </View>
        </TouchableOpacity>
      </Modal>

      <View
        style={{
          height: 230,
          paddingHorizontal: 16,
          paddingTop: 12,
          paddingBottom: 12,
        }}
      >
        {/* Avatar + Stats */}
        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            gap: 20,
            marginBottom: 12,
          }}
        >
          <View>
            <View
              style={{
                backgroundColor: "#333",
                borderRadius: 12,
                paddingHorizontal: 10,
                paddingVertical: 6,
                marginBottom: 6,
              }}
            >
              <Text style={{ color: "white", fontSize: 12 }}>
                Just curious...
              </Text>
            </View>
            <Image
              source={{ uri: "https://i.pravatar.cc/150?img=10" }}
              style={{ width: 80, height: 80, borderRadius: 40 }}
            />
            <View
              style={{
                position: "absolute",
                bottom: 0,
                right: 0,
                backgroundColor: "white",
                borderRadius: 12,
                width: 24,
                height: 24,
                alignItems: "center",
                justifyContent: "center",
                borderWidth: 2,
                borderColor: "darkorange",
              }}
            >
              <AntDesign name="plus" size={14} color="black" />
            </View>
          </View>

          <View
            style={{
              flex: 1,
              flexDirection: "row",
              justifyContent: "space-around",
            }}
          >
            <View style={{ alignItems: "center" }}>
              <Text style={{ color: "white", fontSize: 18, fontWeight: "bold" }}>
                {myPosts.length}
              </Text>
              <Text style={{ color: "white", fontSize: 13 }}>posts</Text>
            </View>
            <View style={{ alignItems: "center" }}>
              <Text style={{ color: "white", fontSize: 18, fontWeight: "bold" }}>
                {profile?.followers?.length || 0}
              </Text>
              <Text style={{ color: "white", fontSize: 13 }}>followers</Text>
            </View>
            <View style={{ alignItems: "center" }}>
              <Text style={{ color: "white", fontSize: 18, fontWeight: "bold" }}>
                {profile?.following?.length || 0}
              </Text>
              <Text style={{ color: "white", fontSize: 13 }}>following</Text>
            </View>
          </View>
        </View>

        {/* Add Banners */}
        <TouchableOpacity
          style={{
            flexDirection: "row",
            alignItems: "center",
            gap: 6,
            borderWidth: 1,
            borderColor: "#aaa",
            borderRadius: 8,
            paddingVertical: 6,
            paddingHorizontal: 12,
            alignSelf: "flex-start",
            marginBottom: 12,
          }}
        >
          <AntDesign name="plus" size={13} color="white" />
          <Text style={{ color: "white", fontSize: 13 }}>Add banners</Text>
        </TouchableOpacity>

        {/* Action Buttons */}
        <View style={{ flexDirection: "row", gap: 8 }}>
          <TouchableOpacity
            style={{
              flex: 1,
              backgroundColor: "#333",
              borderRadius: 8,
              paddingVertical: 8,
              alignItems: "center",
            }}
          >
            <Text style={{ color: "white", fontWeight: "bold", fontSize: 13 }}>
              Edit profile
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={{
              flex: 1,
              backgroundColor: "#333",
              borderRadius: 8,
              paddingVertical: 8,
              alignItems: "center",
            }}
          >
            <Text style={{ color: "white", fontWeight: "bold", fontSize: 13 }}>
              Share profile
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={{
              backgroundColor: "#333",
              borderRadius: 8,
              paddingVertical: 8,
              paddingHorizontal: 12,
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <Feather name="user-plus" size={16} color="white" />
          </TouchableOpacity>
        </View>
      </View>

      <View style={{ height: 250, paddingTop: 12 }}>
        {/* Header */}
        <View
          style={{
            flexDirection: "row",
            justifyContent: "space-between",
            alignItems: "center",
            paddingHorizontal: 16,
            marginBottom: 10,
          }}
        >
          <Text style={{ color: "white", fontWeight: "bold", fontSize: 15 }}>
            Discover people
          </Text>
          <Text style={{ color: "#3578f0", fontSize: 13 }}>See all</Text>
        </View>

        {/* Cards */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={{ flex: 1 }}
          contentContainerStyle={{
            paddingHorizontal: 16,
            gap: 10,
            alignItems: "flex-start",
          }}
        >
          {[
            {
              id: "1",
              username: "trust1ngmylo...",
              mutual: "1 mutual",
              img: 7,
              verified: true,
            },
            {
              id: "2",
              username: "Jakarta Inside",
              mutual: "1 mutual",
              img: 8,
              verified: true,
            },
            {
              id: "3",
              username: "gisellmaf",
              mutual: "2 mutual",
              img: 1,
              verified: false,
            },
            {
              id: "4",
              username: "nadine_abigail_",
              mutual: "3 mutual",
              img: 2,
              verified: true,
            },
            {
              id: "5",
              username: "vonnyfeli",
              mutual: "1 mutual",
              img: 3,
              verified: false,
            },
          ].map((item) => (
            <View
              key={item.id}
              style={{
                backgroundColor: "#1a1a1a",
                borderRadius: 12,
                padding: 14,
                width: 170,
                alignItems: "center",
                position: "relative",
              }}
            >
              <TouchableOpacity
                style={{ position: "absolute", top: 10, right: 10 }}
              >
                <Feather name="x" size={14} color="white" />
              </TouchableOpacity>
              <Image
                source={{ uri: `https://i.pravatar.cc/100?img=${item.img}` }}
                style={{
                  width: 80,
                  height: 80,
                  borderRadius: 40,
                  marginBottom: 8,
                }}
              />
              <View
                style={{ flexDirection: "row", alignItems: "center", gap: 4 }}
              >
                <Text
                  style={{ color: "white", fontWeight: "bold", fontSize: 13 }}
                  numberOfLines={1}
                >
                  {item.username}
                </Text>
                {item.verified && (
                  <Feather name="check-circle" size={13} color="#3578f0" />
                )}
              </View>
              <Text
                style={{
                  color: "gray",
                  fontSize: 12,
                  marginBottom: 10,
                  marginTop: 2,
                }}
              >
                {item.mutual}
              </Text>
              <TouchableOpacity
                style={{
                  backgroundColor: "#3578f0",
                  borderRadius: 8,
                  paddingVertical: 8,
                  width: "100%",
                  alignItems: "center",
                }}
              >
                <Text
                  style={{ color: "white", fontWeight: "bold", fontSize: 13 }}
                >
                  Follow
                </Text>
              </TouchableOpacity>
            </View>
          ))}
        </ScrollView>
      </View>

      <View style={{ height: 110, paddingTop: 12 }}>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={{ flex: 1 }}
          contentContainerStyle={{ paddingHorizontal: 16, gap: 16 }}
        >
          {/* New */}
          <View style={{ alignItems: "center" }}>
            <View
              style={{
                width: 64,
                height: 64,
                borderRadius: 32,
                borderWidth: 1,
                borderColor: "#555",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <AntDesign name="plus" size={26} color="white" />
            </View>
            <Text style={{ color: "white", fontSize: 12, marginTop: 6 }}>
              New
            </Text>
          </View>

          {/* Highlight 1 */}
          <View style={{ alignItems: "center" }}>
            <View
              style={{
                width: 64,
                height: 64,
                borderRadius: 32,
                borderWidth: 2,
                borderColor: "#444",
                overflow: "hidden",
              }}
            >
              <Image
                source={{ uri: "https://i.pravatar.cc/100?img=15" }}
                style={{ width: "100%", height: "100%" }}
              />
            </View>
            <Text style={{ color: "white", fontSize: 12, marginTop: 6 }}>
              👕
            </Text>
          </View>

          {/* Highlight 2 */}
          <View style={{ alignItems: "center" }}>
            <View
              style={{
                width: 64,
                height: 64,
                borderRadius: 32,
                borderWidth: 2,
                borderColor: "#444",
                overflow: "hidden",
              }}
            >
              <Image
                source={{ uri: "https://i.pravatar.cc/100?img=20" }}
                style={{ width: "100%", height: "100%" }}
              />
            </View>
            <Text style={{ color: "white", fontSize: 12, marginTop: 6 }}>
              Travel
            </Text>
          </View>

          {/* Highlight 3 */}
          <View style={{ alignItems: "center" }}>
            <View
              style={{
                width: 64,
                height: 64,
                borderRadius: 32,
                borderWidth: 2,
                borderColor: "#444",
                overflow: "hidden",
              }}
            >
              <Image
                source={{ uri: "https://i.pravatar.cc/100?img=25" }}
                style={{ width: "100%", height: "100%" }}
              />
            </View>
            <Text style={{ color: "white", fontSize: 12, marginTop: 6 }}>
              Food
            </Text>
          </View>

          {/* Highlight 4 */}
          <View style={{ alignItems: "center" }}>
            <View
              style={{
                width: 64,
                height: 64,
                borderRadius: 32,
                borderWidth: 2,
                borderColor: "#444",
                overflow: "hidden",
              }}
            >
              <Image
                source={{ uri: "https://i.pravatar.cc/100?img=30" }}
                style={{ width: "100%", height: "100%" }}
              />
            </View>
            <Text style={{ color: "white", fontSize: 12, marginTop: 6 }}>
              Daily
            </Text>
          </View>
        </ScrollView>
      </View>

      {/* Grid Section */}
      <View>
        {/* Grid Tabs */}
        <View
          style={{
            flexDirection: "row",
            borderTopWidth: 0.5,
            borderTopColor: "#333",
          }}
        >
          <TouchableOpacity
            style={{
              flex: 1,
              alignItems: "center",
              paddingVertical: 10,
              borderBottomWidth: 2,
              borderBottomColor: "white",
            }}
          >
            <Feather name="grid" size={22} color="white" />
          </TouchableOpacity>
          <TouchableOpacity
            style={{ flex: 1, alignItems: "center", paddingVertical: 10 }}
          >
            <Feather name="play-circle" size={22} color="gray" />
          </TouchableOpacity>
          <TouchableOpacity
            style={{ flex: 1, alignItems: "center", paddingVertical: 10 }}
          >
            <Feather name="refresh-cw" size={22} color="gray" />
          </TouchableOpacity>
          <TouchableOpacity
            style={{ flex: 1, alignItems: "center", paddingVertical: 10 }}
          >
            <Feather name="user" size={22} color="gray" />
          </TouchableOpacity>
        </View>

        {/* Photo Grid */}
        <View style={{ flexDirection: "row", flexWrap: "wrap" }}>
          {myPosts.map((post) => (
            <Image
              key={post._id}
              source={{ uri: post.imgUrl }}
              style={{
                width: imageSize,
                height: imageSize,
                borderWidth: 1,
                borderColor: "#111",
              }}
            />
          ))}
        </View>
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
