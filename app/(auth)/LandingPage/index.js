import {
  toggle_hasSelectedFarmType,
  toggleFarmType,
} from "app-redux/features/App/AppSlice";
import AppText from "components/AppText/AppText";
import { IS_TRAINING } from "constants/ENV";
import { APP_COLOR_600, WHITE_COLOR } from "constants/Variables";
import { useRouter } from "expo-router";
import { useEffect, useRef, useState } from "react";
import {
  Animated,
  Dimensions,
  StyleSheet,
  TouchableOpacity,
  View,
} from "react-native";
import { ActivityIndicator } from "react-native-paper";
import { SafeAreaView } from "react-native-safe-area-context";
import { useDispatch } from "react-redux";
import { getOfflineData, storeDataOffline } from "services/OfflineSTorage";

const { width, height } = Dimensions.get("window");

export default function LandingPage() {
  let navigation = useRouter();
  const scaleAnim = useRef(new Animated.Value(1)).current; // start at normal size
  let [ShowGetStarted, Set_ShowGetStarted] = useState(true);
  let [loading, SetLoading] = useState(true);
  let dispatch = useDispatch();

  const isTablet = width >= 600;
  let get_ShowGetStarted = async () => {
    SetLoading(true);
    let data = await getOfflineData("@ShowGetStarted");

    if (data !== null) {
      SetLoading(false);
      Set_ShowGetStarted(data);
      if (data === false) {
      } else {
      }
    } else {
      SetLoading(false);
      Set_ShowGetStarted(null);
    }
  };

  let get_FarmType = async () => {
    SetLoading(true);
    let data = await getOfflineData("@farmType");

    if (data !== null) {
      SetLoading(false);
      dispatch(toggle_hasSelectedFarmType(true));
      dispatch(toggleFarmType(data));
    } else {
      SetLoading(false);
      dispatch(toggleFarmType(null));
      dispatch(toggle_hasSelectedFarmType(false));
    }
  };

  useEffect(() => {
    setTimeout(
      async () => {
        await get_FarmType();
        await get_ShowGetStarted();
      },
      IS_TRAINING ? 100 : 1000,
    );
  }, []);

  let handleGetStarted = async () => {
    await storeDataOffline("@ShowGetStarted", false);

    // return 0;
    navigation.replace("Login");
  };

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(scaleAnim, {
          toValue: 1.3, // zoom in
          duration: 12000,
          useNativeDriver: true,
        }),
        Animated.timing(scaleAnim, {
          toValue: 1, // zoom out
          duration: 12000,
          useNativeDriver: true,
        }),
      ]),
    ).start();
  }, []);

  let image_url = isTablet ? "" : "";

  return (
    <SafeAreaView style={styles.container}>
      <Animated.Image
        source={
          !isTablet
            ? require("assets/images/agp.jpg")
            : require("assets/images/agp2.jpg")
        }
        style={[styles.background, { transform: [{ scale: scaleAnim }] }]}
        resizeMode="cover"
      />
      {loading ? (
        <View style={styles.overlay2}>
          <ActivityIndicator color="#fff" />
        </View>
      ) : (
        <View
          style={{ ...styles.overlay, paddingHorizontal: isTablet ? 100 : 20 }}
        >
          <AppText
            style={{
              color: "#FFFFFF",
              fontSize: 26,
              textAlign: "center",
              fontFamily: "Poppins-SemiBold",
              letterSpacing: 0.4,
              lineHeight: 34,
            }}
          >
            Welcome to Farmer Self Registration
          </AppText>

          {/* INSTANCE LABEL */}
          <AppText
            style={{
              color: IS_TRAINING ? "#FACC15" : "#34D399",
              marginTop: 6,
              textAlign: "center",
              fontFamily: "Poppins-SemiBold",
              fontSize: 14,
              letterSpacing: 1,
            }}
          >
            {IS_TRAINING ? "TRAINING INSTANCE" : "LIVE INSTANCE"}
          </AppText>

          <AppText
            style={{
              color: "rgba(255,255,255,0.85)",
              marginTop: 12,
              textAlign: "center",
              fontSize: 15,
              fontFamily: "Poppins-Regular",
              letterSpacing: 0.3,
            }}
          >
            Empowering Youth, Modernizing Agriculture
          </AppText>

          <TouchableOpacity
            onPress={() => handleGetStarted()}
            activeOpacity={0.85}
            style={{
              backgroundColor: APP_COLOR_600,
              paddingVertical: 16,
              borderRadius: 100,
              marginTop: 22,
              justifyContent: "center",
              alignItems: "center",
              width: "100%",
              shadowColor: "#000",
              shadowOpacity: 0.25,
              shadowRadius: 10,
              elevation: 4,
            }}
          >
            <AppText
              style={{
                color: WHITE_COLOR,
                fontFamily: "Poppins-SemiBold",
                fontSize: 15,
                letterSpacing: 1,
              }}
            >
              GET STARTED
            </AppText>
          </TouchableOpacity>
        </View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  background: {
    width,
    height,
    position: "absolute",
  },
  overlay: {
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "rgba(0,0,0,0.6)", // fixed extra comma issue
    height: height / 3,
    position: "absolute",
    width,
    bottom: 0,
    paddingBottom: 30,
    padding: 20,
  },

  overlay2: {
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "rgba(0,0,0,0.2)", // fixed extra comma issue
    height: height,
    width,
    zIndex: 100,
  },
});
