import { checkSaveDataTrue } from "app-redux/features/App/AppSlice";
import {
  loginUser,
  preloadOfflineUser,
  verifyOTP,
} from "app-redux/features/App/AuthSlice";
import AppText from "components/AppText/AppText";
import FormTextInput from "components/FormRenderer/FormTextInput";
import { ISLIVE_INSTANCE } from "constants/ENV";
import {
  APP_COLOR_100,
  APP_COLOR_600,
  DARK_MODE_CONTAINER,
  DARK_MODE_view,
  GRAY_COLOR_FOUR,
  OFFLINE_DATA,
  WHITE_COLOR,
} from "constants/Variables";
import { useRouter } from "expo-router";
import { useEffect, useState } from "react";
import {
  Alert,
  Appearance,
  Dimensions,
  Image,
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  TouchableOpacity,
  View,
} from "react-native";
import { OtpInput } from "react-native-otp-entry";
import { ActivityIndicator } from "react-native-paper";
import { SafeAreaView } from "react-native-safe-area-context";
import { useDispatch, useSelector } from "react-redux";
import {
  getOfflineData,
  removeValueFromOffline,
  storeDataOffline,
} from "services/OfflineSTorage";

const { width } = Dimensions.get("window");
const Login = () => {
  let navigation = useRouter();
  // const colorScheme = useColorScheme();
  const isTablet = width >= 600;

  const colorScheme = Appearance.getColorScheme();
  let isDarkMode = colorScheme === "dark" ? true : false;

  const [phone, setPhone] = useState(null);
  const [password, setPassword] = useState(null);
  const [userDetails, setUserDetails] = useState(false);
  const [secureTextEntry, SetsecureTextEntry] = useState(true);
  const [showOTP, setShowOTP] = useState(false);
  const [otp, setotp] = useState(null);
  const [isLoading, SetIsLoading] = useState(null);
  const [otpError, set_otpError] = useState(null);
  const version = null;
  const [currentUser, set_currentUser] = useState(null);
  const [currentUser2, set_currentUser2] = useState(null);
  const [keyboardVisible, setKeyboardVisible] = useState(false);

  let AuthData = useSelector((state) => state.authData);
  let appData = useSelector((state) => state.appData);

  let { loginState, loadingUser, offlineUserState } = AuthData;
  let dispatch = useDispatch();

  let getOfflineNewApFarmerData = async () => {
    let data = await getOfflineData("@newAPFarmers");
    console.log({ data });
    console.log("-------------------");

    if (data) {
      // set_page_farmers(data?.farmers);
      // set_farmersData(data?.farmers);
      // dispatch(saveOfflineNewAPFarmers(data));
      // handleOfflineSaving(data)
      // SetHasLoadedOffline(true)
    } else {
      console.err("Cannot get data");
    }
  };

  let [loadingCurrentUser, set_loadingCurrentUser] = useState(true);

  let getCurrentUSer = async () => {
    set_loadingCurrentUser(true);
    set_currentUser(null);

    // return 0
    let data = await getOfflineData(OFFLINE_DATA[3]);
    let data_2 = await getOfflineData(OFFLINE_DATA[4]);
    // Alert.alert("data",data)
    // console.log({data_2})
    if (data) {
      set_loadingCurrentUser(false);

      set_currentUser(data);
      set_currentUser2(data_2);
      setPhone(data_2);
    } else {
      set_loadingCurrentUser(false);

      // Alert.alert(0)
    }
  };

  useEffect(() => {
    const showSubscription = Keyboard.addListener("keyboardDidShow", () => {
      setKeyboardVisible(true);
    });

    const hideSubscription = Keyboard.addListener("keyboardDidHide", () => {
      setKeyboardVisible(false);
    });

    return () => {
      showSubscription.remove();
      hideSubscription.remove();
    };
  }, []);

  useEffect(() => {
    getCurrentUSer();
    // startSmsListener();
  }, []);

  let clearCurrenUser = async () => {
    // Alert.alert(0)

    await removeValueFromOffline(OFFLINE_DATA[3]);
    await removeValueFromOffline(OFFLINE_DATA[4]);
    await removeValueFromOffline("@ShowGetStarted");

    set_currentUser(null);
    set_currentUser2(null);
    setPhone(null);
    navigation.replace("Landing");
  };

  const handleLogin = async (isContinue = false) => {
    if (!phone) return;
    dispatch(checkSaveDataTrue());

    // getOfflineNewApFarmerData()
    // return 0
    set_otpError(null);
    if (isContinue) {
      setPhone(currentUser2);
    }
    let data = {
      // query: password,
      query: phone || currentUser2,
    };
    // Alert.alert("hehe",currentUser2)
    await storeDataOffline(OFFLINE_DATA[4], data?.query);

    dispatch(loginUser(data))
      .unwrap()
      .then((res) => {
        console.log({ res });
        if (res.status === 1) {
          setUserDetails(res);
          setShowOTP(true);
        } else {
          Alert.alert("Message", res?.message || "Login failed");
        }
      })
      .catch((e) => {
        Alert.alert("Error", e?.message || "Something went wrong.");
      });
  };
  const handleVerifyOtp = async (text) => {
    set_otpError(null);
    SetIsLoading(true);

    let data = {
      otp: text,
      phone_number: phone,
      profile: userDetails?.data?.record_id,
    };

    dispatch(verifyOTP(data))
      .unwrap()
      .then(async (res) => {
        SetIsLoading(false);

        // alert(JSON.stringify(res))
        console.log(res);
        console.log("res");

        // console.log(res)
        if (res.status === 1) {
          // alert(res.message)
          console.log(res);

          await storeDataOffline(OFFLINE_DATA[0], res);
          await storeDataOffline(OFFLINE_DATA[3], res);
          await storeDataOffline("@lastLogin", new Date());

          dispatch(preloadOfflineUser(res));
          setShowOTP(false);
          navigation.replace("SelectApp");
          // navigation.navigate("Home")
          // navigateHome();
          // Alert.alert('Success', res.message, [
          //   {text: 'OK', onPress: () => navigation.navigate('Sign In')},
          // ]);
        } else {
          set_autoFocus(true);
          Alert.alert("Message", res.message, [
            { text: "OK", onPress: () => console.log("Sign In") },
          ]);
          // alert(res.message)
        }
      })
      .catch((e) => {
        SetIsLoading(false);

        console.log({ e });
        if (e?.message) {
          set_otpError(e?.message);
        } else {
          if (e?.error) {
            if (e?.error?.includes("No assigned")) {
              set_otpError(`${e?.error} Consult your supervisor.`);
            } else {
              set_otpError(e?.error);
            }
          } else {
            set_otpError("Error happened try again");
          }
        }
        set_autoFocus(true);

        // {
        //   e?.message &&
        //   Alert.alert('Error', e?.message,);
        // }

        // if (e?.message) {
        //   console.log("Error!")

        //   Alert.alert('Error', e.message, [
        //     {text: 'OK', onPress: () => console.log('Sign In')},
        //   ]);
        // } else {
        //   console.log("Not Error!")

        //   Alert.alert('Error', JSON.stringify(e), [
        //     {text: 'OK', onPress: () => console.log('Sign In')},
        //   ]);
        // }
      });
  };

  useEffect(() => {
    if (otp && otp.length === 4) {
      // handleVerifyOtp();
    }
  }, [otp]);

  if (loadingCurrentUser) return;

  return (
    <SafeAreaView
      style={{
        flex: 1,
        backgroundColor: isDarkMode ? DARK_MODE_CONTAINER : WHITE_COLOR,
        paddingHorizontal: isTablet ? 100 : 5,
      }}
    >
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <ScrollView
          keyboardShouldPersistTaps="always"
          contentContainerStyle={{ flexGrow: 1 }}
          style={{
            backgroundColor: isDarkMode ? DARK_MODE_CONTAINER : WHITE_COLOR,
          }}
        >
          <View
            style={{ padding: 15, flex: 1, justifyContent: "space-between" }}
          >
            {!keyboardVisible && !showOTP && (
              <View
                style={{
                  flexDirection: "row",
                  justifyContent: "space-between",
                  backgroundColor: isDarkMode ? WHITE_COLOR : WHITE_COLOR,
                  borderRadius: 10,
                  overflow: "hidden",
                  padding: 5,
                }}
              >
                <Image
                  style={{ height: 50, width: 50 }}
                  resizeMode="cover"
                  source={require("assets/images/emblem.png")}
                />
                <Image
                  style={{ height: 50, width: 50 }}
                  resizeMode="cover"
                  source={require("assets/images/cog.png")}
                />
              </View>
            )}

            <View>
              <View>
                {showOTP ? (
                  <View
                    style={{
                      height: "100%",
                      display: "flex",
                      marginTop: 50,
                      // justifyContent:"center"
                    }}
                  >
                    <AppText
                      style={{
                        textAlign: "center",
                        marginVertical: 10,
                        // fontSize: 17,
                      }}
                    >
                      {/* Enter the OTP */}

                      {userDetails?.message && <>{userDetails.message}</>}
                    </AppText>
                    <OtpInput
                      numberOfDigits={4}
                      focusColor={APP_COLOR_600}
                      autoFocus={true}
                      hideStick={true}
                      placeholder="******"
                      blurOnFilled={true}
                      disabled={isLoading || loginState.loading}
                      type="numeric"
                      secureTextEntry={false}
                      focusStickBlinkingDuration={500}
                      onFocus={() => console.log("Focused")}
                      onBlur={() => console.log("Blurred")}
                      onTextChange={(text) => setotp(text)}
                      onFilled={(text) => handleVerifyOtp(text)}
                      textInputProps={{
                        accessibilityLabel: "One-Time Password",
                      }}
                      theme={{
                        // containerStyle: styles.container,
                        // pinCodeContainerStyle: styles.pinCodeContainer,
                        pinCodeTextStyle: {
                          color: isDarkMode ? WHITE_COLOR : GRAY_COLOR_FOUR,
                        },
                        // focusStickStyle: styles.focusStick,
                        // focusedPinCodeContainerStyle: styles.activePinCodeContainer,
                        // placeholderTextStyle: styles.placeholderText,
                        // filledPinCodeContainerStyle: styles.filledPinCodeContainer,
                        // disabledPinCodeContainerStyle: styles.disabledPinCodeContainer,
                      }}
                    />

                    {otpError && (
                      <AppText
                        style={{
                          marginTop: 10,
                          color: "orange",
                        }}
                      >
                        {otpError}
                      </AppText>
                    )}

                    {/* <AppText>
                      Error: {otpError}
                    </AppText> */}

                    {loginState.loading || isLoading ? (
                      <ActivityIndicator
                        style={{ marginTop: 20 }}
                        color={APP_COLOR_600}
                      ></ActivityIndicator>
                    ) : (
                      <View
                        style={{
                          display: "flex",
                          flexDirection: "row",
                          justifyContent: "space-between",
                          gap: 5,
                          marginTop: 20,
                        }}
                      >
                        <TouchableOpacity
                          style={{
                            // backgroundColor: APP_COLOR_600,
                            borderWidth: 1,
                            borderColor: APP_COLOR_600,
                            padding: 10,
                            borderRadius: 10,
                            marginTop: 10,
                            justifyContent: "center",
                            alignItems: "center",
                            width: "50%",
                          }}
                          disabled={loginState.loading || isLoading}
                          onPress={() => setShowOTP(false)}
                        >
                          {loginState.loading || isLoading ? (
                            <ActivityIndicator color="green" />
                          ) : (
                            <AppText style={{ color: APP_COLOR_600 }}>
                              Back
                            </AppText>
                          )}
                        </TouchableOpacity>
                        <TouchableOpacity
                          style={{
                            backgroundColor: APP_COLOR_600,
                            padding: 10,
                            borderRadius: 10,
                            marginTop: 10,
                            justifyContent: "center",
                            alignItems: "center",
                            width: "50%",
                          }}
                          disabled={loginState.loading || !phone || isLoading}
                          onPress={() => handleVerifyOtp()}
                        >
                          {loginState.loading || isLoading ? (
                            <ActivityIndicator color="white" />
                          ) : (
                            <AppText style={{ color: WHITE_COLOR }}>
                              Submit
                            </AppText>
                          )}
                        </TouchableOpacity>
                      </View>
                    )}
                  </View>
                ) : (
                  // <FormTextInput
                  // label={"Enter the OTP"}
                  // editable={!isLoading}
                  //   placeholder="Enter the OTP"
                  //   value={otp}
                  //   keyboardType="numeric"
                  //   onChange={setotp}
                  // />
                  <>
                    <AppText
                      style={{
                        textAlign: "center",
                        marginVertical: 10,
                        fontSize: 17,
                        fontFamily: "Poppins-SemiBold",
                      }}
                    >
                      {/* PHLFW-KYF */}
                      {/* KIAMIS */}
                      Agripreneur platform (KYF)
                    </AppText>
                    <View
                      style={{
                        alignSelf: "center",
                        paddingHorizontal: 14,
                        paddingVertical: 6,
                        borderRadius: 4,
                        marginBottom: 15,
                        opacity: 0.7,

                        backgroundColor: ISLIVE_INSTANCE
                          ? isDarkMode
                            ? DARK_MODE_view
                            : "rgba(255,140,0,0.10)"
                          : isDarkMode
                            ? DARK_MODE_view
                            : "rgba(0,150,255,0.10)",

                        borderWidth: 1,
                        borderColor: !ISLIVE_INSTANCE ? "#ff8c00" : "#0096ff",
                      }}
                    >
                      <AppText
                        style={{
                          fontSize: 12,
                          letterSpacing: 0.6,
                          fontFamily: "Poppins-SemiBold",
                          color: !ISLIVE_INSTANCE ? "#ff8c00" : "#0096ff",
                        }}
                      >
                        {ISLIVE_INSTANCE
                          ? "LIVE INSTANCE"
                          : "TRAINING INSTANCE"}{" "}
                        - v{version}
                      </AppText>
                    </View>

                    {currentUser ? (
                      <>
                        <View
                          style={{
                            // marginBottom: 10,
                            display: "flex",
                            justifyContent: "center",
                            alignItems: "center",
                            padding: 10,

                            // elevation:10,
                          }}
                        >
                          <View
                            style={{
                              borderColor: APP_COLOR_100,
                              borderWidth: 2,
                              // padding:10,
                              borderRadius: 100,
                              overflow: "hidden",
                              elavation: 2,
                              // borderStyle:"dotted",
                              padding: 5,
                            }}
                          >
                            <View
                              style={{
                                // borderColor: WHITE_COLOR,
                                // borderWidth: 2,
                                // padding:10,
                                borderRadius: 100,
                                overflow: "hidden",
                                elavation: 2,
                                // borderStyle:"dotted"
                              }}
                            >
                              <Image
                                source={{
                                  uri: currentUser?.data?.availability_object
                                    ?.passport_photo_url,
                                }}
                                style={{
                                  height: width * 0.27,
                                  width: width * 0.27,
                                  elavation: 2,
                                  // borderColor:APP_COLOR_200,borderWidth:1,
                                }}
                              />
                            </View>
                          </View>

                          {/* <AppText style={{marginTop:10,fontSize:12,fontFamily:"Poppins-Light"}}>Scan the QR code to get full details of AP</AppText> */}

                          <AppText
                            style={{
                              marginTop: 10,
                              fontFamily: "Poppins-Medium",
                              textAlign: "center",
                            }}
                            numberOfLines={2}
                          >
                            Proceed with {currentUser?.data?.agripreneur_name} -{" "}
                            {currentUser2}
                          </AppText>
                        </View>

                        <View
                          style={{
                            display: "flex",
                            flexDirection: "row",
                            justifyContent: "space-between",
                            gap: 10,
                            marginTop: 20,
                          }}
                        >
                          <TouchableOpacity
                            style={{
                              // backgroundColor: APP_COLOR_600,
                              borderWidth: 1,
                              borderColor: APP_COLOR_600,
                              padding: 10,
                              borderRadius: 100,
                              marginTop: 10,
                              justifyContent: "center",
                              alignItems: "center",
                              width: "50%",
                              opacity:
                                loginState.loading || isLoading ? 0.5 : 1,
                            }}
                            disabled={loginState.loading || isLoading}
                            onPress={() => clearCurrenUser()}
                          >
                            {loginState.loading || isLoading ? (
                              <></>
                            ) : (
                              // <ActivityIndicator color="green" />
                              <AppText style={{ color: APP_COLOR_600 }}>
                                Clear
                              </AppText>
                            )}
                          </TouchableOpacity>
                          <TouchableOpacity
                            style={{
                              backgroundColor: APP_COLOR_600,
                              padding: 10,
                              borderRadius: 100,
                              marginTop: 10,
                              justifyContent: "center",
                              alignItems: "center",
                              width: "50%",
                            }}
                            disabled={loginState.loading || !phone || isLoading}
                            onPress={() => handleLogin(true)}
                          >
                            {loginState.loading || isLoading ? (
                              <ActivityIndicator color="white" />
                            ) : (
                              <AppText style={{ color: WHITE_COLOR }}>
                                Login
                              </AppText>
                            )}
                          </TouchableOpacity>
                        </View>

                        {/* <AppText>
                        Proceed with  
                        {JSON.stringify(currentUser)}
                      </AppText> */}
                      </>
                    ) : (
                      <>
                        {!offlineUserState?.isLoggedIn && (
                          <>
                            <Image
                              style={{
                                height: keyboardVisible ? 120 : 220,
                                width: "100%",
                                borderRadius: 20,
                                marginBottom: 10,
                              }}
                              resizeMode="cover"
                              source={
                                isTablet
                                  ? require("assets/images/agp2.jpg")
                                  : require("assets/images/agp2.jpg")
                              }
                              // require('assets/images/landingimage.webp')
                            />

                            <FormTextInput
                              onSubmitEditing={() => {
                                handleLogin();
                              }}
                              style={{
                                paddingHorizontal: 20,
                              }}
                              autoFocus={true}
                              editable={!loginState.loading && !isLoading}
                              // editable={false}
                              placeholder="Enter your Phone or ID number"
                              value={phone}
                              keyboardType="phone-pad"
                              onChange={setPhone}
                            />
                            {/* <FormTextInput
                      placeholder="Enter ID number"
                      value={password}
                      keyboardType="numeric"
                      onChange={setPassword}
                      secureTextEntry
                    /> */}
                            <TouchableOpacity
                              style={{
                                backgroundColor: APP_COLOR_600,
                                padding: 10,
                                borderRadius: 100,
                                marginTop: 10,
                                justifyContent: "center",
                                alignItems: "center",
                              }}
                              disabled={
                                loginState.loading || !phone || isLoading
                              }
                              onPress={() => handleLogin()}
                            >
                              {loginState.loading || isLoading ? (
                                <ActivityIndicator color="white" />
                              ) : (
                                <AppText style={{ color: WHITE_COLOR }}>
                                  Login
                                </AppText>
                              )}
                            </TouchableOpacity>
                          </>
                        )}
                      </>
                    )}

                    {/* <TouchableOpacity
                    onPress={()=>{

                    }}
                    >
                      <AppText>
                       Go To Login Page
                      </AppText>
                    </TouchableOpacity> */}
                  </>
                )}
              </View>
            </View>

            {!keyboardVisible && !showOTP && (
              <View
                style={{
                  flexDirection: "row",
                  justifyContent: "space-between",
                  backgroundColor: isDarkMode ? WHITE_COLOR : WHITE_COLOR,
                  borderRadius: 10,
                  overflow: "hidden",
                  padding: 5,
                }}
              >
                <Image
                  style={{ height: 50, width: 50 }}
                  resizeMode="contain"
                  source={require("assets/images/kalro.png")}
                />
                <Image
                  style={{ height: 50, width: 50 }}
                  resizeMode="cover"
                  source={require("assets/images/fsrp.png")}
                />
                <Image
                  style={{ height: 50, width: 50 }}
                  resizeMode="cover"
                  source={require("assets/images/navcdp.png")}
                />
                <Image
                  style={{ height: 50, width: 50 }}
                  resizeMode="cover"
                  source={require("assets/images/worldbank.png")}
                />
                <Image
                  style={{ height: 50, width: 50 }}
                  resizeMode="contain"
                  source={require("assets/images/knbs.jpeg")}
                />
              </View>
            )}
            {/* <TouchableOpacity onPress={clearCurrenUser}>
                          <AppText>
                            clearCurrenUser 
                          </AppText>
                        </TouchableOpacity>
            */}
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default Login;
