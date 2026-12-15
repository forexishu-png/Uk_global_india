import React, { useState } from "react";
import {
  SafeAreaView, ScrollView, StatusBar, StyleSheet, Text, TouchableOpacity, View,
} from "react-native";
import { isSupabaseConfigured } from "./src/lib/supabase";

type Tab = "Home" | "Orders" | "Activity" | "Profile";

const GOLD = "#C49A43";
const INK = "#171717";
const MUTED = "#77766F";
const BG = "#F7F7F4";

function ActionCard({ title, subtitle, symbol }: { title: string; subtitle: string; symbol: string }) {
  return (
    <TouchableOpacity activeOpacity={0.82} style={styles.actionCard}>
      <View style={styles.actionIcon}><Text style={styles.actionSymbol}>{symbol}</Text></View>
      <Text style={styles.actionTitle}>{title}</Text>
      <Text style={styles.actionSubtitle}>{subtitle}</Text>
    </TouchableOpacity>
  );
}

export default function App() {
  const [tab, setTab] = useState<Tab>("Home");

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="dark-content" backgroundColor={BG} />
      <View style={styles.header}>
        <View>
          <Text style={styles.brand}>PAYLEX<Text style={styles.brandDot}>.</Text></Text>
          <Text style={styles.tagline}>BUY · SELL · GROW</Text>
        </View>
        <TouchableOpacity style={styles.avatar}><Text style={styles.avatarText}>P</Text></TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        {tab === "Home" ? (
          <>
            <View style={styles.welcomeRow}>
              <View><Text style={styles.eyebrow}>YOUR FINANCIAL WORKSPACE</Text><Text style={styles.heading}>Welcome to Paylex</Text></View>
            </View>
            <View style={styles.hero}>
              <View style={styles.heroTop}><Text style={styles.heroLabel}>PAYLEX ACCOUNT</Text><View style={styles.statusPill}><View style={styles.statusDot}/><Text style={styles.statusText}>SECURE ACCESS</Text></View></View>
              <Text style={styles.heroTitle}>One place.{ "\n" }More possibilities.</Text>
              <Text style={styles.heroCopy}>Manage your account, track requests and stay updated.</Text>
              <View style={styles.heroLine}/>
              <Text style={styles.heroFoot}>PAYLEX  ·  BUY SELL AND GROW</Text>
            </View>

            <Text style={styles.sectionTitle}>Quick access</Text>
            <View style={styles.actionGrid}>
              <ActionCard title="Buy" subtitle="Explore buy requests" symbol="↘"/>
              <ActionCard title="Sell" subtitle="Explore sell requests" symbol="↗"/>
              <ActionCard title="My orders" subtitle="Track order updates" symbol="▤"/>
              <ActionCard title="Support" subtitle="Get account assistance" symbol="?"/>
            </View>

            <View style={styles.notice}>
              <Text style={styles.noticeTitle}>Account setup</Text>
              <Text style={styles.noticeCopy}>Sign-in, account verification and service availability will be enabled after the production configuration and security review.</Text>
            </View>
            <Text style={styles.sectionTitle}>App connection</Text>
            <View style={styles.connection}>
              <View style={[styles.connectionDot, { backgroundColor: isSupabaseConfigured ? "#25865A" : GOLD }]}/>
              <View style={{flex: 1}}><Text style={styles.connectionTitle}>Supabase</Text><Text style={styles.connectionCopy}>{isSupabaseConfigured ? "Configuration detected" : "Waiting for project API key configuration"}</Text></View>
              <Text style={styles.connectionState}>{isSupabaseConfigured ? "READY" : "SETUP"}</Text>
            </View>
          </>
        ) : (
          <View style={styles.emptyState}>
            <View style={styles.emptyIcon}><Text style={styles.emptySymbol}>{tab === "Orders" ? "▤" : tab === "Activity" ? "◷" : "◎"}</Text></View>
            <Text style={styles.heading}>{tab}</Text>
            <Text style={styles.emptyCopy}>This section is part of the Paylex mobile foundation. It will be connected to verified production services in the next implementation phase.</Text>
          </View>
        )}
      </ScrollView>

      <View style={styles.bottomNav}>
        {(["Home", "Orders", "Activity", "Profile"] as Tab[]).map((item) => (
          <TouchableOpacity key={item} style={styles.navItem} onPress={() => setTab(item)}>
            <Text style={[styles.navGlyph, tab === item && styles.navActive]}>{item === "Home" ? "⌂" : item === "Orders" ? "▤" : item === "Activity" ? "◷" : "◎"}</Text>
            <Text style={[styles.navLabel, tab === item && styles.navLabelActive]}>{item}</Text>
          </TouchableOpacity>
        ))}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: BG },
  header: { paddingHorizontal: 22, paddingTop: 12, paddingBottom: 14, flexDirection: "row", alignItems: "center", justifyContent: "space-between" },
  brand: { color: INK, fontSize: 25, fontWeight: "900", letterSpacing: 2.2 },
  brandDot: { color: GOLD },
  tagline: { color: MUTED, fontSize: 9, fontWeight: "700", letterSpacing: 2.4, marginTop: 2 },
  avatar: { height: 42, width: 42, borderRadius: 15, backgroundColor: "#EDE6D7", alignItems: "center", justifyContent: "center", borderWidth: 1, borderColor: "#E1D4B8" },
  avatarText: { color: INK, fontSize: 17, fontWeight: "800" },
  content: { paddingHorizontal: 20, paddingBottom: 28 },
  welcomeRow: { marginTop: 12, marginBottom: 17 },
  eyebrow: { color: GOLD, fontSize: 9, letterSpacing: 1.8, fontWeight: "800", marginBottom: 7 },
  heading: { color: INK, fontSize: 24, fontWeight: "800", letterSpacing: -0.5 },
  hero: { backgroundColor: INK, borderRadius: 23, padding: 21, overflow: "hidden" },
  heroTop: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  heroLabel: { color: "#C8C4B9", fontSize: 9, fontWeight: "800", letterSpacing: 1.7 },
  statusPill: { flexDirection: "row", alignItems: "center", backgroundColor: "#2A2A26", paddingHorizontal: 9, paddingVertical: 6, borderRadius: 20 },
  statusDot: { height: 6, width: 6, borderRadius: 3, backgroundColor: "#7BC39A", marginRight: 6 },
  statusText: { color: "#E5E0D4", fontSize: 8, fontWeight: "800", letterSpacing: 0.8 },
  heroTitle: { color: "#FFFFFF", fontSize: 29, fontWeight: "800", lineHeight: 35, marginTop: 25 },
  heroCopy: { color: "#B9B6AD", fontSize: 12, lineHeight: 19, marginTop: 9, maxWidth: 250 },
  heroLine: { height: 1, backgroundColor: "#393832", marginTop: 22, marginBottom: 12 },
  heroFoot: { color: GOLD, fontSize: 8, fontWeight: "800", letterSpacing: 1.4 },
  sectionTitle: { color: INK, fontSize: 16, fontWeight: "800", marginTop: 25, marginBottom: 13 },
  actionGrid: { flexDirection: "row", flexWrap: "wrap", justifyContent: "space-between" },
  actionCard: { width: "48.2%", backgroundColor: "#FFFFFF", borderRadius: 17, padding: 15, marginBottom: 11, borderWidth: 1, borderColor: "#ECEBE5", minHeight: 132 },
  actionIcon: { height: 34, width: 34, borderRadius: 11, backgroundColor: "#F3EBD9", alignItems: "center", justifyContent: "center", marginBottom: 12 },
  actionSymbol: { color: "#8D6B2D", fontSize: 19, fontWeight: "700" },
  actionTitle: { color: INK, fontSize: 14, fontWeight: "800" },
  actionSubtitle: { color: MUTED, fontSize: 10, marginTop: 5 },
  notice: { backgroundColor: "#F0EBDD", borderRadius: 16, padding: 16, marginTop: 8 },
  noticeTitle: { color: INK, fontSize: 13, fontWeight: "800" },
  noticeCopy: { color: "#68645A", fontSize: 11, lineHeight: 17, marginTop: 6 },
  connection: { backgroundColor: "#FFFFFF", borderRadius: 15, padding: 14, flexDirection: "row", alignItems: "center", borderWidth: 1, borderColor: "#ECEBE5" },
  connectionDot: { height: 8, width: 8, borderRadius: 4, marginRight: 11 },
  connectionTitle: { color: INK, fontWeight: "800", fontSize: 12 },
  connectionCopy: { color: MUTED, fontSize: 10, marginTop: 3 },
  connectionState: { color: GOLD, fontWeight: "900", fontSize: 9, letterSpacing: 1 },
  bottomNav: { flexDirection: "row", backgroundColor: "#FFFFFF", borderTopWidth: 1, borderTopColor: "#ECEBE5", paddingTop: 10, paddingBottom: 9, justifyContent: "space-around" },
  navItem: { alignItems: "center", minWidth: 58 },
  navGlyph: { fontSize: 21, color: "#A4A198" },
  navActive: { color: GOLD },
  navLabel: { fontSize: 9, color: MUTED, marginTop: 3, fontWeight: "600" },
  navLabelActive: { color: INK, fontWeight: "800" },
  emptyState: { alignItems: "center", paddingHorizontal: 24, paddingTop: 100 },
  emptyIcon: { width: 62, height: 62, borderRadius: 20, backgroundColor: "#F0EBDD", alignItems: "center", justifyContent: "center", marginBottom: 18 },
  emptySymbol: { fontSize: 27, color: "#8D6B2D" },
  emptyCopy: { color: MUTED, textAlign: "center", fontSize: 12, lineHeight: 19, marginTop: 9 },
});