import React, { useState } from "react";
import {
  Alert, KeyboardAvoidingView, Platform, SafeAreaView, ScrollView, StatusBar,
  StyleSheet, Text, TextInput, TouchableOpacity, View,
} from "react-native";

type AuthMode = "login" | "register";
const GOLD = "#C49A43";
const INK = "#171717";
const MUTED = "#77766F";
const BG = "#F7F7F4";

export default function App() {
  const [mode, setMode] = useState<AuthMode>("login");
  const [loginMethod, setLoginMethod] = useState<"username" | "email">("username");
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const submitPreview = () => {
    if (mode === "register") {
      if (!username.trim() || !email.trim() || !password || !confirmPassword) {
        Alert.alert("Missing details", "Please complete all fields.");
        return;
      }
      if (username.trim().includes(" ")) {
        Alert.alert("Invalid username", "Username cannot contain spaces.");
        return;
      }
      if (password.length < 8) {
        Alert.alert("Password too short", "Use at least 8 characters.");
        return;
      }
      if (password !== confirmPassword) {
        Alert.alert("Password mismatch", "The passwords do not match.");
        return;
      }
      Alert.alert("Preview only", "Registration UI is working. Live account creation is not enabled in this build.");
      return;
    }
    if (!password || !(loginMethod === "username" ? username.trim() : email.trim())) {
      Alert.alert("Missing details", "Enter your login details and password.");
      return;
    }
    Alert.alert("Preview only", "Login UI is working. Live authentication is not enabled in this build.");
  };

  const switchMode = (next: AuthMode) => {
    setMode(next);
    setPassword("");
    setConfirmPassword("");
  };

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="dark-content" backgroundColor={BG} />
      <KeyboardAvoidingView style={styles.flex} behavior={Platform.OS === "ios" ? "padding" : undefined}>
        <ScrollView contentContainerStyle={styles.scroll} keyboardShouldPersistTaps="handled">
          <View style={styles.top}>
            <View style={styles.logoMark}><Text style={styles.logoMarkText}>P</Text></View>
            <Text style={styles.brand}>PAYLEX<Text style={styles.brandDot}>.</Text></Text>
            <Text style={styles.tagline}>BUY · SELL · GROW</Text>
          </View>

          <View style={styles.card}>
            <View style={styles.modeSwitch}>
              <TouchableOpacity onPress={() => switchMode("login")} style={[styles.modeButton, mode === "login" && styles.modeButtonActive]}>
                <Text style={[styles.modeText, mode === "login" && styles.modeTextActive]}>Login</Text>
              </TouchableOpacity>
              <TouchableOpacity onPress={() => switchMode("register")} style={[styles.modeButton, mode === "register" && styles.modeButtonActive]}>
                <Text style={[styles.modeText, mode === "register" && styles.modeTextActive]}>Create account</Text>
              </TouchableOpacity>
            </View>

            <Text style={styles.title}>{mode === "login" ? "Welcome back" : "Create your account"}</Text>
            <Text style={styles.subtitle}>{mode === "login" ? "Sign in to continue to Paylex." : "A few details to set up your Paylex profile."}</Text>

            {mode === "login" ? (
              <>
                <View style={styles.methodSwitch}>
                  <TouchableOpacity onPress={() => setLoginMethod("username")} style={[styles.methodButton, loginMethod === "username" && styles.methodActive]}>
                    <Text style={[styles.methodText, loginMethod === "username" && styles.methodTextActive]}>Username</Text>
                  </TouchableOpacity>
                  <TouchableOpacity onPress={() => setLoginMethod("email")} style={[styles.methodButton, loginMethod === "email" && styles.methodActive]}>
                    <Text style={[styles.methodText, loginMethod === "email" && styles.methodTextActive]}>Email</Text>
                  </TouchableOpacity>
                </View>
                <Text style={styles.label}>{loginMethod === "username" ? "USERNAME" : "EMAIL ADDRESS"}</Text>
                <TextInput
                  value={loginMethod === "username" ? username : email}
                  onChangeText={loginMethod === "username" ? setUsername : setEmail}
                  placeholder={loginMethod === "username" ? "Enter your username" : "name@example.com"}
                  placeholderTextColor="#A7A49B"
                  autoCapitalize="none"
                  keyboardType={loginMethod === "username" ? "default" : "email-address"}
                  style={styles.input}
                />
              </>
            ) : (
              <>
                <Text style={styles.label}>USERNAME</Text>
                <TextInput value={username} onChangeText={setUsername} placeholder="Choose a username (no spaces)" placeholderTextColor="#A7A49B" autoCapitalize="none" style={styles.input}/>
                <Text style={styles.helper}>Your username will identify your profile.</Text>
                <Text style={styles.label}>EMAIL ADDRESS</Text>
                <TextInput value={email} onChangeText={setEmail} placeholder="name@example.com" placeholderTextColor="#A7A49B" autoCapitalize="none" keyboardType="email-address" style={styles.input}/>
              </>
            )}

            <Text style={styles.label}>PASSWORD</Text>
            <TextInput value={password} onChangeText={setPassword} placeholder="Enter password" placeholderTextColor="#A7A49B" secureTextEntry style={styles.input}/>
            {mode === "register" && (
              <>
                <Text style={styles.label}>CONFIRM PASSWORD</Text>
                <TextInput value={confirmPassword} onChangeText={setConfirmPassword} placeholder="Re-enter password" placeholderTextColor="#A7A49B" secureTextEntry style={styles.input}/>
              </>
            )}
            {mode === "login" && <TouchableOpacity style={styles.forgot} onPress={() => Alert.alert("Password recovery", "Password recovery will be connected after the authentication backend is reviewed.")}><Text style={styles.forgotText}>Forgot password?</Text></TouchableOpacity>}

            <TouchableOpacity style={styles.primaryButton} onPress={submitPreview} activeOpacity={0.85}>
              <Text style={styles.primaryText}>{mode === "login" ? "Login" : "Create account"}</Text>
              <Text style={styles.arrow}>→</Text>
            </TouchableOpacity>
            <View style={styles.googleDivider}>
              <View style={styles.googleLine} />
              <Text style={styles.googleOr}>OR</Text>
              <View style={styles.googleLine} />
            </View>
            <TouchableOpacity
              style={styles.googleButton}
              onPress={() => Alert.alert("Google sign-in preview", "Google authentication is not connected in this preview build.")}
              activeOpacity={0.85}
            >
              <Text style={styles.googleG}>G</Text>
              <Text style={styles.googleText}>Continue with Google</Text>
            </TouchableOpacity>
            <View style={styles.previewNotice}>
              <Text style={styles.noticeTitle}>Preview mode</Text>
              <Text style={styles.noticeCopy}>This screen does not create accounts or connect to live financial services.</Text>
            </View>
          </View>
          <Text style={styles.footer}>SECURE ACCESS STARTS WITH YOU</Text>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  safe: { flex: 1, backgroundColor: BG },
  scroll: { flexGrow: 1, justifyContent: "center", paddingHorizontal: 21, paddingTop: 24, paddingBottom: 28 },
  top: { alignItems: "center", marginBottom: 25 },
  logoMark: { width: 52, height: 52, borderRadius: 17, backgroundColor: INK, alignItems: "center", justifyContent: "center", marginBottom: 12, borderWidth: 1, borderColor: GOLD },
  logoMarkText: { color: GOLD, fontSize: 27, fontWeight: "900" },
  brand: { color: INK, fontSize: 27, fontWeight: "900", letterSpacing: 3 },
  brandDot: { color: GOLD },
  tagline: { color: MUTED, fontSize: 9, fontWeight: "700", letterSpacing: 2.6, marginTop: 4 },
  card: { backgroundColor: "#FFFFFF", borderRadius: 23, padding: 20, borderWidth: 1, borderColor: "#ECEBE5" },
  modeSwitch: { flexDirection: "row", backgroundColor: "#F4F3EF", padding: 4, borderRadius: 13, marginBottom: 24 },
  modeButton: { flex: 1, alignItems: "center", paddingVertical: 11, borderRadius: 10 },
  modeButtonActive: { backgroundColor: INK },
  modeText: { color: MUTED, fontSize: 12, fontWeight: "700" },
  modeTextActive: { color: "#FFFFFF" },
  title: { color: INK, fontSize: 24, fontWeight: "800", letterSpacing: -0.6 },
  subtitle: { color: MUTED, fontSize: 12, marginTop: 6, marginBottom: 21 },
  methodSwitch: { flexDirection: "row", gap: 9, marginBottom: 18 },
  methodButton: { borderWidth: 1, borderColor: "#E8E6DE", paddingHorizontal: 15, paddingVertical: 8, borderRadius: 20 },
  methodActive: { backgroundColor: "#F3EBD9", borderColor: "#E3D3B1" },
  methodText: { color: MUTED, fontSize: 11, fontWeight: "700" },
  methodTextActive: { color: "#765A26" },
  label: { color: "#5F5D56", fontSize: 9, fontWeight: "900", letterSpacing: 1.2, marginBottom: 8, marginTop: 13 },
  input: { borderWidth: 1, borderColor: "#E8E6DE", backgroundColor: "#FDFCFA", borderRadius: 12, paddingHorizontal: 14, paddingVertical: 13, color: INK, fontSize: 13 },
  helper: { color: MUTED, fontSize: 10, marginTop: 6 },
  forgot: { alignSelf: "flex-end", marginTop: 12 },
  forgotText: { color: "#98732F", fontSize: 11, fontWeight: "700" },
  primaryButton: { backgroundColor: INK, borderRadius: 13, paddingVertical: 15, paddingHorizontal: 17, marginTop: 23, flexDirection: "row", justifyContent: "center", alignItems: "center" },
  primaryText: { color: "#FFFFFF", fontSize: 13, fontWeight: "800" },
  arrow: { color: GOLD, fontSize: 18, fontWeight: "800", position: "absolute", right: 17 },
  googleDivider: { flexDirection: "row", alignItems: "center", gap: 12, marginTop: 19, marginBottom: 14 },
  googleLine: { flex: 1, height: 1, backgroundColor: "#E8E6DE" },
  googleOr: { color: "#A6A298", fontSize: 9, fontWeight: "800", letterSpacing: 1 },
  googleButton: { borderWidth: 1, borderColor: "#E2E0D9", backgroundColor: "#FFFFFF", borderRadius: 13, paddingVertical: 13, paddingHorizontal: 16, flexDirection: "row", alignItems: "center", justifyContent: "center" },
  googleG: { color: "#4285F4", fontSize: 17, fontWeight: "900", position: "absolute", left: 17 },
  googleText: { color: INK, fontSize: 12, fontWeight: "800" },
  previewNotice: { backgroundColor: "#F5F0E4", borderRadius: 12, padding: 12, marginTop: 16 },
  noticeTitle: { color: "#755A27", fontSize: 10, fontWeight: "900", marginBottom: 4 },
  noticeCopy: { color: "#746D5D", fontSize: 10, lineHeight: 15 },
  footer: { textAlign: "center", color: "#A6A298", fontSize: 8, fontWeight: "800", letterSpacing: 1.7, marginTop: 22 },
});
