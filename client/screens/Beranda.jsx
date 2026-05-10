import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  Image,
  FlatList,
  ActivityIndicator,
} from "react-native";
import AntDesign from "@expo/vector-icons/AntDesign";
import Feather from "@expo/vector-icons/Feather";
import {
  useFonts,
  GrandHotel_400Regular,
} from "@expo-google-fonts/grand-hotel";
import { LinearGradient } from "expo-linear-gradient";
import PostCard from "../components/PostCard";
import { gql } from "@apollo/client";
import { useQuery } from "@apollo/client/react";

const GET_FOLLOWING = gql`
  query GetFollowing {
    getFollowing {
      _id
      name
      username
    }
  }
`;

const GET_POSTS = gql`
  query GetAllPosts {
    getAllPosts {
      _id
      content
      tags
      imgUrl
      authorId
      author {
        _id
        name
        username
      }
      comments {
        content
        username
        createdAt
      }
      likes {
        username
        createdAt
      }
      createdAt
    }
  }
`;

export default function Beranda() {
  const { loading, error, data, refetch } = useQuery(GET_POSTS);
  const { data: followingData } = useQuery(GET_FOLLOWING);
  const following = followingData?.getFollowing || [];
  const [fontsLoaded] = useFonts({ GrandHotel: GrandHotel_400Regular });
  if (!fontsLoaded) return null;

  if (loading) {
    return (
      <View
        style={{
          flex: 1,
          backgroundColor: "#111",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <ActivityIndicator size="large" color="white" />
      </View>
    );
  }

  if (error) {
    return (
      <View
        style={{
          flex: 1,
          backgroundColor: "#111",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <Text style={{ color: "white" }}>{error.message}</Text>
      </View>
    );
  }

  const ListHeader = (
    <>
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
        <AntDesign name="plus" size={24} color="white" />
        <Text
          style={{ color: "white", fontSize: 40, fontFamily: "GrandHotel" }}
        >
          Instagram
        </Text>
        <Feather name="heart" size={24} color="white" />
      </View>

      {/* Stories */}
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
                  backgroundColor: "#111",
                  borderRadius: 12,
                  width: 22,
                  height: 22,
                  alignItems: "center",
                  justifyContent: "center",
                  borderWidth: 2,
                  borderColor: "#111",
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

          {following.map((item) => (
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
                    borderColor: "#111",
                  }}
                >
                  <Image
                    source={{ uri: `https://i.pravatar.cc/100?u=${item._id}` }}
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
    </>
  );

  return (
    <View style={styles.container}>
      <FlatList
        data={data?.getAllPosts}
        keyExtractor={(item) => item._id}
        renderItem={({ item }) => (
          <PostCard
            postId={item._id}
            authorId={item.authorId}
            avatar={`https://i.pravatar.cc/100?u=${item.authorId}`}
            username={item.author?.username}
            verified={false}
            subtitle={item.createdAt}
            imgUrl={item.imgUrl}
            likesData={item.likes || []}
            commentsData={item.comments || []}
            likedBy={item.likes?.[0]?.username || ""}
            caption={item.content}
            showTranslation={false}
            isFollowing={following.some((f) => f._id === item.authorId)}
            refetch={refetch}
          />
        )}
        ListHeaderComponent={ListHeader}
        showsVerticalScrollIndicator={false}
        style={{ backgroundColor: "#111" }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#111" },
});
