import * as Application from "expo-application";
import * as Device from "expo-device";

const getDeviceDetails = async () => {
  const deviceDetails = {
    // closest equivalent to DeviceInfo.getDeviceId()
    deviceId: Device.modelId ?? Device.modelName,

    // replacement for getUniqueId()
    // NOTE: changes after reinstall (privacy-safe)
    uniqueId: Application.androidId ?? "unknown",

    // device name
    deviceName: Device.deviceName,

    // brand
    brand: Device.brand,

    // model
    model: Device.modelName,

    // OS name
    systemName: Device.osName,

    // OS version
    systemVersion: Device.osVersion,

    // manufacturer (Expo doesn't expose exact manufacturer API)
    manufacturer: Device.manufacturer ?? Device.brand,

    // build number
    buildNumber: Application.nativeBuildVersion,

    // bundle/package id
    bundleId: Application.applicationId,

    // emulator check
    isEmulator: !Device.isDevice,

    // tablet detection
    isTablet: Device.deviceType === Device.DeviceType.TABLET,
  };

  return deviceDetails;
};

export default getDeviceDetails;
