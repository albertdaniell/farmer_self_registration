import CryptoJS from "crypto-js";
import * as Crypto from "expo-crypto";
import { InteractionManager } from "react-native";

/* ======================================================
   INTERACTION HELPER (Expo safe)
====================================================== */

export const waitForInteractions = () =>
  new Promise((resolve) => InteractionManager.runAfterInteractions(resolve));

/* ======================================================
   KEY GENERATION (PBKDF2 VERSION — SAME LOGIC)
====================================================== */

export const generateKey2 = async (password, salt, iterations, keyLength) => {
  try {
    // salt MUST be WordArray (utf8 safer than hex parse)
    const saltWord = CryptoJS.enc.Utf8.parse(salt);

    const key = CryptoJS.PBKDF2(password, saltWord, {
      keySize: keyLength / 32, // bits → words
      iterations,
      hasher: CryptoJS.algo.SHA256,
    });

    return key.toString(CryptoJS.enc.Hex); // 64 hex chars
  } catch (error) {
    throw error;
  }
};

/* ======================================================
   EXPO HASH-BASED KEY (Replacement for AES.pbkdf2)
====================================================== */

export const generateKey = async (password, salt, iterations, keyLength) => {
  let data = password + salt;

  for (let i = 0; i < iterations; i++) {
    data = await Crypto.digestStringAsync(
      Crypto.CryptoDigestAlgorithm.SHA256,
      data,
    );
  }

  // SHA256 already returns HEX
  // 256 bits = 64 hex chars
  return data.slice(0, keyLength / 4);
};

/* ======================================================
   RANDOM IV (Expo compatible)
====================================================== */

const generateIV = async () => {
  // Uint8Array from Expo crypto
  const randomBytes = await Crypto.getRandomBytesAsync(16);

  // Convert safely → CryptoJS WordArray
  const wordArray = CryptoJS.lib.WordArray.create(Array.from(randomBytes));

  return wordArray.toString(CryptoJS.enc.Hex);
};

/* ======================================================
   ENCRYPT (AES-256-CBC)
====================================================== */

const encryptData = async (text, key) => {
  if (typeof text !== "string") {
    throw new Error("encryptData expects a string");
  }

  if (!key || key.length !== 64) {
    throw new Error("Invalid AES-256 key length");
  }

  const ivHex = await generateIV();

  const encrypted = CryptoJS.AES.encrypt(text, CryptoJS.enc.Hex.parse(key), {
    iv: CryptoJS.enc.Hex.parse(ivHex),
    mode: CryptoJS.mode.CBC,
    padding: CryptoJS.pad.Pkcs7,
  });

  return {
    cipher: encrypted.ciphertext.toString(CryptoJS.enc.Base64),
    iv: ivHex,
  };
};

/* ======================================================
   DECRYPT
====================================================== */

const decryptData = async (encryptedData, key) => {
  try {
    const { cipher, iv } = encryptedData;

    if (!cipher || !iv) {
      throw new Error("Missing cipher or iv");
    }

    const decrypted = CryptoJS.AES.decrypt(
      {
        ciphertext: CryptoJS.enc.Base64.parse(cipher),
      },
      CryptoJS.enc.Hex.parse(key),
      {
        iv: CryptoJS.enc.Hex.parse(iv),
        mode: CryptoJS.mode.CBC,
        padding: CryptoJS.pad.Pkcs7,
      },
    );

    const result = decrypted.toString(CryptoJS.enc.Utf8);

    if (!result) {
      throw new Error("Decryption failed (empty result)");
    }

    return result;
  } catch (error) {
    throw error;
  }
};

const JsonToformData = (item) => {
  var form_data = new FormData();
  for (var key in item) {
    //check if item is an array

    if (Array.isArray(item[key])) {
      item[key].map((i) => {
        form_data.append(key, i);
      });
    } else {
      form_data.append(key, item[key]);
    }
  }

  return form_data;
};

const combineTwoFormData = (form1, form2) => {
  var form_data = form1;

  for (var pair of form2.entries()) {
    form_data.append(pair[0], pair[1]);
  }

  return form_data;
};

function convertDate(d, returnArray = false) {
  var parts = d.toString().split(" ");
  var months = {
    Jan: "01",
    Feb: "02",
    Mar: "03",
    Apr: "04",
    May: "05",
    Jun: "06",
    Jul: "07",
    Aug: "08",
    Sep: "09",
    Oct: "10",
    Nov: "11",
    Dec: "12",
  };
  return returnArray
    ? [parts[3], months[parts[1]], parts[2]]
    : parts[3] + "-" + months[parts[1]] + "-" + parts[2];
}

function FormatDate(d) {
  let date = new Date(d);
  var parts = date.toString().split(" ");

  var months = {
    Jan: "01",
    Feb: "02",
    Mar: "03",
    Apr: "04",
    May: "05",
    Jun: "06",
    Jul: "07",
    Aug: "08",
    Sep: "09",
    Oct: "10",
    Nov: "11",
    Dec: "12",
  };

  return d === undefined ? "" : `${parts[1]} ${parts[2]}, ${parts[3]}`;
}

let FormatDate2 = () => {
  const isoString = "2024-07-04T11:35:58.885Z";

  const date = new Date(isoString);

  const year = date.getFullYear();
  const month = (date.getMonth() + 1).toString().padStart(2, "0"); // Months are zero-indexed
  const day = date.getDate().toString().padStart(2, "0");

  const formattedDate = `${year}-${month}-${day}`;

  return formattedDate;
};

function isEmptyString(value) {
  return (
    value == null || (typeof value === "string" && value.trim().length === 0)
  );
}

function isValidURL(str) {
  // Regular expression to validate the URL
  const pattern = new RegExp(
    "^(https?:\\/\\/)?" + // protocol
      "((([a-zA-Z0-9]{1,256}\\.)+[a-zA-Z]{2,6})|" + // domain name and extension
      "((\\d{1,3}\\.){3}\\d{1,3}))" + // OR ip (v4) address
      "(\\:\\d{1,5})?" + // port
      "(\\/[-a-zA-Z0-9@:%_+.~#?&//=]*)?" + // path
      "(\\?[;&a-zA-Z0-9@:%_+.~#?&//=]*)?" + // query string
      "(\\#[-a-zA-Z0-9@:%_+.~#?&//=]*)?$", // fragment locator
    "i", // case insensitive
  );

  // Test the string against the regular expression
  return !!pattern.test(str);
}

const replaceValue = (label, sectionIndex, fieldIndex, formData) => {
  if (!label?.includes("[replace_value]")) return label;

  const section = formData[sectionIndex];
  if (!section) {
    return label;
  }

  const field = section.content?.[fieldIndex];

  if (!field) {
    return label;
  }

  // Check if `replace_bracket_value_in` exists in the current field
  const replaceKey = field.replace_bracket_value_in;
  let replacementValue = null;

  if (replaceKey) {
    // Find the referenced field by name in the same section
    const referencedField = section.content.find((f) => f.name === replaceKey);
    replacementValue = referencedField?.value;
  }

  // If no specific field is referenced, default to the field's own value
  if (replacementValue === null) {
    replacementValue = field.value;
  }

  return label.replace(/\[replace_value\]/g, replacementValue || "______");
};

const replaceValue2 = (
  label,
  sectionIndex,
  fieldIndex,
  formData,
  key,
  fieldIndex2 = 0,
) => {
  if (!label?.includes("[replace_value]")) return label;

  const section = formData[sectionIndex];
  if (!section) {
    return label;
  }

  const field = section[key][fieldIndex].content?.[fieldIndex];

  if (!field) {
    return label;
  }

  // Check if `replace_bracket_value_in` exists in the current field
  const replaceKey = field.replace_bracket_value_in;
  let replacementValue = null;

  if (replaceKey) {
    // Find the referenced field by name in the same section
    const referencedField = section[key][fieldIndex].content.find(
      (f) => f.name === replaceKey,
    );
    replacementValue = referencedField?.value;
  }

  // If no specific field is referenced, default to the field's own value
  if (replacementValue === null) {
    replacementValue = field.value;
  }

  return label.replace(/\[replace_value\]/g, replacementValue || "______");
};

let checkIfValueInSelectedArray = (array, value) => {
  if (array?.length === 0) {
    return false;
  } else {
    return array.map((arr) => {
      return arr.value === value ? true : false;
    });
  }
};

let filterValuesSelected_Value = (array, value) => {
  // return 0
  let filtered = null;
  if (array?.length !== 0 && Array.isArray(array)) {
    filtered = array?.filter((arr) => {
      return arr.value === value;
    });

    if (filtered && filtered !== undefined) {
      filtered = filtered[0];

      if (filtered) {
        filtered = filtered["value"];
      }
    }
  }

  return filtered;
};

const isLessThanTwoNames = (name) => {
  if (!name || typeof name !== "string") return true; // Handle empty or invalid inputs
  const words = name.trim().split(/\s+/); // Split by spaces, accounting for multiple spaces
  return words.length < 2; // Return true if fewer than two words
};

const createYearJson = () => {
  const currentYear = new Date().getFullYear();
  const startYear = currentYear - 18; // Minimum age 18
  const yearArray = [];

  for (let year = startYear; year >= startYear - 99; year--) {
    // Adjust the range as needed
    yearArray.push({ name: year.toString(), value: year.toString() });
  }

  return yearArray;
};

function getPreviousAndNext(currentSectionName, SECTIONS_NEW) {
  const currentIndex = SECTIONS_NEW.findIndex(
    (section) => section.name === currentSectionName,
  );

  if (currentIndex === -1) {
    return { error: "Section not found" };
  }

  const previous = currentIndex > 0 ? SECTIONS_NEW[currentIndex - 1] : null;
  const next =
    currentIndex < SECTIONS_NEW.length - 1
      ? SECTIONS_NEW[currentIndex + 1]
      : null;

  return { previous, current: SECTIONS_NEW[currentIndex], next };
}

function mergeContentArrays(oldContent, newContent, uniqueKey = "name") {
  const mergedContent = [...oldContent];

  newContent.forEach((newItem) => {
    const oldItemIndex = mergedContent.findIndex(
      (item) => item[uniqueKey] === newItem[uniqueKey],
    );

    if (oldItemIndex !== -1) {
      // Merge objects recursively if they exist in both arrays
      mergedContent[oldItemIndex] = mergeObjects(
        mergedContent[oldItemIndex],
        newItem,
      );
    } else {
      // Add new objects that are not in the old array
      mergedContent.push(newItem);
    }
  });

  return mergedContent;
}
function mergeObjects(oldObj, newObj) {
  const merged = { ...oldObj };

  Object.keys(newObj).forEach((key) => {
    if (key in oldObj) {
      // Handle nested `content` arrays specifically
      if (
        key === "content" &&
        Array.isArray(newObj[key]) &&
        Array.isArray(oldObj[key])
      ) {
        merged[key] = mergeContentArrays(oldObj[key], newObj[key]);
      } else {
        // Replace old value with new
        merged[key] = newObj[key];
      }
    } else {
      // Add keys present in newObj but missing in oldObj
      merged[key] = newObj[key];
    }
  });

  return merged;
}

let checkCurrentTimeGreaterLastLogin = (lastLogin) => {
  // Get the current date and time
  const currentTime = new Date();

  // Create a new date and add 24 hours to it
  // const addedTime = new Date(lastLogin + 12 * 60 * 60 * 1000);
  const lastLoginDate = new Date(lastLogin);
  const addedTime = new Date(lastLoginDate.getTime() + 7 * 24 * 60 * 60 * 1000); // 7 days

  // Compare the current time with the added time
  if (currentTime > addedTime) {
    return true;
  } else {
    return false;
  }
};

const getFormattedDateTime = (data) => {
  return new Date(data).toLocaleString("en-US", {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false, // Use 24-hour format
  });
};

function getGreeting(now) {
  // const now = new Date();
  const hour = now.getHours();

  if (hour < 12) {
    return "Good morning";
  } else if (hour < 18) {
    return "Good afternoon";
  } else {
    return "Good evening";
  }
}

function countRecordsPerDay(dataArray) {
  const stats = {};

  // Aggregate counts per date
  dataArray.forEach((item) => {
    if (item.created_at) {
      const date = new Date(item.created_at).toISOString().split("T")[0];
      stats[date] = (stats[date] || 0) + 1;
    }
  });

  // Convert to array and sort by date descending
  const sortedArray = Object.entries(stats)
    .map(([date, count]) => ({ date, count }))
    .sort((a, b) => new Date(b.date) - new Date(a.date));

  // Add status field by comparing with previous date
  return sortedArray.map((item, index, array) => {
    if (index === array.length - 1) {
      return { ...item, status: "-" }; // No previous to compare
    }

    const prevCount = array[index + 1].count;

    let status = "same";
    if (item.count > prevCount) status = "increase";
    else if (item.count < prevCount) status = "decrease";

    return { ...item, status };
  });
}

const cleanUpJSON = (sections) => {
  const formattedData = sections.map((section) => ({
    name: section.name,
    heading: section.heading,
    is_validated: section.is_validated,
    content: section.content.map((item) => {
      const cleanedItem = {
        q_code: item?.q_code,
        type: item?.type,
        name: item?.name,
        label: item?.label,
        required: item?.required,
        value: Array.isArray(item?.value)
          ? item.value.map((i) => ({
              value: i?.value,
              name: i?.name,
              parallel_uuid: i?.parallel_uuid,
              uuid: i?.uuid,
            }))
          : item?.value,
      };

      // Only include options if they exist and are not empty
      if (item?.options?.length) {
        cleanedItem.options = item.options;
      }

      return cleanedItem;
    }),
  }));

  return formattedData;
};

export const parseStockistAgrodealerRecords = (apiResponse) => {
  if (!apiResponse?.data?.data) return [];

  return apiResponse.data.data.map((record) => {
    const sections = record?.data || [];

    console.log({ sections });

    // 🔎 Find needed sections
    const sectionB = sections?.find((sec) => sec.name === "Section B");

    const sectionC = sections.find((sec) => sec.name === "Section C");
    const enumeratorSection = sections.find(
      (sec) => sec.name === "Enumerator details",
    );

    // 🏷 Determine TYPE from Section B heading
    let type = "unknown";

    const heading = sectionB?.heading?.toLowerCase() || "";

    if (heading.includes("agrodealer")) type = "agrodealer";
    else if (heading.includes("stockist")) type = "stockist";

    return {
      id: record._id,
      created_at: record.created_at,
      registration_status: record.registration_status,
      stockist_status: record.stockist_status,
      type,

      // extracted sections
      enumerator_details: enumeratorSection?.content || [],
      section_c: sectionC?.content || [],
    };
  });
};

const getFieldValue = (sectionContent, label) => {
  const field = sectionContent?.find((item) =>
    item?.label?.toLowerCase().includes(label.toLowerCase()),
  );

  return field?.value || "";
};

const getDistanceMeters = (lat1, lon1, lat2, lon2) => {
  const R = 6371000; // meters

  const toRad = (value) => (value * Math.PI) / 180;

  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);

  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRad(lat1)) *
      Math.cos(toRad(lat2)) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);

  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));

  return Math.round(R * c); // meters
};

const addDistanceAndSortStockists = (stockists, userCoords) => {
  if (!userCoords) return stockists;

  const { latitude, longitude } = userCoords;

  const updated = stockists?.map((s) => {
    if (!s.latitude || !s.longitude || s.latitude === "-") return s;

    const distance = getDistanceMeters(
      latitude,
      longitude,
      parseFloat(s.latitude),
      parseFloat(s.longitude),
    );

    return {
      ...s,
      distance_m: distance,
    };
  });

  // 🔥 sort nearest first
  updated?.sort((a, b) => (a.distance_m || 999999) - (b.distance_m || 999999));

  return updated;
};

export {
  addDistanceAndSortStockists,
  checkCurrentTimeGreaterLastLogin,
  checkIfValueInSelectedArray,
  cleanUpJSON,
  convertDate,
  countRecordsPerDay,
  createYearJson,
  decryptData,
  encryptData,
  filterValuesSelected_Value,
  FormatDate,
  FormatDate2,
  getDistanceMeters,
  getFieldValue,
  getFormattedDateTime,
  getGreeting,
  getPreviousAndNext,
  isEmptyString,
  isLessThanTwoNames,
  isValidURL,
  JsonToformData,
  mergeContentArrays,
  mergeObjects,
  replaceValue,
  replaceValue2
};

