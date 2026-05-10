import {
  StyleSheet,
  Text,
  View,
  TextInput,
  TouchableOpacity,
  Image,
  ScrollView,
  Alert,
  ActivityIndicator,
} from "react-native";
import { useState } from "react";
import { gql } from "@apollo/client";
import { useMutation } from "@apollo/client/react";
import { useNavigation } from "@react-navigation/native";
import Feather from "@expo/vector-icons/Feather";

const ADD_POST = gql`
  mutation AddPost($content: String, $tags: [String], $imgUrl: String) {
    addPost(content: $content, tags: $tags, imgUrl: $imgUrl) {
      _id
      content
      imgUrl
    }
  }
`;

export default function AddPost() {
  const navigation = useNavigation();
  const [imgUrl, setImgUrl] = useState("");
  const [content, setContent] = useState("");
  const [tags, setTags] = useState("");

  const [addPost, { loading }] = useMutation(ADD_POST, {
    refetchQueries: ["GetAllPosts"],
    onCompleted: () => {
      Alert.alert("Success", "Post berhasil ditambahkan!");
      navigation.goBack();
    },
    onError: (error) => {
      Alert.alert("Error", error.message);
    },
  });

  const handleSubmit = () => {
    if (!imgUrl.trim()) return Alert.alert("Error", "Image URL wajib diisi");
    if (!content.trim()) return Alert.alert("Error", "Caption wajib diisi");

    const tagsArray = tags
      .split(",")
      .map((t) => t.trim())
      .filter((t) => t.length > 0);

    addPost({
      variables: {
        content,
        imgUrl,
        tags: tagsArray,
      },
    });
  };

  return (
    <ScrollView style={styles.container} keyboardShouldPersistTaps="handled">

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Feather name="x" size={26} color="white" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>New Post</Text>
        <TouchableOpacity onPress={handleSubmit} disabled={loading}>
          {loading ? (
            <ActivityIndicator size="small" color="#3578f0" />
          ) : (
            <Text style={styles.shareBtn}>Share</Text>
          )}
        </TouchableOpacity>
      </View>

      {/* Image Preview */}
      <View style={styles.imagePreview}>
        {imgUrl.trim() ? (
          <Image source={{ uri: imgUrl }} style={styles.previewImg} resizeMode="cover" />
        ) : (
          <View style={styles.imagePlaceholder}>
            <Feather name="image" size={48} color="#444" />
            <Text style={{ color: "#555", marginTop: 8 }}>Image preview</Text>
          </View>
        )}
      </View>

      {/* Form */}
      <View style={styles.form}>

        <Text style={styles.label}>Image URL *</Text>
        <TextInput
          style={styles.input}
          placeholder="https://..."
          placeholderTextColor="#555"
          value={imgUrl}
          onChangeText={setImgUrl}
          autoCapitalize="none"
        />

        <Text style={styles.label}>Caption *</Text>
        <TextInput
          style={[styles.input, styles.textArea]}
          placeholder="Write a caption..."
          placeholderTextColor="#555"
          value={content}
          onChangeText={setContent}
          multiline
          numberOfLines={4}
        />

        <Text style={styles.label}>Tags (pisahkan dengan koma)</Text>
        <TextInput
          style={styles.input}
          placeholder="travel, food, lifestyle"
          placeholderTextColor="#555"
          value={tags}
          onChangeText={setTags}
          autoCapitalize="none"
        />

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
    paddingBottom: 16,
    borderBottomWidth: 0.5,
    borderBottomColor: "#333",
  },
  headerTitle: {
    color: "white",
    fontSize: 17,
    fontWeight: "bold",
  },
  shareBtn: {
    color: "#3578f0",
    fontSize: 16,
    fontWeight: "bold",
  },
  imagePreview: {
    margin: 16,
    borderRadius: 12,
    overflow: "hidden",
    backgroundColor: "#1a1a1a",
    height: 240,
  },
  previewImg: {
    width: "100%",
    height: "100%",
  },
  imagePlaceholder: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  form: {
    paddingHorizontal: 16,
    paddingBottom: 40,
    gap: 6,
  },
  label: {
    color: "#aaa",
    fontSize: 13,
    marginTop: 12,
    marginBottom: 4,
  },
  input: {
    backgroundColor: "#1a1a1a",
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 12,
    color: "white",
    fontSize: 14,
    borderWidth: 1,
    borderColor: "#333",
  },
  textArea: {
    height: 100,
    textAlignVertical: "top",
  },
});