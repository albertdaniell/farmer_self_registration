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
const STOCKIST_TURNOVER_OPTIONS = [
  "Less than 5 bags",
  "5 to 10 bags",
  "10 to 30 bags",
  "30 to 50 bags",
  "50 to 100 bags",
  "100 to 300 bags",
  "Above 300 bags",
];

const MONTHS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

const STOCKIST_SOURCE_OPTIONS = [
  "Local farmers- general",
  "Contracted farmers",
  "Brokers/ Suppliers",
  "Imports",
];

const STOCKIST_CUSTOMER_OPTIONS = [
  "Individual consumers",
  "Millers",
  "Other traders",
  "Institutions",
];

const GRAINS = [
  { label: "Maize", key: "maize" },
  { label: "Beans", key: "beans" },
  { label: "Rice", key: "rice" },
  { label: "Wheat", key: "wheat" },
  { label: "Sorghum", key: "sorghum" },
  { label: "Millet", key: "millet" },
  { label: "Green grams", key: "green_grams" },
];
const generateParallelUUIDs = (base, items) =>
  items.map((i) => `${base}_${i}`).filter((u) => u !== base);

function generateGrainOption(grain, index, allGrains) {
  const grainUUID = `grain_${grain.key}`;

  const parallelUUIDs = allGrains
    .map((g) => `grain_${g.key}`)
    .filter((u) => u !== grainUUID)
    .concat("grain_other");

  return {
    name: grain.label,
    value: grain.label,
    code: index + 1,
    uuid: grainUUID,
    parallel_uuid: parallelUUIDs,

    questions: [
      // ================= TURNOVER =================
      {
        q_code: `C02_${grain.key.toUpperCase()}_1`,
        option_code: index + 1,
        type: "radio",
        label: `What is the Average monthly Turnover for ${grain.label} stocks?`,
        name: `${grain.key}_turnover`,
        value: [],
        options: STOCKIST_TURNOVER_OPTIONS.map((opt) => ({
          name: opt,
          value: opt,
          uuid: `${grain.key}_turnover_${opt.replace(/\s+/g, "_")}`,
          parallel_uuid: STOCKIST_TURNOVER_OPTIONS.filter((o) => o !== opt).map(
            (o) => `${grain.key}_turnover_${o.replace(/\s+/g, "_")}`,
          ),
        })),
      },

      // ================= MONTHS =================
      {
        q_code: `C02_${grain.key.toUpperCase()}_2`,
        option_code: index + 1,
        type: "multi_select",
        label: `On average which months of the year do you have the highest volumes of ${grain.label} stocks?`,
        name: `${grain.key}_peak_months`,
        value: [],
        options: MONTHS.map((month) => ({
          name: month,
          value: month,
          uuid: `${grain.key}_${month.toLowerCase()}`,
          parallel_uuid: [],
        })),
      },

      // ================= SOURCE =================
      {
        q_code: `C02_${grain.key.toUpperCase()}_3`,
        option_code: index + 1,
        type: "radio",
        label: `What is the main Source of ${grain.label} grains you sell?`,
        name: `${grain.key}_source`,
        value: [],
        options: STOCKIST_SOURCE_OPTIONS.map((src) => ({
          name: src,
          value: src,
          uuid: `${grain.key}_source_${src
            .replace(/[^a-zA-Z]/g, "")
            .toLowerCase()}`,
          parallel_uuid: STOCKIST_SOURCE_OPTIONS.filter((s) => s !== src).map(
            (s) =>
              `${grain.key}_source_${s
                .replace(/[^a-zA-Z]/g, "")
                .toLowerCase()}`,
          ),
        })),
      },

      // ================= CUSTOMERS =================
      {
        q_code: `C02_${grain.key.toUpperCase()}_4`,
        option_code: index + 1,
        type: "multi_select",
        label: `Main customers or buyers of the ${grain.label} grains you sell?`,
        name: `${grain.key}_customers`,
        value: [],
        options: STOCKIST_CUSTOMER_OPTIONS.map((cust) => ({
          name: cust,
          value: cust,
          uuid: `${grain.key}_customer_${cust
            .replace(/[^a-zA-Z]/g, "")
            .toLowerCase()}`,
          parallel_uuid: [],
        })),
      },
    ],
  };
}

const grainOptions = GRAINS.map((grain, index) =>
  generateGrainOption(grain, index, GRAINS),
);

grainOptions.push({
  name: "Other grains",
  value: "Other grains",
  code: GRAINS.length + 1,
  uuid: "grain_other",
  parallel_uuid: GRAINS.map((g) => `grain_${g.key}`),
  questions: [
    {
      q_code: "C02_OTHER_1",
      option_code: GRAINS.length + 1,
      type: "text",
      label: "Specify other grain(s)",
      name: "update_Stockist_grains_other",
      value: "",
      required: true,
    },
  ],
});

const FORMS_STOCKIST = [
  {
    name: "Section A",
    heading: "SECTION A: ENUMERATION DETAILS",
    is_validated: false,
    content: [
      {
        type: "date_auto",
        label: "Date",
        value: new Date(),
        // required: true,
        name: "date",
        editable: false,
        q_code: "A01",
      },
      {
        type: "device_info",
        value: getDeviceDetails(),
        editable: false,
        label: "Device information",
        name: "device_info",
      },
      {
        type: "old_farmer_id",
        label: "Farmer id",
        value: null,
        // required: true,
        name: "old_farmer_id",
        editable: false,
        q_code: "A01_2",
      },
      {
        q_code: "A02",
        type: "text",
        label: "county",
        value: "",
        // required: true,
        name: "county",
        disabled: true,
      },
      {
        q_code: "A03",
        type: "text",
        label: "sub county",
        value: "",
        // required: true,
        name: "subcounty",
        disabled: true,
      },
      {
        q_code: "A04",
        type: "text",
        label: "ward",
        value: "",
        // required: true,
        name: "ward",
        disabled: true,
      },
      {
        q_code: "A05",
        type: "text",
        label: "division",
        value: "",
        // required: true,
        name: "division",
        disabled: true,
      },
      {
        q_code: "A06",
        type: "text",
        label: "location",
        value: "",
        // required: true,
        name: "location",
        disabled: true,
      },
      {
        q_code: "A07",
        type: "text",
        label: "sublocation",
        value: "",
        // required: true,
        name: "sublocation",
        error: "",
        disabled: true,
      },
      {
        q_code: "A08",

        type: "text",
        label: "Zone",
        value: "",
        // required: true,
        name: "enumeration_area",
        disabled: true,
      },
      {
        q_code: "A09",
        type: "text",
        label: "Nearest shopping centre",
        value: "",
        required: true,
        name: "nearest_shopping_center",
        error: "",
      },
      {
        q_code: "A10",
        type: "text",
        name: "village",
        label: "Village Name",
        value: "",
        required: true,
        error: "",
      },
      {
        q_code: "A11",
        type: "gps",
        parcel_name: "",
        required: true,
        name: "gps",
        label: "Pick the GPS of the point of data collection",
        value: "",
      },
      {
        q_code: "A12",
        type: "point",
        required: false,
        name: "gps_tap",
        label:
          "Pick the GPS of the point of data collection by tapping. This is usually an accurate way of recording the GPS if the above accuracy is high (optional, but do not skip the GPS of homestead above)",
        value: null,
        error: "",
      },
    ],
  },

  {
    name: "Enumerator details",
    heading: "ENUMERATOR DETAILS",
    content: [
      {
        q_code: "A13",
        type: "text",
        name: "agripreneur_name",
        value: null,
        required: true,
        label: "Name",
        disabled: true,
      },
      {
        q_code: "A14",
        type: "text",
        name: "ap_national_id_number",
        value: null,
        required: true,
        label: "National ID NO.",
        keyboardType: "numeric",
        disabled: true,
      },
      {
        q_code: "A15",
        type: "text",
        name: "ap_mobile_number",
        label: "Mobile Telephone Number",
        value: null,
        required: true,
        keyboardType: "numeric",
        disabled: true,
      },

      {
        q_code: "A15_1",

        type: "narration",
        replace_bracket_value_in: "agripreneur_name",
        label:
          "Greetings! My name is [replace_value]. I am an ENUMERATOR/ WARD OFFICER/ AGRIPRENEUR working for the Ministry of Agriculture and Livestock Development. \n All Farmer Households have been  selected to participate in the registration. Your household is one of the farming household  in this Ward. The information obtained from the registration will be used for planning at both the national and county level. The information provided by your household will be treated in strict confidence as provided by the law. \nI therefore would like to ask you some questions as a responsible member of this household. These questions will take some time to complete and therefore I will appreciate your patience.",
      },
      {
        q_code: "A15_2",
        type: "narration",
        replace_bracket_value_in: "agripreneur_name",

        label:
          "Before we start the interview, I wish to inform you about some legal issues about giving information to the government. It is very important that you understand these legal provisions, and we will only proceed once you confirm their understanding.                                                                                                                                                                                                                                                                         1. Under Section 129 of the Penal Code Whoever gives to any person employed in the public service any information which he knows or believes to be false, intending thereby to cause, or knowing it to be likely that he will thereby cause, the person employed in the public service - (a) to do or omit anything which the person employed in the public service ought not to do or omit if the true state of facts respecting which such information is given were known to him; or (b) to use the lawful power of the person employed in the public service to the injury or annoyance of any person, is guilty of a misdemeanour and is liable to imprisonment for three years;                                                                                                                                                                                                                                                              2. Under Section 353 of the Penal Code, any person who knowingly and fraudulently utters a false document is guilty of an offence of the same kind and is liable to the same punishment as if he had forged the thing in question.",
      },
      {
        q_code: "A15_3",
        type: "narration",
        mode: "dropdown",
        label:
          "Have you clearly understood the above mentioned legal implications?",
        // required: true,
        name: "understood_legal",
        value: null,
      },
      {
        q_code: "A15_4",
        type: "narration",
        label: "Do you have any questions?",
        name: "have_any_questions",
        value: null,
      },
      {
        q_code: "A15_5",
        name: "proceed_with_interview",
        type: "select",
        mode: "dropdown",
        disabled: false,
        options: [
          {
            name: "Yes",
            value: "Yes",
          },
          {
            name: "No",
            value: "No",
          },
        ],
        label: "Do you now allow me to proceed with the interview?",
        required: true,
        value: null,
      },
    ],
  },

  {
    name: "Section B",
    heading: "SECTION B: STOCKIST ESTABLISHMENT DETAILS",
    content: [
      {
        q_code: "B01",
        type: "text",
        label: "Name of the Stockist establishment",
        name: "stockist_establishment_name",
        value: "",
        required: true,
      },

      {
        q_code: "B02",
        type: "gps",
        label: "GPS coordinates of the Stockist establishment",
        name: "stockist_gps",
        value: "",
        required: true,
      },

      {
        q_code: "B03",
        type: "point",
        required: false,
        name: "gps_tap",
        label:
          "Pick the GPS of the point of the Stockist establishment by tapping. This is usually a more accurate way of recording the GPS if the above accuracy is high (optional).",
        value: null,
        error: "",
      },

      {
        q_code: "B04",
        type: "text",
        label: "Shopping Centre or Market where the Stockist is located",
        name: "shopping_centre_market",
        value: "",
        required: true,
      },

      {
        q_code: "B05",
        type: "text",
        label: "Postal address of the Stockist establishment",
        name: "postal_address",
        value: "",
      },

      {
        q_code: "B06",
        type: "text",
        label: "Postal code of the Stockist establishment",
        name: "postal_code",
        keyboardType: "numeric",
        value: "",
      },

      {
        q_code: "B07",
        type: "text",
        label: "Postal town of the Stockist establishment",
        name: "postal_town",
        value: "",
      },

      {
        q_code: "B08",
        type: "text",
        label: "Mobile Telephone Number of the Stockist establishment",
        name: "agrodealer_stockist_phone",
        keyboardType: "numeric",
        value: "",
        required: true,
      },

      {
        q_code: "B09",
        type: "text",
        label: "Email address of the Stockist establishment",
        name: "email_address",
        keyboardType: "email",
        value: "",
      },

      {
        q_code: "B10",
        type: "text",
        label: "Website of the Stockist establishment",
        name: "website",
        value: "",
      },
    ],
  },

  {
    name: "Section C",
    heading: "SECTION C: GRAIN STOCKIST OWNERSHIP AND GRAINS HANDLED",
    content: [
      // ------------------------------------------------
      // OWNERSHIP
      // ------------------------------------------------
      {
        q_code: "C01",
        type: "radio",
        label: "Grain Stockist Ownership",
        name: "stockist_ownership",
        value: [],
        required: true,
        options: [
          {
            name: "Cooperative",
            value: "Cooperative",
            code: 1,
            uuid: "ownership_cooperative",
            parallel_uuid: [
              "ownership_individual",
              "ownership_government",
              "ownership_cbo",
              "ownership_institutional",
            ],
          },
          {
            name: "Individual / Private",
            value: "Individual / Private",
            code: 2,
            uuid: "ownership_individual",
            parallel_uuid: [
              "ownership_cooperative",
              "ownership_government",
              "ownership_cbo",
              "ownership_institutional",
            ],
            questions: [
              {
                q_code: "C01_1",
                option_code: 2,
                type: "radio",
                label: "Gender",
                name: "gender",
                value: [],
                required: true,
                options: [
                  {
                    name: "Male",
                    value: "Male",
                    code: 1,
                    uuid: "gender_male",
                    parallel_uuid: ["gender_female"],
                  },
                  {
                    name: "Female",
                    value: "Female",
                    code: 2,
                    uuid: "gender_female",
                    parallel_uuid: ["gender_male"],
                  },
                ],
              },
            ],
          },
          {
            name: "Government",
            value: "Government",
            code: 3,
            uuid: "ownership_government",
            parallel_uuid: [
              "ownership_cooperative",
              "ownership_individual",
              "ownership_cbo",
              "ownership_institutional",
            ],
          },
          {
            name: "Community Based Organization (CBO)",
            value: "Community Based Organization (CBO)",
            code: 4,
            uuid: "ownership_cbo",
            parallel_uuid: [
              "ownership_cooperative",
              "ownership_individual",
              "ownership_government",
              "ownership_institutional",
            ],
          },
          {
            name: "Institutional (college, schools, churches, etc)",
            value: "Institutional",
            code: 5,
            uuid: "ownership_institutional",
            parallel_uuid: [
              "ownership_cooperative",
              "ownership_individual",
              "ownership_government",
              "ownership_cbo",
            ],
          },
        ],
      },

      // ------------------------------------------------
      // GRAINS HANDLED
      // ------------------------------------------------
      {
        q_code: "C02",
        type: "multi_select",
        label: "What types of grains do you handle?",
        name: "grains_handled",
        value: [],
        options: grainOptions,
      },

      {
        q_code: "C03",
        type: "radio",
        required: true,
        name: "stockist_has_services",
        label: "Does the Grain Stockist provide other services to farmers?",
        value: [],
        options: [
          {
            value: "Yes",
            code: "1",
            uuid: "stockist_services_yes",
            parallel_uuid: ["stockist_services_no"],
            questions: [
              {
                q_code: "C04",
                type: "multi_select",
                required: true,
                name: "stockist_services",
                label:
                  "If YES, please name the key services provided by the stockist",
                value: [],
                options: [
                  {
                    value: "Produce aggregation",
                    code: "1",
                    uuid: "stockist_service_aggregation",
                    parallel_uuid: [
                      "stockist_service_moisture",
                      "stockist_service_advisory",
                      "stockist_service_marketing",
                      "stockist_service_storage",
                      "stockist_service_other",
                    ],
                  },
                  {
                    value: "Grain moisture testing and drying services",
                    code: "2",
                    uuid: "stockist_service_moisture",
                    parallel_uuid: [
                      "stockist_service_aggregation",
                      "stockist_service_advisory",
                      "stockist_service_marketing",
                      "stockist_service_storage",
                      "stockist_service_other",
                    ],
                  },
                  {
                    value: "Crop husbandry advisory services",
                    code: "3",
                    uuid: "stockist_service_advisory",
                    parallel_uuid: [
                      "stockist_service_aggregation",
                      "stockist_service_moisture",
                      "stockist_service_marketing",
                      "stockist_service_storage",
                      "stockist_service_other",
                    ],
                  },
                  {
                    value: "Marketing services",
                    code: "4",
                    uuid: "stockist_service_marketing",
                    parallel_uuid: [
                      "stockist_service_aggregation",
                      "stockist_service_moisture",
                      "stockist_service_advisory",
                      "stockist_service_storage",
                      "stockist_service_other",
                    ],
                  },
                  {
                    value: "Storage",
                    code: "5",
                    uuid: "stockist_service_storage",
                    parallel_uuid: [
                      "stockist_service_aggregation",
                      "stockist_service_moisture",
                      "stockist_service_advisory",
                      "stockist_service_marketing",
                      "stockist_service_other",
                    ],
                  },
                  {
                    value: "Other (specify)",
                    code: "6",
                    uuid: "stockist_service_other",
                    parallel_uuid: [
                      "stockist_service_aggregation",
                      "stockist_service_moisture",
                      "stockist_service_advisory",
                      "stockist_service_marketing",
                      "stockist_service_storage",
                    ],
                    questions: [
                      {
                        q_code: "C11_1",
                        type: "text",
                        required: true,
                        name: "stockist_other_services_specify",
                        label: "Specify other service(s)",
                        value: "",
                      },
                    ],
                  },
                ],
              },
            ],
          },

          {
            value: "No",
            code: "2",
            uuid: "stockist_services_no",
            parallel_uuid: ["stockist_services_yes"],
          },
        ],
      },
    ],
  },
];

export { FORMS_STOCKIST };
