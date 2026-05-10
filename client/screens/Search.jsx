import {
  StyleSheet,
  Text,
  View,
  TextInput,
  FlatList,
  Image,
  TouchableOpacity,
  ActivityIndicator,
} from "react-native";
import { useState } from "react";
import { gql } from "@apollo/client";
import { useLazyQuery } from "@apollo/client/react";
import Feather from "@expo/vector-icons/Feather";
import { useNavigation } from "@react-navigation/native";

const SEARCH_USER = gql`
  query SearchUser($username: String) {
    searchUser(username: $username) {
      _id
      name
      username
    }
  }
`;

export default function Search() {
  const navigation = useNavigation();
  const [query, setQuery] = useState("");

  const [searchUser, { data, loading }] = useLazyQuery(SEARCH_USER);

  const handleSearch = (text) => {
    setQuery(text);
    if (text.trim()) {
      searchUser({ variables: { username: text } });
    }
  };

  const results = data?.searchUser || [];

  return (
    <View style={styles.container}>

      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Search</Text>
      </View>

      {/* Search Input */}
      <View style={styles.searchBar}>
        <Feather name="search" size={18} color="#aaa" />
        <TextInput
          style={styles.input}
          placeholder="Search users..."
          placeholderTextColor="#aaa"
          value={query}
          onChangeText={handleSearch}
          autoCapitalize="none"
        />
        {query.length > 0 && (
          <TouchableOpacity onPress={() => { setQuery(""); }}>
            <Feather name="x" size={18} color="#aaa" />
          </TouchableOpacity>
        )}
      </View>

      {/* Loading */}
      {loading && (
        <ActivityIndicator size="small" color="white" style={{ marginTop: 20 }} />
      )}

      {/* Results */}
      {!loading && query.length > 0 && results.length === 0 && (
        <View style={styles.emptyState}>
          <Text style={styles.emptyText}>No users found for "{query}"</Text>
        </View>
      )}

      <FlatList
        data={results}
        keyExtractor={(item) => item._id}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.userCard}
            onPress={() => navigation.navigate("UserProfile", { userId: item._id })}
          >
            <Image
              source={{ uri: `https://i.pravatar.cc/100?u=${item._id}` }}
              style={styles.avatar}
            />
            <View style={styles.userInfo}>
              <Text style={styles.username}>{item.username}</Text>
              <Text style={styles.name}>{item.name}</Text>
            </View>
            <Feather name="chevron-right" size={18} color="#555" />
          </TouchableOpacity>
        )}
        contentContainerStyle={{ paddingHorizontal: 16 }}
      />

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#111",
  },
  header: {
    paddingTop: 54,
    paddingHorizontal: 16,
    paddingBottom: 12,
  },
  headerTitle: {
    color: "white",
    fontSize: 22,
    fontWeight: "bold",
  },
  searchBar: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#1a1a1a",
    marginHorizontal: 16,
    marginBottom: 16,
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 10,
    gap: 8,
  },
  input: {
    flex: 1,
    color: "white",
    fontSize: 15,
  },
  userCard: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 10,
    gap: 12,
    borderBottomWidth: 0.5,
    borderBottomColor: "#222",
  },
  avatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
  },
  userInfo: {
    flex: 1,
  },
  username: {
    color: "white",
    fontWeight: "bold",
    fontSize: 14,
  },
  name: {
    color: "#aaa",
    fontSize: 13,
    marginTop: 2,
  },
  emptyState: {
    alignItems: "center",
    marginTop: 40,
  },
  emptyText: {
    color: "#aaa",
    fontSize: 14,
  },
});