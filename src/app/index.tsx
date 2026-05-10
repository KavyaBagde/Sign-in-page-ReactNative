import Ionicons from "@expo/vector-icons/Ionicons";
import {
  Image,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Index() {
  return (
    <SafeAreaView style={{ flex: 1 }}>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
      >
        <View style={styles.container}>
          <StatusBar backgroundColor="#f6f6f6" barStyle={"dark-content"} />

          {/* Logo */}
          <Image
            source={require("@/assets/sign-in-logo.png")}
            width={10}
            height={10}
          />

          {/* heading text */}
          <Text style={styles.heading}>Sign In</Text>

          {/* subtitle */}
          <Text style={styles.subtitle}>
            Let's experience the joy of telecare AI
          </Text>

          {/* email input */}
          <View style={styles.inputContainer}>
            <Text style={styles.inputLable}>Email Address</Text>
            <View style={{ flexDirection: "row", alignItems: "center" }}>
              <TextInput
                style={styles.input}
                placeholder="example@gmail.com"
                keyboardType="email-address"
              />
            </View>
          </View>

          {/* passeord input */}
          <View style={styles.inputContainer}>
            <Text style={styles.inputLable}>Password</Text>

            <TextInput
              style={styles.input}
              placeholder="Enter your password..."
              secureTextEntry={true}
            />
          </View>

          {/* sign in btn */}
          <Pressable style={{ width: "90%" }}>
            <Text style={styles.signInBtn}>Sign In</Text>
          </Pressable>

          {/* social media icons */}
          <View style={styles.socialContainer}>
            <View style={styles.socialCard}>
              <Ionicons name="logo-facebook" size={28} color="black" />
            </View>
            <View style={styles.socialCard}>
              <Ionicons name="logo-google" size={28} color="black" />
            </View>
            <View style={styles.socialCard}>
              <Ionicons name="logo-instagram" size={28} color="black" />
            </View>
          </View>

          {/* signup and forgotpass links */}
          <View style={{ alignItems: "center", paddingTop: 25 }}>
            <Text style={{ color: "#585b59" }}>
              Don't have an account ?{" "}
              <Text style={styles.heighlight}>Sign Up</Text>
            </Text>
            <Text
              style={[styles.heighlight, { textDecorationLine: "underline" }]}
            >
              Forgot your password ?
            </Text>
          </View>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#f6f6f6",
  },

  heading: {
    marginTop: 15,
    fontWeight: 700,
    fontSize: 32,
  },

  subtitle: {
    color: "#585b59",
    marginBottom: 30,
  },

  heighlight: {
    color: "#85cc17",
  },

  inputLable: {
    fontWeight: 700,
  },

  inputContainer: {
    width: "100%",
    paddingInline: 20,
    paddingVertical: 8,
    alignItems: "flex-start",
  },

  input: {
    backgroundColor: "#ffffff",
    height: 50,
    width: "99%",
    marginTop: 10,
    padding: 10,
    elevation: 2,
    borderRadius: 15,
    paddingInline: 24,
  },

  signInBtn: {
    backgroundColor: "#85cc17",
    color: "#ffffff",
    width: "100%",
    textAlign: "center",
    height: 50,
    fontWeight: 700,
    fontSize: 14,
    borderRadius: 15,
    lineHeight: 48,
    marginTop: 25,
  },

  socialContainer: {
    flexDirection: "row",
    gap: 15,
    paddingTop: 30,
  },

  socialCard: {
    width: 50,
    height: 50,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: "#585b59",
    borderRadius: 15,
  },
});
