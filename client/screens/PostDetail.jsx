import {
  StyleSheet,
  Text,
  View,
  FlatList,
  TouchableOpacity,
  ActivityIndicator,
} from "react-native";
import { useNavigation, useRoute } from "@react-navigation/native";
import { gql } from "@apollo/client";
import { useQuery } from "@apollo/client/react";
import Feather from "@expo/vector-icons/Feather";
import PostCard from "../components/PostCard";
import { useRef, useEffect } from "react";

const GET_ALL_POSTS = gql`
  query GetAllPosts {
    getAllPosts {
      _id
      content
      imgUrl
      authorId
      createdAt
      author {
        _id
        username
      }
      likes {
        username
        createdAt
      }
      comments {
        content
        username
        createdAt
      }
    }
  }
`;

export default function PostDetail() {
  const navigation = useNavigation();
  const route = useRoute();
  const { userId, postId } = route.params;
  const flatListRef = useRef(null);

  const { data, loading, refetch } = useQuery(GET_ALL_POSTS, {
    fetchPolicy: "cache-and-network",
  });

  const userPosts = data?.getAllPosts?.filter(
    (p) => p.authorId === userId
  ) || [];

  useEffect(() => {
    if (userPosts.length > 0 && postId && flatListRef.current) {
      const index = userPosts.findIndex((p) => p._id === postId);
      if (index > 0) {
        setTimeout(() => {
          flatListRef.current?.scrollToIndex({ index, animated: false });
        }, 300);
      }
    }
  }, [userPosts, postId]);

  if (loading && userPosts.length === 0) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="white" />
      </View>
    );
  }

  return (
    <View style={styles.container}>

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Feather name="arrow-left" size={24} color="white" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Posts</Text>
        <View style={{ width: 24 }} />
      </View>

      <FlatList
        ref={flatListRef}
        data={userPosts}
        keyExtractor={(item) => item._id}
        renderItem={({ item }) => (
          <PostCard
            postId={item._id}
            authorId={item.authorId}
            avatar={`https://i.pravatar.cc/100?u=${item.authorId}`}
            username={item.author?.username}
            verified={false}
            subtitle={item.createdAt}
            showFollow={false}
            imgUrl={item.imgUrl}
            likesData={item.likes || []}
            commentsData={item.comments || []}
            likedBy={item.likes?.[0]?.username || ""}
            caption={item.content}
            showTranslation={false}
            isFollowing={false}
            refetch={refetch}
          />
        )}
        onScrollToIndexFailed={(info) => {
          flatListRef.current?.scrollToOffset({
            offset: info.averageItemLength * info.index,
            animated: false,
          });
        }}
        showsVerticalScrollIndicator={false}
        style={{ backgroundColor: "#111" }}
      />

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#111",
  },
  loadingContainer: {
    flex: 1,
    backgroundColor: "#111",
    justifyContent: "center",
    alignItems: "center",
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingTop: 54,
    paddingBottom: 12,
    borderBottomWidth: 0.5,
    borderBottomColor: "#333",
  },
  headerTitle: {
    color: "white",
    fontSize: 17,
    fontWeight: "bold",
  },
});