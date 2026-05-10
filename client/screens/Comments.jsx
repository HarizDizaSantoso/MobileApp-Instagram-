import {
  StyleSheet,
  Text,
  View,
  FlatList,
  TextInput,
  TouchableOpacity,
  Image,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import { useState } from "react";
import { gql } from "@apollo/client";
import { useMutation, useQuery } from "@apollo/client/react";
import { useNavigation, useRoute } from "@react-navigation/native";
import Feather from "@expo/vector-icons/Feather";

const GET_POST = gql`
  query GetPostById($_id: ID) {
    getPostById(_id: $_id) {
      _id
      content
      imgUrl
      author {
        username
      }
      comments {
        content
        username
        createdAt
      }
    }
  }
`;

const ADD_COMMENT = gql`
  mutation AddComment($id: ID, $content: String) {
    addComment(_id: $id, content: $content) {
      _id
      comments {
        content
        username
        createdAt
      }
    }
  }
`;

export default function Comments() {
  const navigation = useNavigation();
  const route = useRoute();
  const { postId, avatar, username, caption } = route.params;
  const [commentText, setCommentText] = useState("");

  const { data, refetch } = useQuery(GET_POST, {
    variables: { _id: postId },
    fetchPolicy: "cache-and-network",
  });

  const [addComment, { loading }] = useMutation(ADD_COMMENT, {
    onCompleted: () => {
      setCommentText("");
      refetch();
    },
  });

  const comments = data?.getPostById?.comments || [];

  const handleSubmit = () => {
    if (!commentText.trim()) return;
    addComment({ variables: { id: postId, content: commentText } });
  };

  const formatDate = (dateStr) => {
    if (!dateStr) return "";
    const date = new Date(dateStr);
    return date.toLocaleDateString("id-ID", { day: "numeric", month: "short" });
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      keyboardVerticalOffset={0}
    >
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Feather name="arrow-left" size={24} color="white" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Comments</Text>
        <View style={{ width: 24 }} />
      </View>

      {/* Post Caption (first item) */}
      <FlatList
        data={comments}
        keyExtractor={(_, index) => index.toString()}
        ListHeaderComponent={
          <View style={styles.captionRow}>
            <Image
              source={{ uri: avatar }}
              style={styles.avatar}
            />
            <View style={{ flex: 1 }}>
              <Text style={styles.commentUsername}>{username}</Text>
              <Text style={styles.commentContent}>{caption}</Text>
            </View>
          </View>
        }
        ItemSeparatorComponent={() => <View style={styles.separator} />}
        renderItem={({ item }) => (
          <View style={styles.commentRow}>
            <Image
              source={{ uri: `https://i.pravatar.cc/60?u=${item.username}` }}
              style={styles.avatar}
            />
            <View style={{ flex: 1 }}>
              <View style={{ flexDirection: "row", alignItems: "center", gap: 8 }}>
                <Text style={styles.commentUsername}>{item.username}</Text>
                <Text style={styles.commentDate}>{formatDate(item.createdAt)}</Text>
              </View>
              <Text style={styles.commentContent}>{item.content}</Text>
            </View>
            <TouchableOpacity>
              <Feather name="heart" size={14} color="#aaa" />
            </TouchableOpacity>
          </View>
        )}
        contentContainerStyle={{ paddingBottom: 16 }}
        ListEmptyComponent={
          <View style={styles.emptyState}>
            <Text style={styles.emptyText}>Belum ada komentar.</Text>
            <Text style={styles.emptySubText}>Jadilah yang pertama berkomentar!</Text>
          </View>
        }
      />

      {/* Comment Input */}
      <View style={styles.inputRow}>
        <TextInput
          style={styles.input}
          placeholder="Add a comment..."
          placeholderTextColor="#aaa"
          value={commentText}
          onChangeText={setCommentText}
          multiline
        />
        <TouchableOpacity
          onPress={handleSubmit}
          disabled={loading || !commentText.trim()}
        >
          <Text style={[
            styles.postBtn,
            (!commentText.trim() || loading) && { opacity: 0.4 }
          ]}>
            Post
          </Text>
        </TouchableOpacity>
      </View>

    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#111",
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
  captionRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    paddingHorizontal: 16,
    paddingVertical: 14,
    gap: 12,
    borderBottomWidth: 0.5,
    borderBottomColor: "#222",
    marginBottom: 8,
  },
  commentRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    paddingHorizontal: 16,
    paddingVertical: 10,
    gap: 12,
  },
  avatar: {
    width: 36,
    height: 36,
    borderRadius: 18,
  },
  commentUsername: {
    color: "white",
    fontWeight: "bold",
    fontSize: 13,
  },
  commentContent: {
    color: "#ddd",
    fontSize: 13,
    marginTop: 2,
    lineHeight: 18,
  },
  commentDate: {
    color: "#666",
    fontSize: 11,
  },
  separator: {
    height: 0.5,
    backgroundColor: "#1a1a1a",
    marginLeft: 64,
  },
  emptyState: {
    alignItems: "center",
    paddingTop: 40,
  },
  emptyText: {
    color: "white",
    fontWeight: "bold",
    fontSize: 15,
  },
  emptySubText: {
    color: "#aaa",
    fontSize: 13,
    marginTop: 6,
  },
  inputRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderTopWidth: 0.5,
    borderTopColor: "#333",
    gap: 12,
    backgroundColor: "#111",
  },
  input: {
    flex: 1,
    color: "white",
    fontSize: 14,
    maxHeight: 80,
  },
  postBtn: {
    color: "#3578f0",
    fontWeight: "bold",
    fontSize: 14,
  },
});