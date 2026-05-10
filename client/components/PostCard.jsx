import { StyleSheet, Text, View, Image, TouchableOpacity, TextInput } from "react-native";
import Feather from "@expo/vector-icons/Feather";
import { useState, useContext } from "react";
import { gql } from "@apollo/client";
import { useMutation } from "@apollo/client/react";
import { AuthContext } from "../contexts/AuthContext";

const LIKES_MUTATION = gql`
  mutation Likes($id: ID) {
    likes(_id: $id)
  }
`;

const FOLLOW_MUTATION = gql`
  mutation Follow($followingId: ID) {
    follow(followingId: $followingId)
  }
`;

const ADD_COMMENT_MUTATION = gql`
  mutation AddComment($id: ID, $content: String) {
    addComment(_id: $id, content: $content) {
      _id
      comments {
        content
        username
        createdAt
      }
      likes {
        username
      }
    }
  }
`;

export default function PostCard({
  postId,
  authorId,
  avatar,
  username,
  verified,
  subtitle,
  imgUrl,
  likesData = [],
  commentsData = [],
  likedBy,
  caption,
  showTranslation,
  isFollowing = false,
  refetch,
}) {
  const { currentUser } = useContext(AuthContext);
  const [commentText, setCommentText] = useState("");
  const [showCommentInput, setShowCommentInput] = useState(false);
  const [following, setFollowing] = useState(isFollowing);

  const isLiked = likesData.some((l) => l.username === currentUser?.username);
  const isOwnPost = currentUser?.username === username;

  const [likes] = useMutation(LIKES_MUTATION, {
    onCompleted: () => refetch && refetch(),
  });

  const [follow] = useMutation(FOLLOW_MUTATION);

  const handleFollow = () => {
    setFollowing((prev) => !prev);
    follow({ variables: { followingId: authorId } });
  };

  const [addComment] = useMutation(ADD_COMMENT_MUTATION, {
    onCompleted: () => {
      setCommentText("");
      setShowCommentInput(false);
      refetch && refetch();
    },
  });

  const handleLike = () => {
    likes({ variables: { id: postId } });
  };

  const handleComment = () => {
    if (!commentText.trim()) return;
    addComment({ variables: { id: postId, content: commentText } });
  };

  return (
    <View style={styles.postCard}>

      {/* Header */}
      <View style={styles.postHeader}>
        <View style={styles.postHeaderLeft}>
          <Image source={{ uri: avatar }} style={styles.postAvatar} />
          <View>
            <View style={{ flexDirection: "row", alignItems: "center", gap: 4 }}>
              <Text style={styles.postUsername}>{username}</Text>
              {verified && <Feather name="check-circle" size={12} color="#3578f0" />}
            </View>
            <Text style={styles.postSubtitle}>{subtitle}</Text>
          </View>
        </View>
        <View style={{ flexDirection: "row", alignItems: "center", gap: 10 }}>
          {!isOwnPost && (
            <TouchableOpacity
              onPress={handleFollow}
              style={[styles.followButton, following && styles.followingButton]}
            >
              <Text style={{ color: following ? "#aaa" : "white", fontWeight: "bold", fontSize: 13 }}>
                {following ? "Unfollow" : "Follow"}
              </Text>
            </TouchableOpacity>
          )}
          <Feather name="more-vertical" size={20} color="white" />
        </View>
      </View>

      {/* Image */}
      <Image source={{ uri: imgUrl }} style={styles.postImage} />

      {/* Actions */}
      <View style={styles.postActions}>
        <View style={styles.postActionsLeft}>
          <TouchableOpacity onPress={handleLike}>
            <Feather name="heart" size={24} color={isLiked ? "#ff4444" : "white"} />
          </TouchableOpacity>
          <TouchableOpacity onPress={() => setShowCommentInput(!showCommentInput)}>
            <Feather name="message-circle" size={24} color="white" />
          </TouchableOpacity>
          <Feather name="repeat" size={24} color="white" />
          <Feather name="send" size={24} color="white" />
        </View>
        <Feather name="bookmark" size={24} color="white" />
      </View>

      {/* Stats */}
      <View style={styles.postStats}>
        <Text style={styles.statText}>♡ {likesData.length}</Text>
        <Text style={styles.statText}>💬 {commentsData.length}</Text>
      </View>

      {/* Footer */}
      <View style={styles.postFooter}>
        {likedBy ? (
          <Text style={styles.postLikedBy}>
            Liked by <Text style={{ fontWeight: "bold" }}>{likedBy}</Text> and others
          </Text>
        ) : null}
        <Text style={styles.postCaption}>
          <Text style={{ fontWeight: "bold" }}>{username} </Text>
          {caption}
        </Text>
        {showTranslation && <Text style={styles.postTranslate}>See translation</Text>}
      </View>

      {/* Comment Input */}
      {showCommentInput && (
        <View style={styles.commentInput}>
          <TextInput
            value={commentText}
            onChangeText={setCommentText}
            placeholder="Add a comment..."
            placeholderTextColor="#aaa"
            style={styles.commentTextInput}
          />
          <TouchableOpacity onPress={handleComment}>
            <Text style={{ color: "#3578f0", fontWeight: "bold", fontSize: 13 }}>Post</Text>
          </TouchableOpacity>
        </View>
      )}

    </View>
  );
}

const styles = StyleSheet.create({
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
  followingButton: {
    borderColor: "#555",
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
  commentInput: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 12,
    paddingBottom: 12,
    gap: 10,
    borderTopWidth: 0.5,
    borderTopColor: "#333",
  },
  commentTextInput: {
    flex: 1,
    color: "white",
    fontSize: 13,
    paddingVertical: 6,
  },
});