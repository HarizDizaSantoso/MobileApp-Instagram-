import { useNavigation } from "@react-navigation/native";
import { useState } from "react";
import {
  StyleSheet,
  Text,
  View,
  Image,
  TextInput,
  TouchableOpacity,
  Alert,
  ScrollView,
} from "react-native";
import { useMutation } from "@apollo/client/react";
import { gql } from "@apollo/client";

const REGISTER = gql`
  mutation Register(
    $name: String
    $username: String
    $email: String
    $password: String
  ) {
    register(name: $name, username: $username, email: $email, password: $password) {
      _id
      username
    }
  }
`;

export default function Register() {
  const navigation = useNavigation();
  const [name, setName] = useState("");
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [register, { loading }] = useMutation(REGISTER, {
    onCompleted: () => {
      Alert.alert("Success", "Akun berhasil dibuat! Silakan login.", [
        { text: "Login", onPress: () => navigation.goBack() },
      ]);
    },
    onError: (error) => {
      Alert.alert("Error", error.message);
    },
  });

  const handleRegister = () => {
    if (!name.trim() || !username.trim() || !email.trim() || !password.trim()) {
      return Alert.alert("Error", "Semua field wajib diisi");
    }
    register({ variables: { name, username, email, password } });
  };

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={{ flexGrow: 1 }}
      keyboardShouldPersistTaps="handled"
    >
      <View style={styles.topBar}>
        <Text style={styles.language}>English (US) ▾</Text>
      </View>

      <View style={styles.middle}>
        <Image style={styles.logo} source={require("../assets/logo.png")} />

        <Text style={styles.title}>
          Sign up to see photos and{"\n"}videos from your friends.
        </Text>

        <TextInput
          style={styles.input}
          placeholder="Full Name"
          placeholderTextColor="#aaa"
          value={name}
          onChangeText={setName}
        />
        <TextInput
          style={styles.input}
          placeholder="Username"
          placeholderTextColor="#aaa"
          value={username}
          onChangeText={setUsername}
          autoCapitalize="none"
        />
        <TextInput
          style={styles.input}
          placeholder="Email"
          placeholderTextColor="#aaa"
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          autoCapitalize="none"
        />
        <TextInput
          style={styles.input}
          placeholder="Password"
          placeholderTextColor="#aaa"
          secureTextEntry
          value={password}
          onChangeText={setPassword}
        />

        <TouchableOpacity
          style={styles.registerButton}
          onPress={handleRegister}
          disabled={loading}
        >
          <Text style={styles.registerText}>
            {loading ? "Loading..." : "Sign up"}
          </Text>
        </TouchableOpacity>
      </View>

      <View style={styles.bottom}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.loginText}>
            Already have an account?{" "}
            <Text style={{ color: "#3578f0", fontWeight: "bold" }}>Log in</Text>
          </Text>
        </TouchableOpacity>
        <Text style={styles.metaText}>∞ Meta</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#111" },
  topBar: {
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingTop: 50,
    paddingBottom: 10,
  },
  language: { color: "#fff", fontSize: 16, fontWeight: "600" },
  middle: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 20,
    paddingVertical: 20,
  },
  logo: { width: 80, height: 80, marginBottom: 20 },
  title: {
    color: "#aaa",
    fontSize: 16,
    textAlign: "center",
    marginBottom: 24,
    lineHeight: 22,
  },
  input: {
    width: "100%",
    height: 50,
    borderWidth: 1,
    borderColor: "#444",
    borderRadius: 12,
    paddingHorizontal: 14,
    color: "#fff",
    backgroundColor: "#1a1a1a",
    marginBottom: 12,
  },
  registerButton: {
    width: "100%",
    height: 50,
    backgroundColor: "#3578f0",
    borderRadius: 25,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 4,
    marginBottom: 20,
  },
  registerText: { color: "#fff", fontSize: 16, fontWeight: "bold" },
  bottom: { alignItems: "center", paddingBottom: 30, gap: 12 },
  loginText: { color: "#fff", fontSize: 14 },
  metaText: { color: "#aaa", fontSize: 14 },
});