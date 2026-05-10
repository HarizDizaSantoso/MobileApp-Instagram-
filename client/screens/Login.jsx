import { useNavigation } from "@react-navigation/native";
import { useContext, useState } from "react";
import {
  StyleSheet,
  Text,
  View,
  Image,
  TextInput,
  TouchableOpacity,
  Alert,
} from "react-native";
import { AuthContext } from "../contexts/AuthContext";
import { useMutation } from "@apollo/client/react";
import { setItem } from "expo-secure-store";
import { gql } from "@apollo/client";

const LOGIN = gql`
  mutation Login($username: String, $password: String) {
    login(username: $username, password: $password)
  }
`;

export default function Login() {
  const { setIsSignedIn, setCurrentUser } = useContext(AuthContext);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [login, { loading }] = useMutation(LOGIN);
  const navigation = useNavigation();

  const handleLogin = async () => {
    try {
      const result = await login({
        variables: {
          username,
          password,
        },
      });

      const token = result.data.login;
      await setItem("token", token);

      const payload = JSON.parse(atob(token.split(".")[1]));
      setCurrentUser(payload);
      setIsSignedIn(true);
    } catch (error) {
      Alert.alert(error.message);
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.topBar}>
        <Text style={styles.language}>English (US) ▾</Text>
      </View>

      <View style={styles.middle}>
        <Image style={styles.logo} source={require("../assets/logo.png")} />

        <TextInput
          style={styles.input}
          placeholder="Username"
          placeholderTextColor="#aaa"
          value={username}
          onChangeText={setUsername}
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
          style={styles.loginButton}
          onPress={handleLogin}
          disabled={loading}
        >
          <Text style={styles.loginText}>
            {loading ? "Loading..." : "Log in"}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity>
          <Text style={styles.forgotText}>Forgot password?</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.bottom}>
        <TouchableOpacity style={styles.createButton} onPress={() => navigation.navigate("Register")}>
          <Text style={styles.createText}>Create new account</Text>
        </TouchableOpacity>
        <Text style={styles.metaText}>∞ Meta</Text>
      </View>
    </View>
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
  },
  logo: { width: 80, height: 80, marginBottom: 40 },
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
  loginButton: {
    width: "100%",
    height: 50,
    backgroundColor: "#3578f0",
    borderRadius: 25,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 4,
    marginBottom: 20,
  },
  loginText: { color: "#fff", fontSize: 16, fontWeight: "bold" },
  forgotText: { color: "#fff", fontSize: 14, fontWeight: "600" },
  bottom: { alignItems: "center", paddingBottom: 30, gap: 12 },
  createButton: {
    width: "90%",
    height: 50,
    borderWidth: 1,
    borderColor: "#3578f0",
    borderRadius: 25,
    alignItems: "center",
    justifyContent: "center",
  },
  createText: { color: "#3578f0", fontSize: 16, fontWeight: "600" },
  metaText: { color: "#aaa", fontSize: 14 },
});
