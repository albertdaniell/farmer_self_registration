// import BuildConfig from "react-native-build-config";

// const IS_TRAINING = BuildConfig.IS_TRAINING;

const IS_TRAINING = true;

const ISLIVE_INSTANCE = !IS_TRAINING;
export const IS_AT_KALRO = false;

let API_URL = "http://10.101.100.3/api2";
API_URL = IS_AT_KALRO
  ? "http://10.101.100.3/api"
  : "https://apeoi.kalro.org/api";
// API_URL = "http://10.101.100.3/api"

let API_URL2 = ISLIVE_INSTANCE
  ? IS_AT_KALRO
    ? "http://10.101.100.3/api3_live"
    : "https://apeoi.kalro.org/api_live"
  : IS_AT_KALRO
    ? "http://10.101.100.3/api3_test"
    : "https://apeoi.kalro.org/api_test";

let SITE_URL = ISLIVE_INSTANCE
  ? IS_AT_KALRO
    ? "http://10.101.100.3/agp_media"
    : "https://apeoi.kalro.org/agp_media"
  : IS_AT_KALRO
    ? "http://10.101.100.3/agp_media"
    : "https://apeoi.kalro.org/agp_media";

// API_URL2 = ISLIVE_INSTANCE ?  "http://10.101.100.3/api3_live" : "http://10.101.100.3/api3_test"

// ISLIVE ?

// API_URL2 = "https://apeoi.kalro.org/api3_test"

// API_URL2 = "http://10.101.100.3/api3_test"

let KALRO_APEO_URL = IS_AT_KALRO
  ? "http://10.101.100.3"
  : "https://apeoi.kalro.org";
// KALRO_APEO_URL = "http://10.101.100.3"

// path('vaccination_detail/', views.GetVaccinationByID.as_view(), name="vaccination_detail"),
// path('my_vaccinations/', views.GetMyCases.as_view(), name="my_cases"),
let REGISTER_URL = `${API_URL}/register/`;
let LOGIN_URL = `${API_URL}/login/`;

let WEATHER_URL = `${API_URL}/weather/`;

let SEARCH_FARMER_URL = `${API_URL}/farmer_by_id/`;
let FARMERS_URL = `${API_URL2}/kyf/farmers_bio/`;
let NEW_FARMERS_URL = `${API_URL2}/kyf/search_farmer/`;
let SEARCH_ZONE_FARMER = `${API_URL2}/kyf/search_zone_farmer/`;

let SEND_FARMER_OTP = `${API_URL2}/kyf/send_farmerotp/`;
let SEARCH_FARMER_MONGO = `${API_URL2}/kyf/search_farmer_new/`;
let MINI_APPS = `${API_URL2}/kyf/subapps/`;

let FARMERS_EA_NEW = `${API_URL2}/kyf/farmers_ea_new/`;
let FARMERS_NEW = `${API_URL2}/kyf/farmersnew_native/`;
let FARMERS_NEW_POST_HARVEST = `${API_URL2}/phl/survey_submit/`;

let FARMER_ = `${API_URL2}/kyf/farmer/`;

let serch_available_otp = `${API_URL2}/enum/serch_available_otp/`;
let verify_otp = `${API_URL2}/enum/verify_otp/`;

let FARMER_URL_EA = `${API_URL2}/kyf/farmers_ea/`;
let COMM_FARMER_URL_EA = `${API_URL2}/kyf/commercial_farmers_ea/`;

let COMMERCIAL_FARMER_URL_EA = `${API_URL2}/kyf/commercial_farms_zone_submissions/`;

let SURVEY_AGPS = `${API_URL2}/phl/surveys_agp/`;
let SURVEYS = `${API_URL2}/phl/surveys/`;

let FARMER_URL_AGP = `${API_URL2}/kyf/farmers_agp/`;
let COMMERCIAL_FARMER_URL_AGP = `${API_URL2}/kyf/commercial_farms_agp/`;

FARMER_URL_EA = `${API_URL2}/kyf/farmers_zone/`;
let VERIFY_URL = `${API_URL2}/verify_otp/`;
let VERIFY_OTP_FARMER_URL = `${API_URL2}/kyf/verify_farmerotp/`;

let FARMER_URL = `${API_URL2}/kyf/farmer/`;
let CROP_DETAILS_URL = `${API_URL2}/kyf/crops_details/`;
let LIVESTOCK_DETAILS_URL = `${API_URL2}/kyf/livestock_details/`;
let AGRODEALERS_API = `${API_URL2}/kyf/agro_dealers/`;
let STOCKISTS_API = `${API_URL2}/kyf/stockists/`;

let STOCKISTS_LIST_API = `${API_URL2}/kyf/stockists_agp/`;
let AGRODEALERS_LIST_API = `${API_URL2}/kyf/agro_dealers_agp/`;

let UPDATE_PROFILE_URL = ``;
let UPDATE_TOKEN = ``;
let UTILS_URL = ``;
let POST_MY_CASE_URL = ``;
let VACCINATION_URL = ``;
let MY_CASE_URL = ``;
let MY_VACCINATIONS_URL = ``;
let VACCINATION_DETAIL = ``;
let MY_CASE_DETAIL_URL = ``;
let CASES_BY_GEORGRAPHY = ``;
let APPROVE_CASE_VET = ``;
let REVIEW_CASE_VET = ``;
let REVIEW_CASE_COMMENT = ``;
let CONFIRM_CASE = ``;
let REVIEW_CASE = ``;
let SEARCH_FARMER = ``;
let ALERTS = ``;
let RESOURCES = ``;
let FORGOT_PASSWORD = ``;
let VERIFY_TOKEN = ``;
let RESET_PASSWORD = ``;

let USSD_FARMERS_AGP_URL = `${API_URL2}/ussd/ussd_farmers_by_agripreneur/`;

export {
  AGRODEALERS_API,
  AGRODEALERS_LIST_API,
  ALERTS,
  APPROVE_CASE_VET,
  CASES_BY_GEORGRAPHY,
  COMM_FARMER_URL_EA,
  COMMERCIAL_FARMER_URL_AGP,
  COMMERCIAL_FARMER_URL_EA,
  CONFIRM_CASE,
  CROP_DETAILS_URL,
  FARMER_,
  FARMER_URL,
  FARMER_URL_AGP,
  FARMER_URL_EA,
  FARMERS_EA_NEW,
  FARMERS_NEW,
  FARMERS_NEW_POST_HARVEST,
  FARMERS_URL,
  FORGOT_PASSWORD,
  IS_TRAINING,
  ISLIVE_INSTANCE,
  KALRO_APEO_URL,
  LIVESTOCK_DETAILS_URL,
  LOGIN_URL,
  MINI_APPS,
  MY_CASE_DETAIL_URL,
  MY_CASE_URL,
  MY_VACCINATIONS_URL,
  NEW_FARMERS_URL,
  POST_MY_CASE_URL,
  REGISTER_URL,
  RESET_PASSWORD,
  RESOURCES,
  REVIEW_CASE,
  REVIEW_CASE_COMMENT,
  REVIEW_CASE_VET,
  SEARCH_FARMER,
  SEARCH_FARMER_MONGO,
  SEARCH_FARMER_URL,
  SEARCH_ZONE_FARMER,
  SEND_FARMER_OTP,
  serch_available_otp,
  SITE_URL,
  STOCKISTS_API,
  STOCKISTS_LIST_API,
  SURVEY_AGPS,
  SURVEYS,
  UPDATE_PROFILE_URL,
  UPDATE_TOKEN,
  USSD_FARMERS_AGP_URL,
  UTILS_URL,
  VACCINATION_DETAIL,
  VACCINATION_URL,
  verify_otp,
  VERIFY_OTP_FARMER_URL,
  VERIFY_TOKEN,
  VERIFY_URL,
  WEATHER_URL
};

