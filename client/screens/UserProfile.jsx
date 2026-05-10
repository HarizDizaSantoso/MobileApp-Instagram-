import {
  StyleSheet,
  Text,
  View,
  Image,
  TouchableOpacity,
  ScrollView,
  useWindowDimensions,
} from "react-native";
import Feather from "@expo/vector-icons/Feather";
import { useState, useContext, useEffect } from "react";
import { gql } from "@apollo/client";
import { useQuery, useMutation } from "@apollo/client/react";
import { useNavigation, useRoute } from "@react-navigation/native";
import { AuthContext } from "../contexts/AuthContext";

const GET_USER = gql`
  query GetUserById($_id: ID) {
    getUserById(_id: $_id) {
      _id
      name
      username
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
    }
  }
`;

const FOLLOW_MUTATION = gql`
  mutation Follow($followingId: ID) {
    follow(followingId: $followingId)
  }
`;

export default function UserProfile() {
  const navigation = useNavigation();
  const route = useRoute();
  const { userId } = route.params;
  const { width } = useWindowDimensions();
  const imageSize = width / 3;
  const { currentUser } = useContext(AuthContext);
  const [isFollowing, setIsFollowing] = useState(false);

  const { data: userData, loading } = useQuery(GET_USER, {
    variables: { _id: userId },
    fetchPolicy: "network-only",
  });

  useEffect(() => {
    if (userData?.getUserById?.followers && currentUser?._id) {
      const followers = userData.getUserById.followers;
      const alreadyFollowing = followers.some(
        (f) => String(f._id) === String(currentUser._id)
      );
      setIsFollowing(alreadyFollowing);
    }
  }, [userData, currentUser]);

  const { data: postsData } = useQuery(GET_ALL_POSTS);

  const [follow] = useMutation(FOLLOW_MUTATION, {
    refetchQueries: ["GetFollowing"],
  });

  const profile = userData?.getUserById;
  const userPosts = postsData?.getAllPosts?.filter(
    (p) => p.authorId === userId
  ) || [];

  const handleFollow = () => {
    follow({ variables: { followingId: userId } });
    setIsFollowing((prev) => !prev);
  };

  if (loading) {
    return (
      <View style={{ flex: 1, backgroundColor: "#111", justifyContent: "center", alignItems: "center" }}>
        <Text style={{ color: "white" }}>Loading...</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Feather name="arrow-left" size={24} color="white" />
        </TouchableOpacity>
        <Text style={styles.headerUsername}>{profile?.username || ""}</Text>
        <Feather name="more-vertical" size={24} color="white" />
      </View>

      {/* Profile Info */}
      <View style={styles.profileInfo}>
        <Image
          source={{ uri: `https://i.pravatar.cc/150?u=${userId}` }}
          style={styles.avatar}
        />
        <View style={styles.statsRow}>
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>{userPosts.length}</Text>
            <Text style={styles.statLabel}>posts</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>{profile?.followers?.length || 0}</Text>
            <Text style={styles.statLabel}>followers</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>{profile?.following?.length || 0}</Text>
            <Text style={styles.statLabel}>following</Text>
          </View>
        </View>
      </View>

      {/* Name */}
      <Text style={styles.name}>{profile?.name || ""}</Text>

      {/* Action Buttons */}
      <View style={styles.actionButtons}>
        <TouchableOpacity
          onPress={handleFollow}
          style={[styles.actionBtn, isFollowing && styles.followingBtn]}
        >
          <Text style={[styles.actionBtnText, isFollowing && { color: "#aaa" }]}>
            {isFollowing ? "Unfollow" : "Follow"}
          </Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.actionBtn}>
          <Text style={styles.actionBtnText}>Message</Text>
        </TouchableOpacity>
      </View>

      {/* Grid Tabs */}
      <View style={styles.gridTabs}>
        <View style={[styles.gridTab, styles.gridTabActive]}>
          <Feather name="grid" size={22} color="white" />
        </View>
        <View style={styles.gridTab}>
          <Feather name="play-circle" size={22} color="gray" />
        </View>
        <View style={styles.gridTab}>
          <Feather name="user" size={22} color="gray" />
        </View>
      </View>

      {/* Post Grid */}
      <View style={{ flexDirection: "row", flexWrap: "wrap" }}>
        {userPosts.map((post) => (
          <Image
            key={post._id}
            source={{ uri: post.imgUrl }}
            style={{ width: imageSize, height: imageSize, borderWidth: 1, borderColor: "#111" }}
          />
        ))}
        {userPosts.length === 0 && (
          <View style={{ flex: 1, alignItems: "center", paddingTop: 40 }}>
            <Feather name="camera-off" size={40} color="#444" />
            <Text style={{ color: "#555", marginTop: 12 }}>No posts yet</Text>
          </View>
        )}
      </View>

    </ScrollView>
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
  },
  headerUsername: {
    color: "white",
    fontSize: 17,
    fontWeight: "bold",
  },
  profileInfo: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    marginBottom: 12,
    gap: 20,
  },
  avatar: {
    width: 86,
    height: 86,
    borderRadius: 43,
  },
  statsRow: {
    flex: 1,
    flexDirection: "row",
    justifyContent: "space-around",
  },
  statItem: {
    alignItems: "center",
  },
  statNumber: {
    color: "white",
    fontSize: 18,
    fontWeight: "bold",
  },
  statLabel: {
    color: "white",
    fontSize: 13,
  },
  name: {
    color: "white",
    fontWeight: "600",
    fontSize: 14,
    paddingHorizontal: 16,
    marginBottom: 12,
  },
  actionButtons: {
    flexDirection: "row",
    paddingHorizontal: 16,
    gap: 8,
    marginBottom: 16,
  },
  actionBtn: {
    flex: 1,
    backgroundColor: "#222",
    borderRadius: 8,
    paddingVertical: 8,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#444",
  },
  followingBtn: {
    borderColor: "#555",
  },
  actionBtnText: {
    color: "white",
    fontWeight: "bold",
    fontSize: 13,
  },
  gridTabs: {
    flexDirection: "row",
    borderTopWidth: 0.5,
    borderTopColor: "#333",
    marginBottom: 2,
  },
  gridTab: {
    flex: 1,
    alignItems: "center",
    paddingVertical: 10,
  },
  gridTabActive: {
    borderBottomWidth: 2,
    borderBottomColor: "white",
  },
});