import uuid from "react-native-uuid";
import { SECTION_L_FORMS } from "./NewSectionL";
// import DeviceInfo from 'react-native-device-info';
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

const crops_annual = [
  "Amaranths",
  "Anthurium",
  "Arabicum",
  "Artemisia",
  "Artichoke",
  "Asparagus",
  "Baby Corn",
  "Bambara",
  "Barley",
  "Basil",
  "Beans-Common",
  "Beans- Lima",
  "Beetroot",
  "Begonia",
  "Black Nightshade",
  "Broad Beans",
  "Broccoli",
  "Bulb Onion",
  "Butter Nut",
  "Cabbages",
  "Canola",
  "Capsicum",
  "Carnations",
  "Carrots",
  "Carthamus",
  "Cauliflower",
  "Celery",
  "Chickpeas",
  "Chilies",
  "Chives",
  "Cinnamon",
  "Clover",
  "Corriander",
  "Cotton",
  "Courgettes",
  "Cowpeas",
  "Cucumbers",
  "Desmodium",
  "Dolichos",
  "Dudhi",
  "Easter Lilly",
  "Eggplant",
  "Erygium",
  "French Beans",
  "Garlic",
  "Ginger",
  "Gladiolus",
  "Gourd",
  "Grain Amaranthus",
  "Green Grams",
  "Groundnuts",
  "Gypsophilla",
  "Hops",
  "Jute plant",
  "Kales",
  "Karella",
  "Kenaf",
  "Kikuyu grass",
  "Lavender",
  "Leaf Amaranth",
  "Leeks",
  "Lemon Grass",
  "Lentils",
  "Lettuce",
  "Linseed",
  "Love grass",
  "Lucerne",
  "Lupins",
  "Maize",
  "Millet",
  "Mint",
  "Mobydick",
  "Moringa",
  "Mushroom",
  "Oats",
  "Oil Palm",
  "Okra",
  "Olives",
  "Onions",
  "Orchids",
  "Parsley",
  "Peas",
  "Pennisetum",
  "Peppers",
  "Pigeon Peas",
  "Potatoes",
  "Pumpkins",
  "Pyrethrum",
  "Radish",
  "Rapeseed",
  "Rhodes grass",
  "Rice",
  "Rosemary",
  "Roses",
  "Rye",
  "Scabiosa",
  "Sesbania",
  "Setaria",
  "Simsim",
  "Slender Leaf",
  "Sorghum",
  "Soybeans",
  "Spider plant",
  "Spinach",
  "Spring Onion",
  "Star grass",
  "Stevia",
  "Stinging Nettle",
  "Strawberries",
  "Sugar Beet",
  "Sunflower",
  "Sweet Potatoes",
  "Sweet Sorghum",
  "Themeda Grass",
  "Tindori",
  "Tobacco",
  "Tomatoes",
  "Tumeric",
  "Tunguja",
  "Turia",
  "Turnip",
  "Valore",
  "Vanilla",
  "Veronica",
  "Vetches",
  "Water melon",
  "Wheat",
];
const special_prenial_crops = [
  "Cassava",
  "Sugar Cane",
  "Bracharia",
  "Leucaena",
  "Napier",
  "Rhodes grass",
];

const FORMS = [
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
        name: "sub_county",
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
        label: "Pick the GPS of the homestead",
        value: "",
      },
      {
        q_code: "A12",
        type: "point",
        required: false,
        name: "gps_tap",
        label:
          "Pick the GPS of the homestead by tapping. This is usually an accurate way of recording the GPS if the above accuracy is high (optional, but do not skip the GPS of homestead above)",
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
    heading: "SECTION B: FARMER DETAILS",
    notes:
      "The information should be provided by the farmer or a respondent who can speak on behalf of the farmer.",
    errors: {},
    content: [
      {
        type: "text",
        label: "Farm Type",
        value: "HOUSEHOLD",
        name: "farm_type",
        editable: false,
        q_code: "FARM_TYPE",
        disabled: true,
      },
      {
        q_code: "B01",
        name: "is_respondent_farmer",
        label: "Is the respondent the farmer?",
        type: "radio",
        value: [],
        required: true,
        options: [
          {
            name: "Yes",
            value: "Yes",
            code: 1,
            uuid: "yes_is_respondent",
            parallel_uuid: ["no_is_respondent"],
          },
          {
            name: "No",
            value: "No",
            code: 2,
            uuid: "no_is_respondent",
            parallel_uuid: ["yes_is_respondent"],
            questions: [
              {
                q_code: "B01_1",
                option_code: 2,
                type: "text",
                name: "respondent_name",
                keyboardType: "default",
                label: "What is the Respondent's Name?",
                value: "",
                required: true,
                options: [],
              },
              {
                q_code: "B01_2",
                option_code: 2,
                type: "text",
                name: "respondent_id_number",
                keyboardType: "numeric",
                label:
                  "What is the Respondent's national identification number?",
                value: "",
                required: true,
                options: [],
              },
              {
                q_code: "B01_3",
                option_code: 2,
                type: "text",
                name: "respondent_phone_number",
                keyboardType: "numeric",
                label: "What is the Respondent's phone number?",
                value: "",
                required: true,
                options: [],
              },
              {
                q_code: "B01_4",
                option_code: 2,
                type: "radio",
                name: "respondent_relationship",
                keyboardType: "default",
                required: true,
                label: "What is the Respondent's Relationship to the Farmer?",
                value: [],
                options: [
                  {
                    name: "SPOUSE",
                    value: "SPOUSE",
                    code: 1,
                    uuid: "spouse",
                    parallel_uuid: [
                      "child",
                      "parent",
                      "relative",
                      "employer",
                      "other_relationship_to_farmer",
                    ],
                  },
                  {
                    name: "CHILD",
                    value: "CHILD",
                    code: 2,
                    uuid: "child",
                    parallel_uuid: [
                      "spouse",
                      "parent",
                      "relative",
                      "employer",
                      "other_relationship_to_farmer",
                    ],
                  },
                  {
                    name: "PARENT",
                    value: "PARENT",
                    code: 3,
                    uuid: "parent",
                    parallel_uuid: [
                      "spouse",
                      "child",
                      "relative",
                      "employer",
                      "other_relationship_to_farmer",
                    ],
                  },
                  {
                    name: "RELATIVE",
                    value: "RELATIVE",
                    code: 4,
                    uuid: "relative",
                    parallel_uuid: [
                      "spouse",
                      "child",
                      "parent",
                      "employer",
                      "other_relationship_to_farmer",
                    ],
                  },
                  {
                    name: "EMPLOYER",
                    value: "EMPLOYER",
                    code: 5,
                    uuid: "employer",
                    parallel_uuid: [
                      "spouse",
                      "child",
                      "parent",
                      "relative",
                      "other_relationship_to_farmer",
                    ],
                  },
                  {
                    name: "OTHER SPECIFY",
                    value: "OTHER SPECIFY",
                    code: 6,
                    uuid: "other_relationship_to_farmer",
                    parallel_uuid: [
                      "spouse",
                      "child",
                      "parent",
                      "relative",
                      "employer",
                    ],
                    questions: [
                      {
                        q_code: "B01_5",

                        option_code: 6,
                        name: "other_relationship",
                        label:
                          "What is the respondent's other relationship to the farmer?",
                        value: "",
                        type: "text",
                        options: [],
                      },
                    ],
                  },
                ],
              },
            ],
          },
        ],
      },
      {
        q_code: "B02",
        type: "text",
        label: "Name of farmer",
        value: "",
        required: true,
        name: "farmer_name",
      },
      {
        q_code: "B03",
        type: "text",
        label: "What is [replace_value]'s National Identification Number?",
        value: "",
        required: true,
        replace_bracket_value_in: "farmer_name",
        keyboardType: "numeric",
        name: "farmer_id_number",
        disabled: true,
      },

      {
        q_code: "B04",
        type: "text",
        label: "What is [replace_value]'s Mobile telephone number?",
        value: "",
        required: true,
        replace_bracket_value_in: "farmer_name",
        keyboardType: "numeric",
        name: "farmer_phone",
      },
      {
        q_code: "B05",
        type: "select",
        label: "Sex of [replace_value]?",
        mode: "dropdown",
        required: true,
        value: [],
        replace_bracket_value_in: "farmer_name",
        name: "farmer_gender",
        options: [
          {
            value: "Male",
            code: 1,
          },
          {
            value: "Female",
            code: 2,
          },
          {
            value: "Other",
            code: 3,
          },
        ],
      },
      {
        q_code: "B06",
        type: "radio",
        name: "farmer_marital_status",
        label: "What is [replace_value]'s marital status?",
        required: true,
        value: [],
        replace_bracket_value_in: "farmer_name",
        options: [
          {
            name: "Single",
            value: "Single",
            code: 1,
            uuid: "Single",
            parallel_uuid: [
              "Married Monogamous",
              "Widowed",
              "Seperated",
              "Divorced",
              "other_marital_status",
            ],
          },
          {
            name: "Married Monogamous",
            value: "Married Monogamous",
            code: 2,
            uuid: "Married Monogamous",
            parallel_uuid: [
              "Single",
              "Widowed",
              "Seperated",
              "Divorced",
              "other_marital_status",
            ],
          },
          {
            name: "Married Polygamous",
            value: "Married Polygamous",
            code: 3,
            uuid: "Married Polygamous",
            parallel_uuid: [
              "Single",
              "Widowed",
              "Seperated",
              "Divorced",
              "other_marital_status",
            ],
          },
          {
            name: "Widowed",
            value: "Widowed",
            code: 4,
            uuid: "Widowed",
            parallel_uuid: [
              "Single",
              "Married Monogamous",
              "Seperated",
              "Divorced",
              "other_marital_status",
            ],
          },
          {
            name: "Seperated",
            value: "Seperated",
            code: 5,
            uuid: "Seperated",
            parallel_uuid: [
              "Single",
              "Married Monogamous",
              "Widowed",
              "Divorced",
              "other_marital_status",
            ],
          },
          {
            name: "Divorced",
            value: "Divorced",
            code: 6,
            uuid: "Divorced",
            parallel_uuid: [
              "Single",
              "Married Monogamous",
              "Widowed",
              "Seperated",
              "other_marital_status",
            ],
          },
          {
            name: "Other",
            value: "Other",
            code: 7,
            uuid: "other_marital_status",
            parallel_uuid: [
              "Single",
              "Married Monogamous",
              "Widowed",
              "Seperated",
              "Divorced",
            ],
            questions: [
              {
                q_code: "B06_1",
                option_code: 7,
                label: "What is the other marital status of the farmer?",
                type: "text",
                name: "other_marital_status",
                value: null,
                required: true,
              },
            ],
          },
        ],
      },
      {
        q_code: "B07",
        type: "select",
        name: "farmer_yob",
        required: true,
        label: "What is [replace_value]'s year of birth?",
        replace_bracket_value_in: "farmer_name",
        value: null,
        placeholder: "John Doe",
        options: [],

        // keyboardType: 'numeric',
      },
      {
        q_code: "B08",
        type: "text",
        keyboardType: "numeric",
        name: "hh_size",
        required: true,
        label: "How many persons usually live in [replace_value]'s household? ",
        replace_bracket_value_in: "farmer_name",
        placeholder: "Enter between 1-50",
        value: null,
      },
      {
        q_code: "B09",
        type: "text",
        name: "farmer_postal_address",
        label: "What is [replace_value]'s postal address?",
        replace_bracket_value_in: "farmer_name",
        keyboardType: "default",
        placeholder: "Example 123 Karatina",
        value: null,
      },
      {
        q_code: "B10",
        type: "text",
        name: "farmer_email",
        keyboardType: "email",
        label: "What is [replace_value]'s Email address?",
        replace_bracket_value_in: "farmer_name",
        value: null,
      },
      {
        q_code: "B11",
        type: "select",
        name: "farmer_formal_training_agriculture",
        label: "Does [replace_value] have any formal training in Agriculture?",
        replace_bracket_value_in: "farmer_name",
        value: [],
        required: true,
        options: [
          {
            name: "Yes",
            value: "Yes",
            code: 1,
          },
          {
            name: "No",
            value: "No",
            code: 2,
          },
        ],
      },
      {
        q_code: "B12",
        type: "select",
        required: true,
        value: null,
        name: "highest_level_edu",
        label: "What is  [replace_value] 's highest level of education",
        replace_bracket_value_in: "farmer_name",
        options: [
          {
            name: "No Education",
            value: "No Education",
            code: 1,
          },
          {
            name: "Primary",
            value: "Primary",
          },
          {
            name: "Secondary",
            value: "Secondary",
          },
          {
            name: "Certificate",
            value: "Certificate",
          },
          {
            name: "Diploma",
            value: "Diploma",
          },
          {
            name: "University",
            value: "University",
          },
        ],
      },

      {
        q_code: "B13",
        name: "crop_farming",
        label: "Do you do crop farming?",
        value: null,
        required: true,
        type: "select",
        value: "",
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
      },
      {
        q_code: "B14",
        name: "livestock_farming",
        label: "Do you do livestock farming?",
        value: null,
        required: true,
        type: "select",
        value: "",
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
      },
      {
        q_code: "B15",
        name: "aquaculture_farming",
        label: "Do you do aquaculture farming?",
        value: null,
        required: true,
        type: "select",
        value: "",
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
      },
    ],
  },
  {
    name: "Section C",
    // heading: 'SECTION C,D & E: FARM DETAILS AND CROP AGRICULTURE',
    heading: "SECTION C: FARM DETAILS",
    parcels: [],
    content: [
      // {
      //   type: 'text',
      //   label: 'What is the descriptive Name of the Farm?',
      //   value: '',
      //   required: true,
      //   replace_bracket_value_in: 'farm_name',
      //   keyboardType: 'default',
      // },
    ],
  },
  {
    name: "Section E",

    crops: [],
    content: [
      {
        type: "text",
        label: "Crop information",
        value: "",
        required: true,
        replace_bracket_value_in: "crop_info",
        keyboardType: "default",
      },
    ],
  },
  {
    name: "Section H",
    heading: "SECTION H: FARM TECHNOLOGY AND ASSETS",

    content: [
      {
        q_code: "H01",
        type: "multi_select",
        label: "What is the source of power for farm activities?",
        value: [],
        required: true,
        name: "source_of_power",
        options: [
          { name: "Manual labor", value: "Manual labor", code: 1 },
          { name: "Animal draught", value: "Animal draught", code: 2 },
          {
            name: "Motorized (fossil fuels)",
            value: "Motorized (fossil fuels)",
            code: 3,
          },
          { name: "Wind", value: "Wind", code: 4 },
          { name: "Solar", value: "Solar", code: 5 },
          { name: "Grid electricity", value: "Grid electricity", code: 6 },
          {
            name: "Other",
            value: "Other",
            code: 7,
            uuid: uuid.v4(),
            questions: [
              {
                q_code: "H01_2",
                label:
                  "What is the other main source of power for farm activities?",
                value: "",
                name: "other_main_source_power",
                type: "text",
              },
            ],
          },
        ],
      },
      {
        q_code: "H02",
        type: "multi_select",
        label: "What is the source of labour used in the farm?",
        value: [],
        required: true,
        name: "source_of_power",
        options: [
          { name: "Family members", value: "Family members", code: 1 },
          {
            name: "Temporary hired help",
            value: "Temporary hired help",
            code: 2,
          },
          {
            name: "Both family members and temporary hired help",
            value: "Both family members and temporary hired help",
            code: 4,
          },

          {
            name: "Permanent Hired Help",
            value: "Permanent Hired Help",
            code: 3,
          },
        ],
      },

      {
        q_code: "H03",
        type: "multi_select",
        label:
          "What are the 3 main types of General tools,equipment and machinery in use in the household?",
        value: [],
        required: true,
        name: "main_types_of_general_tools",
        options: [
          {
            value: "Basic Hand tools (hoe, panga)",
            code: "A",
            uuid: uuid.v4(),
            questions: [
              {
                others_should_not_exceed: true,
                option_code: "A",
                label:
                  "How many of (Basic Hand tools (hoe, panga)) do you have?",
                name: "basic_hand_tools_number",
                value: 0,
                keyboardType: "numeric",
                required: true,
                type: "text",
              },
              {
                option_code: "A",
                label:
                  "How many of (Basic Hand tools (hoe, panga)) are in working condition?",
                name: "basic_hand_tools_number_working",
                value: 0,
                keyboardType: "numeric",
                required: true,
                type: "text",
              },
              {
                option_code: "A",
                label:
                  "How many of (Basic Hand tools (hoe, panga)) are  NOT in working condition?",
                name: "basic_hand_tools_number_not_working",
                value: 0,
                keyboardType: "numeric",
                required: true,
                type: "text",
              },

              {
                option_code: "A",
                value: [],
                label:
                  "Who owns most of the frequently used equipment? (Basic Hand tools (hoe, panga))",
                name: "basic_hand_tools_ownership",
                required: true,
                type: "multi_select",
                options: [
                  { name: "Self/family", value: "Self/family", code: "1" },
                  { name: "Community", value: "Community", code: "2" },
                  { name: "Hirer", value: "Hirer", code: "3" },
                  { name: "Government", value: "Government", code: "4" },
                ],
              },
            ],
          },
          {
            value: "Rakes",
            code: "B",
            uuid: uuid.v4(),
            questions: [
              {
                others_should_not_exceed: true,
                option_code: "B",
                label: "How many of Rakes do you have?",
                name: "rakes_number",
                value: 0,
                keyboardType: "numeric",
                required: true,
                type: "text",
                keyboardType: "numeric",
              },
              {
                option_code: "A",
                label: "How many of Rakes are in working condition?",
                name: "rakes_number_working",
                value: 0,
                keyboardType: "numeric",
                required: true,
                type: "text",
              },
              {
                option_code: "A",
                label: "How many of Rakes are  NOT in working condition?",
                name: "rakes_number_not_working",
                value: 0,
                keyboardType: "numeric",
                required: true,
                type: "text",
              },
              // {
              //   option_code: 'B',
              //   value: [],
              //   label: 'Is the Rakes in working condition?',
              //   name: 'rakes_working_working_condition',
              //   required: true,
              //   type: 'select',
              //   options: [
              //     {name: 'Yes', value: 'Yes'},
              //     {name: 'No', value: 'No'},
              //   ],
              // },
              {
                option_code: "B",
                value: [],
                label:
                  "Who owns most of the frequently used equipment? (Rakes)",
                name: "rakes_ownership",
                required: true,
                type: "multi_select",
                options: [
                  { name: "Self/family", value: "Self/family", code: "1" },
                  { name: "Community", value: "Community", code: "2" },
                  { name: "Hirer", value: "Hirer", code: "3" },
                  { name: "Government", value: "Government", code: "4" },
                ],
              },
            ],
          },
          {
            value: "Secateurs",
            code: "C",
            uuid: uuid.v4(),
            questions: [
              {
                others_should_not_exceed: true,
                option_code: "C",
                label: "How many of Secateurs do you have?",
                name: "secateurs_number",
                value: 0,
                keyboardType: "numeric",
                required: true,
                type: "text",
                keyboardType: "numeric",
              },
              {
                option_code: "A",
                label: "How many of Secateurs are in working condition?",
                name: "secateurs_nunber_working",
                value: 0,
                keyboardType: "numeric",
                required: true,
                type: "text",
              },
              {
                option_code: "A",
                label: "How many of Rakes are  NOT in working condition?",
                name: "secateurs_number_not_working",
                value: 0,
                keyboardType: "numeric",
                required: true,
                type: "text",
              },
              // {
              //   value: [],
              //   option_code: 'C',
              //   label: 'Is the Secateurs in working condition?',
              //   name: 'secateurs_working_working_condition',
              //   required: true,
              //   type: 'select',
              //   options: [
              //     {name: 'Yes', value: 'Yes'},
              //     {name: 'No', value: 'No'},
              //   ],
              // },
              {
                option_code: "C",
                value: [],
                label:
                  "Who owns most of the frequently used equipment? (Secateurs)",
                name: "secateurs_ownership",
                required: true,
                type: "multi_select",
                options: [
                  { name: "Self/family", value: "Self/family", code: "1" },
                  { name: "Community", value: "Community", code: "2" },
                  { name: "Hirer", value: "Hirer", code: "3" },
                  { name: "Government", value: "Government", code: "4" },
                ],
              },
            ],
          },
          {
            value: "Knapsack spray pumps",
            code: "D",
            uuid: uuid.v4(),
            questions: [
              {
                others_should_not_exceed: true,
                option_code: "D",
                label: "How many of Knapsack spray pumps do you have?",
                name: "knapsack_spray_pumps_number",
                value: 0,
                keyboardType: "numeric",
                required: true,
                type: "text",
                keyboardType: "numeric",
              },
              {
                option_code: "A",
                label:
                  "How many of Knapsack spray pumps are in working condition?",
                name: "knapsack_spray_pumps_number_working",
                value: 0,
                keyboardType: "numeric",
                required: true,
                type: "text",
              },
              {
                option_code: "A",
                label:
                  "How many of Knapsack spray pumps are  NOT in working condition?",
                name: "knapsack_spray_pumps_number_not_working",
                value: 0,
                keyboardType: "numeric",
                required: true,
                type: "text",
              },
              // {
              //   option_code: 'D',
              //   value: [],
              //   label: 'Is the Knapsack spray pumps in working condition?',
              //   name: 'knapsack_spray_pumps_working_condtion',
              //   required: true,
              //   type: 'select',
              //   options: [
              //     {name: 'Yes', value: 'Yes'},
              //     {name: 'No', value: 'No'},
              //   ],
              // },
              {
                option_code: "D",
                value: [],
                label:
                  "Who owns most of the frequently used equipment? (Knapsack spray pumps)",
                name: "knapsack_spray_pumps_ownership",
                required: true,
                type: "multi_select",
                options: [
                  { name: "Self/family", value: "Self/family", code: "1" },
                  { name: "Community", value: "Community", code: "2" },
                  { name: "Hirer", value: "Hirer", code: "3" },
                  { name: "Government", value: "Government", code: "4" },
                ],
              },
            ],
          },
          {
            value: "Water pumps",
            code: "E",
            uuid: uuid.v4(),
            questions: [
              {
                option_code: "E",
                label: "How many of Water pumps do you have?",
                name: "water_pumps_number",
                value: 0,
                keyboardType: "numeric",
                required: true,
                type: "text",
                keyboardType: "numeric",
              },
              {
                option_code: "A",
                label: "How many of Water pump are in working condition?",
                name: "water_pumps_number_working",
                value: 0,
                keyboardType: "numeric",
                required: true,
                type: "text",
              },
              {
                option_code: "A",
                label: "How many of Water pump are NOT in working condition?",
                name: "water_pumps_number_not_working",
                value: 0,
                keyboardType: "numeric",
                required: true,
                type: "text",
              },
              // {
              //   option_code: 'E',
              //   value: [],
              //   label: 'Is the Water pumps in working condition?',
              //   name: 'water_pumps_working_condtion',
              //   required: true,
              //   type: 'select',
              //   options: [
              //     {name: 'Yes', value: 'Yes'},
              //     {name: 'No', value: 'No'},
              //   ],
              // },
              {
                option_code: "E",
                value: [],
                label:
                  "Who owns most of the frequently used equipment? (Water pumps)",
                name: "water_pumps_working_ownership",
                required: true,
                type: "multi_select",
                options: [
                  { name: "Self/family", value: "Self/family", code: "1" },
                  { name: "Community", value: "Community", code: "2" },
                  { name: "Hirer", value: "Hirer", code: "3" },
                  { name: "Government", value: "Government", code: "4" },
                ],
              },
            ],
          },
          {
            value: "Grain Millers",
            code: "F",
            uuid: uuid.v4(),
            questions: [
              {
                others_should_not_exceed: true,
                option_code: "F",
                label: "How many of Grain Millers do you have?",
                name: "grain_millers_number",
                value: 0,
                keyboardType: "numeric",
                required: true,
                type: "text",
                keyboardType: "numeric",
              },
              {
                option_code: "A",
                label:
                  "How many of the Grain Millers are in working condition?",
                name: "grain_millers_number_working",
                value: 0,
                keyboardType: "numeric",
                required: true,
                type: "text",
              },
              {
                option_code: "A",
                label:
                  "How many of the Grain Millers are NOT in working condition?",
                name: "grain_millers_number_not_working",
                value: 0,
                keyboardType: "numeric",
                required: true,
                type: "text",
              },

              {
                option_code: "F",
                value: [],
                label:
                  "Who owns most of the frequently used equipment? (Grain Millers)",
                name: "grain_millers_ownership",
                required: true,
                type: "multi_select",
                options: [
                  { name: "Self/family", value: "Self/family", code: "1" },
                  { name: "Community", value: "Community", code: "2" },
                  { name: "Hirer", value: "Hirer", code: "3" },
                  { name: "Government", value: "Government", code: "4" },
                ],
              },
            ],
          },
          {
            code: "G",
            uuid: uuid.v4(),
            value: "None",
          },
          // {name: 'None', value: 'None', code: 7},
        ],
      },
      {
        q_code: "H04_A",
        type: "multi_select",
        required: true,
        value: [],
        label:
          "Do you have any of the following farming tools, equipment and machinery?",
        options: [
          {
            value: "Crop farming tools",
            uuid: "Crop farming tools",
            parallel_uuid: [
              "Livestock farming tools",
              "Aquaculture farming tools",
              "None farming tools",
            ],
            questions: [
              {
                q_code: "H04",
                type: "multi_select",
                label:
                  "What are the main types of crop farming,tools, equipment and machinery in use?",
                value: [],
                required: true,
                name: "crop_farming_tools",
                options: [
                  {
                    name: "Farm waste Pulverizers",
                    value: "Farm waste Pulverizers",
                    code: "A",
                    uuid: "Farm waste Pulverizers",
                    questions: [
                      {
                        others_should_not_exceed: true,
                        option_code: "A",
                        label:
                          "How many of Farm waste Pulverizers do you have?",
                        name: "farm_waste_pulverizers_number",
                        value: 0,
                        keyboardType: "numeric",
                        required: true,
                        type: "text",
                        keyboardType: "numeric",
                      },
                      {
                        option_code: "A",
                        label:
                          "How many of the Farm waste Pulverizers are in working condition?",
                        name: "farm_waste_pulverizers_number_working",
                        value: 0,
                        keyboardType: "numeric",
                        required: true,
                        type: "text",
                      },
                      {
                        option_code: "A",
                        label:
                          "How many of the Farm waste Pulverizers are NOT in working condition?",
                        name: "farm_waste_pulverizers_number_not_working",
                        value: 0,
                        keyboardType: "numeric",
                        required: true,
                        type: "text",
                      },

                      {
                        option_code: "A",
                        value: [],
                        label:
                          "Who owns most of the frequently used equipment? (Farm waste Pulverizers)",
                        name: "farm_water_pulverizers_ownership",
                        required: true,
                        type: "multi_select",
                        options: [
                          {
                            name: "Self/family",
                            value: "Self/family",
                            code: "1",
                          },
                          { name: "Community", value: "Community", code: "2" },
                          { name: "Hirer", value: "Hirer", code: "3" },
                          {
                            name: "Government",
                            value: "Government",
                            code: "4",
                          },
                        ],
                      },
                    ],
                  },
                  {
                    name: "Combine harvesters",
                    value: "Combine harvesters",
                    code: "B",
                    uuid: "Combine harvesters",
                    questions: [
                      {
                        others_should_not_exceed: true,
                        option_code: "B",
                        label: "How many of Combine harvesters do you have?",
                        name: "combine_harvesters_number",
                        value: 0,
                        keyboardType: "numeric",
                        required: true,
                        type: "text",
                        keyboardType: "numeric",
                      },
                      {
                        option_code: "A",
                        label:
                          "How many of the Combine harvesters are in working condition?",
                        name: "combine_harvesters_number_working",
                        value: 0,
                        keyboardType: "numeric",
                        required: true,
                        type: "text",
                      },
                      {
                        option_code: "A",
                        label:
                          "How many of the Combine harvesters are NOT in working condition?",
                        name: "combine_harvesters_number_not_working",
                        value: 0,
                        keyboardType: "numeric",
                        required: true,
                        type: "text",
                      },

                      {
                        option_code: "B",
                        value: [],
                        label:
                          "Who owns most of the frequently used equipment? (Combine harvesters)",
                        name: "combine_harvesters_ownership",
                        required: true,
                        type: "multi_select",
                        options: [
                          {
                            name: "Self/family",
                            value: "Self/family",
                            code: "1",
                          },
                          { name: "Community", value: "Community", code: "2" },
                          { name: "Hirer", value: "Hirer", code: "3" },
                          {
                            name: "Government",
                            value: "Government",
                            code: "4",
                          },
                        ],
                      },
                    ],
                  },
                  {
                    name: "Harrows",
                    value: "Harrows",
                    code: "C",
                    uuid: "Harrows",
                    questions: [
                      {
                        option_code: "C",
                        others_should_not_exceed: true,
                        label: "How many of Harrows do you have?",
                        name: "harrows_number",
                        value: 0,
                        keyboardType: "numeric",
                        required: true,
                        type: "text",
                        keyboardType: "numeric",
                      },
                      {
                        option_code: "A",
                        label:
                          "How many of the Harrows are in working condition?",
                        name: "harrows_number_working",
                        value: 0,
                        keyboardType: "numeric",
                        required: true,
                        type: "text",
                      },
                      {
                        option_code: "A",
                        label:
                          "How many of the Harrows are NOT in working condition?",
                        name: "harrows_number_not_working",
                        value: 0,
                        keyboardType: "numeric",
                        required: true,
                        type: "text",
                      },
                      {
                        option_code: "C",
                        value: [],
                        label:
                          "Who owns most of the frequently used equipment? (Harrows)",
                        name: "harrows_ownership",
                        required: true,
                        type: "multi_select",
                        options: [
                          {
                            name: "Self/family",
                            value: "Self/family",
                            code: "1",
                          },
                          { name: "Community", value: "Community", code: "2" },
                          { name: "Hirer", value: "Hirer", code: "3" },
                          {
                            name: "Government",
                            value: "Government",
                            code: "4",
                          },
                        ],
                      },
                    ],
                  },
                  {
                    name: "Ox-Ploughs",
                    value: "Ox-Ploughs",
                    code: "D",
                    uuid: "Ox-Ploughs",
                    questions: [
                      {
                        option_code: "D",
                        others_should_not_exceed: true,
                        label: "How many of Ox-Ploughs do you have?",
                        name: "ox_ploughs_number",
                        value: 0,
                        keyboardType: "numeric",
                        required: true,
                        type: "text",
                        keyboardType: "numeric",
                      },
                      {
                        option_code: "A",
                        label:
                          "How many of the Ox-Ploughs are in working condition?",
                        name: "ox_ploughs_number_working",
                        value: 0,
                        keyboardType: "numeric",
                        required: true,
                        type: "text",
                      },
                      {
                        option_code: "A",
                        label:
                          "How many of the Ox-Ploughs are NOT in working condition?",
                        name: "ox_ploughs_number_not_working",
                        value: 0,
                        keyboardType: "numeric",
                        required: true,
                        type: "text",
                      },
                      {
                        option_code: "D",
                        value: [],
                        label:
                          "Who owns most of the frequently used equipment? (Ox-Ploughs)",
                        name: "ox_ploughs_ownership",
                        required: true,
                        type: "multi_select",
                        options: [
                          {
                            name: "Self/family",
                            value: "Self/family",
                            code: "1",
                          },
                          { name: "Community", value: "Community", code: "2" },
                          { name: "Hirer", value: "Hirer", code: "3" },
                          {
                            name: "Government",
                            value: "Government",
                            code: "4",
                          },
                        ],
                      },
                    ],
                  },
                  {
                    name: "Tractor drawn Planters",
                    value: "Tractor drawn Planters",
                    code: "E",
                    uuid: "Tractor drawn Planters",
                    questions: [
                      {
                        option_code: "E",
                        others_should_not_exceed: true,
                        label:
                          "How many of Tractor drawn Planters do you have?",
                        name: "tractor_drawn_planters_number",
                        value: 0,
                        keyboardType: "numeric",
                        required: true,
                        type: "text",
                        keyboardType: "numeric",
                      },
                      {
                        option_code: "A",
                        label:
                          "How many of the Tractor drawn Planters are in working condition?",
                        name: "tractor_drawn_planters_number_working",
                        value: 0,
                        keyboardType: "numeric",
                        required: true,
                        type: "text",
                      },
                      {
                        option_code: "A",
                        label:
                          "How many of the Tractor drawn Planters are NOT in working condition?",
                        name: "tractor_drawn_planters_number_not_working",
                        value: 0,
                        keyboardType: "numeric",
                        required: true,
                        type: "text",
                      },
                      {
                        option_code: "E",
                        value: [],
                        label:
                          "Who owns most of the frequently used equipment? (Tractor drawn Planters)",
                        name: "tractor_drawn_planters_ownership",
                        required: true,
                        type: "multi_select",
                        options: [
                          {
                            name: "Self/family",
                            value: "Self/family",
                            code: "1",
                          },
                          { name: "Community", value: "Community", code: "2" },
                          { name: "Hirer", value: "Hirer", code: "3" },
                          {
                            name: "Government",
                            value: "Government",
                            code: "4",
                          },
                        ],
                      },
                    ],
                  },
                  {
                    name: "Tractors",
                    value: "Tractors",
                    code: "F",
                    uuid: "Tractors",
                    questions: [
                      {
                        option_code: "F",
                        others_should_not_exceed: true,
                        label: "How many of Tractor do you have?",
                        name: "tractor_number",
                        value: 0,
                        keyboardType: "numeric",
                        required: true,
                        type: "text",
                        keyboardType: "numeric",
                      },
                      {
                        option_code: "A",
                        label:
                          "How many of the Tractor  are in working condition?",
                        name: "tractor_number_working",
                        value: 0,
                        keyboardType: "numeric",
                        required: true,
                        type: "text",
                      },
                      {
                        option_code: "A",
                        label:
                          "How many of the Tractor  are NOT in working condition?",
                        name: "tractor_number_not_working",
                        value: 0,
                        keyboardType: "numeric",
                        required: true,
                        type: "text",
                      },
                      {
                        option_code: "F",
                        value: [],
                        label:
                          "Who owns most of the frequently used equipment? (Tractor)",
                        name: "tractor_ownership",
                        required: true,
                        type: "multi_select",
                        options: [
                          {
                            name: "Self/family",
                            value: "Self/family",
                            code: "1",
                          },
                          { name: "Community", value: "Community", code: "2" },
                          { name: "Hirer", value: "Hirer", code: "3" },
                          {
                            name: "Government",
                            value: "Government",
                            code: "4",
                          },
                        ],
                      },
                    ],
                  },

                  {
                    name: "None",
                    value: "None",
                    code: "G",
                    uuid: "None_crop_farming_tools",
                  },
                  {
                    name: "Others (Specify)",
                    value: "Others (Specify)",
                    code: "H",
                    uuid: "Others crop farming tools",
                    questions: [
                      {
                        label:
                          "What are the other main types of crop farming,tools, equipment and machinery in use?",
                        name: "Others_crop_farming_tools",
                        value: "",
                        required: true,
                        type: "text",
                      },
                      {
                        replace_bracket_value_in: "Others_crop_farming_tools",
                        others_should_not_exceed: true,
                        label: "How many of [replace_value] do you have?",
                        name: "harrows_number",
                        value: 0,
                        keyboardType: "numeric",
                        required: true,
                        type: "text",
                        keyboardType: "numeric",
                      },
                      {
                        replace_bracket_value_in: "Others_crop_farming_tools",

                        label:
                          "How many of the [replace_value] are in working condition?",
                        name: "harrows_number_working",
                        value: 0,
                        keyboardType: "numeric",
                        required: true,
                        type: "text",
                      },
                      {
                        replace_bracket_value_in: "Others_crop_farming_tools",
                        label:
                          "How many of the [replace_value] are NOT in working condition?",
                        name: "harrows_number_not_working",
                        value: 0,
                        keyboardType: "numeric",
                        required: true,
                        type: "text",
                      },
                      {
                        replace_bracket_value_in: "Others_crop_farming_tools",
                        value: [],
                        label:
                          "Who owns most of the frequently used equipment? ([replace_value])",
                        name: "harrows_ownership",
                        required: true,
                        type: "multi_select",
                        options: [
                          {
                            name: "Self/family",
                            value: "Self/family",
                            code: "1",
                          },
                          { name: "Community", value: "Community", code: "2" },
                          { name: "Hirer", value: "Hirer", code: "3" },
                          {
                            name: "Government",
                            value: "Government",
                            code: "4",
                          },
                        ],
                      },
                    ],
                  },
                ],
              },
            ],
          },
          {
            value: "Livestock farming tools",
            uuid: "Livestock farming tools",
            parallel_uuid: [
              "Crop farming tools",
              "Aquaculture farming tools",
              "None farming tools",
            ],
            questions: [
              {
                q_code: "H05",
                type: "multi_select",
                label:
                  "What are the main types of Livestock farming ,tools,equipment and machinery in use?",
                value: [],
                required: true,
                name: "livestcok_farming_tools",
                options: [
                  {
                    name: "Burdizzo",
                    value: "Burdizzo",
                    code: "A",
                    uuid: uuid.v4(),
                    questions: [
                      {
                        option_code: "A",
                        others_should_not_exceed: true,
                        label: "How many of Burdizzo do you have?",
                        name: "burdizzo_number",
                        value: 0,
                        keyboardType: "numeric",
                        required: true,
                        type: "text",
                        keyboardType: "numeric",
                      },
                      {
                        option_code: "A",
                        label:
                          "How many of the Burdizzo  are in working condition?",
                        name: "burdizzo_number_working",
                        value: 0,
                        keyboardType: "numeric",
                        required: true,
                        type: "text",
                      },
                      {
                        option_code: "A",
                        label:
                          "How many of the Burdizzo are NOT in working condition?",
                        name: "burdizzo_number_not_working",
                        value: 0,
                        keyboardType: "numeric",
                        required: true,
                        type: "text",
                      },
                      {
                        option_code: "A",
                        value: [],
                        label:
                          "Who owns most of the frequently used equipment? (Burdizzo)",
                        name: "burdizzo_ownership",
                        required: true,
                        type: "multi_select",
                        options: [
                          {
                            name: "Self/family",
                            value: "Self/family",
                            code: "1",
                          },
                          { name: "Community", value: "Community", code: "2" },
                          { name: "Hirer", value: "Hirer", code: "3" },
                          {
                            name: "Government",
                            value: "Government",
                            code: "4",
                          },
                        ],
                      },
                    ],
                  },
                  {
                    name: "Chaff cutters",
                    value: "Chaff cutters",
                    code: "B",
                    uuid: uuid.v4(),
                    questions: [
                      {
                        others_should_not_exceed: true,
                        option_code: "B",
                        label: "How many of Chaff cutters do you have?",
                        name: "chaff_number",
                        value: 0,
                        keyboardType: "numeric",
                        required: true,
                        type: "text",
                        keyboardType: "numeric",
                      },
                      {
                        option_code: "A",
                        label:
                          "How many of the Chaff cutters  are in working condition?",
                        name: "chaff_number_working",
                        value: 0,
                        keyboardType: "numeric",
                        required: true,
                        type: "text",
                      },
                      {
                        option_code: "A",
                        label:
                          "How many of the Chaff cutters are NOT in working condition?",
                        name: "chaff_number_not_working",
                        value: 0,
                        keyboardType: "numeric",
                        required: true,
                        type: "text",
                      },
                      {
                        option_code: "B",
                        value: [],
                        label:
                          "Who owns most of the frequently used equipment? (Chaff cutters)",
                        name: "chaff_ownership",
                        required: true,
                        type: "multi_select",
                        options: [
                          {
                            name: "Self/family",
                            value: "Self/family",
                            code: "1",
                          },
                          { name: "Community", value: "Community", code: "2" },
                          { name: "Hirer", value: "Hirer", code: "3" },
                          {
                            name: "Government",
                            value: "Government",
                            code: "4",
                          },
                        ],
                      },
                    ],
                  },
                  {
                    name: "Feeders",
                    value: "Feeders",
                    code: "C",
                    uuid: uuid.v4(),
                    questions: [
                      {
                        option_code: "C",
                        others_should_not_exceed: true,
                        label: "How many of Feeders do you have?",
                        name: "feeder_number",
                        value: 0,
                        keyboardType: "numeric",
                        required: true,
                        type: "text",
                        keyboardType: "numeric",
                      },
                      {
                        option_code: "A",
                        label:
                          "How many of the Feeders are in working condition?",
                        name: "feeder_number_working",
                        value: 0,
                        keyboardType: "numeric",
                        required: true,
                        type: "text",
                      },
                      {
                        option_code: "A",
                        label:
                          "How many of the Feeders are NOT in working condition?",
                        name: "feeder_number_not_working",
                        value: 0,
                        keyboardType: "numeric",
                        required: true,
                        type: "text",
                      },
                      {
                        option_code: "C",
                        value: [],
                        label:
                          "Who owns most of the frequently used equipment? (Feeders)",
                        name: "feeder_ownership",
                        required: true,
                        type: "multi_select",
                        options: [
                          {
                            name: "Self/family",
                            value: "Self/family",
                            code: "1",
                          },
                          { name: "Community", value: "Community", code: "2" },
                          { name: "Hirer", value: "Hirer", code: "3" },
                          {
                            name: "Government",
                            value: "Government",
                            code: "4",
                          },
                        ],
                      },
                    ],
                  },
                  {
                    name: "Grass cutter",
                    value: "Grass cutter",
                    code: "D",
                    uuid: uuid.v4(),
                    questions: [
                      {
                        option_code: "D",
                        others_should_not_exceed: true,
                        label: "How many of Grass cutter do you have?",
                        name: "grass_cutter_number",
                        value: 0,
                        keyboardType: "numeric",
                        required: true,
                        type: "text",
                        keyboardType: "numeric",
                      },
                      {
                        option_code: "A",
                        label:
                          "How many of the Grass cutter are in working condition?",
                        name: "grass_cutter_number_working",
                        value: 0,
                        keyboardType: "numeric",
                        required: true,
                        type: "text",
                      },
                      {
                        option_code: "A",
                        label:
                          "How many of the Grass cutter are NOT in working condition?",
                        name: "grass_cutter_number_not_working",
                        value: 0,
                        keyboardType: "numeric",
                        required: true,
                        type: "text",
                      },
                      {
                        option_code: "D",
                        value: [],
                        label:
                          "Who owns most of the frequently used equipment? (Grass cutter)",
                        name: "grass_cutter_ownership",
                        required: true,
                        type: "multi_select",
                        options: [
                          {
                            name: "Self/family",
                            value: "Self/family",
                            code: "1",
                          },
                          { name: "Community", value: "Community", code: "2" },
                          { name: "Hirer", value: "Hirer", code: "3" },
                          {
                            name: "Government",
                            value: "Government",
                            code: "4",
                          },
                        ],
                      },
                    ],
                  },
                  {
                    name: "Hatchers / Brooders",
                    value: "Hatchers / Brooders",
                    code: "E",
                    uuid: uuid.v4(),
                    questions: [
                      {
                        others_should_not_exceed: true,
                        option_code: "E",
                        label: "How many of Hatchers / Brooders do you have?",
                        name: "hatchers_number",
                        value: 0,
                        keyboardType: "numeric",
                        required: true,
                        type: "text",
                        keyboardType: "numeric",
                      },
                      {
                        option_code: "A",
                        label:
                          "How many of the Hatchers / Brooder are in working condition?",
                        name: "hatchers_number_working",
                        value: 0,
                        keyboardType: "numeric",
                        required: true,
                        type: "text",
                      },
                      {
                        option_code: "A",
                        label:
                          "How many of the Hatchers / Brooder are NOT in working condition?",
                        name: "hatchers_number_not_working",
                        value: 0,
                        keyboardType: "numeric",
                        required: true,
                        type: "text",
                      },
                      {
                        option_code: "E",
                        value: [],
                        label:
                          "Who owns most of the frequently used equipment? (Hatchers / Brooders)",
                        name: "hatchers_ownership",
                        required: true,
                        type: "multi_select",
                        options: [
                          {
                            name: "Self/family",
                            value: "Self/family",
                            code: "1",
                          },
                          { name: "Community", value: "Community", code: "2" },
                          { name: "Hirer", value: "Hirer", code: "3" },
                          {
                            name: "Government",
                            value: "Government",
                            code: "4",
                          },
                        ],
                      },
                    ],
                  },
                  {
                    name: "Hay Bailers",
                    value: "Hay Bailers",
                    code: "F",
                    uuid: uuid.v4(),
                    questions: [
                      {
                        option_code: "F",
                        others_should_not_exceed: true,
                        label: "How many of Hay Bailers do you have?",
                        name: "hay_bailers_number",
                        value: 0,
                        keyboardType: "numeric",
                        required: true,
                        type: "text",
                        keyboardType: "numeric",
                      },
                      {
                        option_code: "A",
                        label:
                          "How many of the Hay Bailers are in working condition?",
                        name: "hay_bailers_number_working",
                        value: 0,
                        keyboardType: "numeric",
                        required: true,
                        type: "text",
                      },
                      {
                        option_code: "A",
                        label:
                          "How many of the Hay Bailers are NOT in working condition?",
                        name: "hay_bailers_number_not_working",
                        value: 0,
                        keyboardType: "numeric",
                        required: true,
                        type: "text",
                      },

                      {
                        option_code: "F",
                        value: [],
                        label: "Is the Hay Bailers in working condition?",
                        name: "hay_bailers_condition",
                        required: true,
                        type: "select",
                        options: [
                          { name: "Yes", value: "Yes" },
                          { name: "No", value: "No" },
                        ],
                      },
                      {
                        option_code: "F",
                        value: [],
                        label:
                          "Who owns most of the frequently used equipment? (Hay Bailers)",
                        name: "hay_bailers_ownership",
                        required: true,
                        type: "multi_select",
                        options: [
                          {
                            name: "Self/family",
                            value: "Self/family",
                            code: "1",
                          },
                          { name: "Community", value: "Community", code: "2" },
                          { name: "Hirer", value: "Hirer", code: "3" },
                          {
                            name: "Government",
                            value: "Government",
                            code: "4",
                          },
                        ],
                      },
                    ],
                  },
                  {
                    name: "Hoof trimmer",
                    value: "Hoof trimmer",
                    code: "G",
                    uuid: uuid.v4(),
                    questions: [
                      {
                        others_should_not_exceed: true,
                        option_code: "G",
                        label: "How many of Hoof trimmer do you have?",
                        name: "hoof_trimmer_number",
                        value: 0,
                        keyboardType: "numeric",
                        required: true,
                        type: "text",
                        keyboardType: "numeric",
                      },
                      {
                        option_code: "A",
                        label:
                          "How many of the Hoof trimmer are in working condition?",
                        name: "hoof_trimmer_number_working",
                        value: 0,
                        keyboardType: "numeric",
                        required: true,
                        type: "text",
                      },
                      {
                        option_code: "A",
                        label:
                          "How many of the Hoof trimmer are NOT in working condition?",
                        name: "hoof_trimmer_number_not_working",
                        value: 0,
                        keyboardType: "numeric",
                        required: true,
                        type: "text",
                      },

                      {
                        option_code: "G",
                        value: [],
                        label:
                          "Who owns most of the frequently used equipment? (Hoof trimmer)",
                        name: "hoof_trimmer_ownership",
                        required: true,
                        type: "multi_select",
                        options: [
                          {
                            name: "Self/family",
                            value: "Self/family",
                            code: "1",
                          },
                          { name: "Community", value: "Community", code: "2" },
                          { name: "Hirer", value: "Hirer", code: "3" },
                          {
                            name: "Government",
                            value: "Government",
                            code: "4",
                          },
                        ],
                      },
                    ],
                  },
                  {
                    name: "Incubators",
                    value: "Incubators",
                    code: "H",
                    uuid: uuid.v4(),
                    questions: [
                      {
                        option_code: "H",
                        others_should_not_exceed: true,
                        label: "How many of Incubators do you have?",
                        name: "incubators_number",
                        value: 0,
                        keyboardType: "numeric",
                        required: true,
                        type: "text",
                        keyboardType: "numeric",
                      },
                      {
                        option_code: "A",
                        label:
                          "How many of the Incubators are in working condition?",
                        name: "incubators_number_working",
                        value: 0,
                        keyboardType: "numeric",
                        required: true,
                        type: "text",
                      },
                      {
                        option_code: "A",
                        label:
                          "How many of the Incubators are NOT in working condition?",
                        name: "incubators_number_not_working",
                        value: 0,
                        keyboardType: "numeric",
                        required: true,
                        type: "text",
                      },
                      {
                        option_code: "H",
                        value: [],
                        label:
                          "Who owns most of the frequently used equipment? (Incubators)",
                        name: "incubators_ownership",
                        required: true,
                        type: "multi_select",
                        options: [
                          {
                            name: "Self/family",
                            value: "Self/family",
                            code: "1",
                          },
                          { name: "Community", value: "Community", code: "2" },
                          { name: "Hirer", value: "Hirer", code: "3" },
                          {
                            name: "Government",
                            value: "Government",
                            code: "4",
                          },
                        ],
                      },
                    ],
                  },
                  {
                    name: "Milking Machines",
                    value: "Milking Machines",
                    code: "J",
                    uuid: uuid.v4(),
                    questions: [
                      {
                        option_code: "J",
                        others_should_not_exceed: true,
                        label: "How many of Milking Machines do you have?",
                        name: "milking_machines_number",
                        value: 0,
                        keyboardType: "numeric",
                        required: true,
                        type: "text",
                        keyboardType: "numeric",
                      },
                      {
                        option_code: "A",
                        label:
                          "How many of the Milking Machines are in working condition?",
                        name: "milking_machines_number_working",
                        value: 0,
                        keyboardType: "numeric",
                        required: true,
                        type: "text",
                      },
                      {
                        option_code: "A",
                        label:
                          "How many of the Milking Machines are NOT in working condition?",
                        name: "milking_machines_number_not_working",
                        value: 0,
                        keyboardType: "numeric",
                        required: true,
                        type: "text",
                      },
                      {
                        option_code: "J",
                        value: [],
                        label:
                          "Who owns most of the frequently used equipment? (Milking Machines)",
                        name: "milking_machines_ownership",
                        required: true,
                        type: "multi_select",
                        options: [
                          {
                            name: "Self/family",
                            value: "Self/family",
                            code: "1",
                          },
                          { name: "Community", value: "Community", code: "2" },
                          { name: "Hirer", value: "Hirer", code: "3" },
                          {
                            name: "Government",
                            value: "Government",
                            code: "4",
                          },
                        ],
                      },
                    ],
                  },
                  {
                    name: "Animal Sprayers",
                    value: "Animal Sprayers",
                    code: "K",
                    uuid: uuid.v4(),
                    questions: [
                      {
                        option_code: "K",
                        others_should_not_exceed: true,
                        label: "How many of Animal Sprayers do you have?",
                        name: "animal_sprayers_number",
                        value: 0,
                        keyboardType: "numeric",
                        required: true,
                        type: "text",
                        keyboardType: "numeric",
                      },
                      {
                        option_code: "A",
                        label:
                          "How many of the Animal Sprayers are in working condition?",
                        name: "animal_sprayers_number_working",
                        value: 0,
                        keyboardType: "numeric",
                        required: true,
                        type: "text",
                      },
                      {
                        option_code: "A",
                        label:
                          "How many of the Animal Sprayers are NOT in working condition?",
                        name: "animal_sprayers_number_not_working",
                        value: 0,
                        keyboardType: "numeric",
                        required: true,
                        type: "text",
                      },
                      {
                        option_code: "K",
                        value: [],
                        label:
                          "Who owns most of the frequently used equipment? (Animal Sprayers)",
                        name: "animal_sprayers_ownership",
                        required: true,
                        type: "multi_select",
                        options: [
                          {
                            name: "Self/family",
                            value: "Self/family",
                            code: "1",
                          },
                          { name: "Community", value: "Community", code: "2" },
                          { name: "Hirer", value: "Hirer", code: "3" },
                          {
                            name: "Government",
                            value: "Government",
                            code: "4",
                          },
                        ],
                      },
                    ],
                  },
                  {
                    name: "Waterers",
                    value: "Waterers",
                    code: "L",
                    uuid: uuid.v4(),
                    questions: [
                      {
                        option_code: "L",
                        others_should_not_exceed: true,
                        label: "How many of Waterers do you have?",
                        name: "waterers_number",
                        value: 0,
                        keyboardType: "numeric",
                        required: true,
                        type: "text",
                        keyboardType: "numeric",
                      },
                      {
                        option_code: "A",
                        label:
                          "How many of the Waterers are in working condition?",
                        name: "waterers_number_working",
                        value: 0,
                        keyboardType: "numeric",
                        required: true,
                        type: "text",
                      },
                      {
                        option_code: "A",
                        label:
                          "How many of the Waterers are NOT in working condition?",
                        name: "waterers_number_not_working",
                        value: 0,
                        keyboardType: "numeric",
                        required: true,
                        type: "text",
                      },
                      {
                        option_code: "L",
                        value: [],
                        label:
                          "Who owns most of the frequently used equipment? (Waterers)",
                        name: "waterers_ownership",
                        required: true,
                        type: "multi_select",
                        options: [
                          {
                            name: "Self/family",
                            value: "Self/family",
                            code: "1",
                          },
                          { name: "Community", value: "Community", code: "2" },
                          { name: "Hirer", value: "Hirer", code: "3" },
                          {
                            name: "Government",
                            value: "Government",
                            code: "4",
                          },
                        ],
                      },
                    ],
                  },
                  {
                    name: "None",
                    value: "None",
                    code: "G",
                    uuid: "None_livestock_farming_tools",
                  },
                  {
                    name: "Others (Specify)",
                    value: "Others (Specify)",
                    code: "C",
                    uuid: "Others livestock farming tools",
                    questions: [
                      {
                        label:
                          "What is the other main types of Livestock farming ,tools,equipment and machinery in use?",
                        name: "Others_livestock_farming_tools",
                        value: "",
                        required: true,
                        type: "text",
                      },
                      {
                        replace_bracket_value_in:
                          "Others_livestock_farming_tools",
                        others_should_not_exceed: true,
                        label: "How many of [replace_value] do you have?",
                        name: "harrows_number",
                        value: 0,
                        keyboardType: "numeric",
                        required: true,
                        type: "text",
                        keyboardType: "numeric",
                      },
                      {
                        replace_bracket_value_in:
                          "Others_livestock_farming_tools",

                        label:
                          "How many of the [replace_value] are in working condition?",
                        name: "harrows_number_working",
                        value: 0,
                        keyboardType: "numeric",
                        required: true,
                        type: "text",
                      },
                      {
                        replace_bracket_value_in:
                          "Others_livestock_farming_tools",
                        label:
                          "How many of the [replace_value] are NOT in working condition?",
                        name: "harrows_number_not_working",
                        value: 0,
                        keyboardType: "numeric",
                        required: true,
                        type: "text",
                      },
                      {
                        replace_bracket_value_in:
                          "Others_livestock_farming_tools",
                        value: [],
                        label:
                          "Who owns most of the frequently used equipment? ([replace_value])",
                        name: "harrows_ownership",
                        required: true,
                        type: "multi_select",
                        options: [
                          {
                            name: "Self/family",
                            value: "Self/family",
                            code: "1",
                          },
                          { name: "Community", value: "Community", code: "2" },
                          { name: "Hirer", value: "Hirer", code: "3" },
                          {
                            name: "Government",
                            value: "Government",
                            code: "4",
                          },
                        ],
                      },
                    ],
                  },
                ],
              },
            ],
          },
          {
            value: "Aquaculture farming tools",
            uuid: "Aquaculture farming tools",
            parallel_uuid: [
              "Crop farming tools",
              "Livestock farming tools",
              "None farming tools",
            ],
            questions: [
              {
                q_code: "H06",
                type: "multi_select",
                label:
                  "What are the main types of Aquaculture farming tools, equipment, and machinery in use?",
                value: [],
                required: true,
                name: "aqua_farming_tools",
                options: [
                  {
                    name: "Boats",
                    value: "Boats",
                    code: "A",
                    uuid: uuid.v4(),
                    questions: [
                      {
                        option_code: "A",
                        others_should_not_exceed: true,
                        label: "How many Boats do you have?",
                        name: "boats_number",
                        value: 0,
                        keyboardType: "numeric",
                        required: true,
                        type: "text",
                        keyboardType: "numeric",
                      },
                      {
                        option_code: "A",
                        label:
                          "How many of the Boats are in working condition?",
                        name: "boats_number_working",
                        value: 0,
                        keyboardType: "numeric",
                        required: true,
                        type: "text",
                      },
                      {
                        option_code: "A",
                        label:
                          "How many of the Boats are NOT in working condition?",
                        name: "boats_number_not_working",
                        value: 0,
                        keyboardType: "numeric",
                        required: true,
                        type: "text",
                      },
                      {
                        option_code: "A",
                        value: [],
                        label:
                          "Who owns most of the frequently used equipment? (Boats)",
                        name: "boats_ownership",
                        required: true,
                        type: "multi_select",
                        options: [
                          {
                            name: "Self/family",
                            value: "Self/family",
                            code: "1",
                          },
                          { name: "Community", value: "Community", code: "2" },
                          { name: "Hirer", value: "Hirer", code: "3" },
                          {
                            name: "Government",
                            value: "Government",
                            code: "4",
                          },
                        ],
                      },
                      {
                        name: "None",
                        value: "None",
                        code: "G",
                        uuid: uuid.v4(),
                      },
                    ],
                  },
                  {
                    name: "Fishing nets / hooks",
                    value: "Fishing nets / hooks",
                    code: "B",
                    uuid: uuid.v4(),
                    questions: [
                      {
                        option_code: "B",
                        others_should_not_exceed: true,
                        label: "How many Fishing nets / hooks do you have?",
                        name: "fishing_nets_hooks_number",
                        value: 0,
                        keyboardType: "numeric",
                        required: true,
                        type: "text",
                        keyboardType: "numeric",
                      },
                      {
                        option_code: "A",
                        label:
                          "How many of the Fishing nets / hooks are in working condition?",
                        name: "fishing_nets_hooks_number_working",
                        value: 0,
                        keyboardType: "numeric",
                        required: true,
                        type: "text",
                      },
                      {
                        option_code: "A",
                        label:
                          "How many of the Fishing nets / hooks are NOT in working condition?",
                        name: "fishing_nets_hooks_number_not_working",
                        value: 0,
                        keyboardType: "numeric",
                        required: true,
                        type: "text",
                      },
                      {
                        option_code: "B",
                        value: [],
                        label:
                          "Who owns most of the frequently used equipment? (Fishing nets / hooks)",
                        name: "fishing_nets_hooks_ownership",
                        required: true,
                        type: "multi_select",
                        options: [
                          {
                            name: "Self/family",
                            value: "Self/family",
                            code: "1",
                          },
                          { name: "Community", value: "Community", code: "2" },
                          { name: "Hirer", value: "Hirer", code: "3" },
                          {
                            name: "Government",
                            value: "Government",
                            code: "4",
                          },
                        ],
                      },
                    ],
                  },
                  {
                    name: "Water aerators",
                    value: "Water aerators",
                    code: "C",
                    uuid: uuid.v4(),
                    questions: [
                      {
                        option_code: "C",
                        others_should_not_exceed: true,
                        label: "How many Water aerators do you have?",
                        name: "water_aerators_number",
                        value: 0,
                        keyboardType: "numeric",
                        required: true,
                        type: "text",
                        keyboardType: "numeric",
                      },
                      {
                        option_code: "A",
                        label:
                          "How many of the Water aerators are in working condition?",
                        name: "water_aerators_number_working",
                        value: 0,
                        keyboardType: "numeric",
                        required: true,
                        type: "text",
                      },
                      {
                        option_code: "A",
                        label:
                          "How many of the Water aerators are NOT in working condition?",
                        name: "water_aerators_number_not_working",
                        value: 0,
                        keyboardType: "numeric",
                        required: true,
                        type: "text",
                      },
                      {
                        option_code: "C",
                        value: [],
                        label:
                          "Who owns most of the frequently used equipment? (Water aerators)",
                        name: "water_aerators_ownership",
                        required: true,
                        type: "multi_select",
                        options: [
                          {
                            name: "Self/family",
                            value: "Self/family",
                            code: "1",
                          },
                          { name: "Community", value: "Community", code: "2" },
                          { name: "Hirer", value: "Hirer", code: "3" },
                          {
                            name: "Government",
                            value: "Government",
                            code: "4",
                          },
                        ],
                      },
                    ],
                  },
                  {
                    name: "Feed Pelletizers",
                    value: "Feed Pelletizers",
                    code: "D",
                    uuid: uuid.v4(),
                    questions: [
                      {
                        option_code: "D",
                        others_should_not_exceed: true,
                        label: "How many Feed Pelletizers do you have?",
                        name: "feed_pelletizers_number",
                        value: 0,
                        keyboardType: "numeric",
                        required: true,
                        type: "text",
                        keyboardType: "numeric",
                      },
                      {
                        option_code: "A",
                        label:
                          "How many of the Feed Pelletizers are in working condition?",
                        name: "feed_pelletizers_number_working",
                        value: 0,
                        keyboardType: "numeric",
                        required: true,
                        type: "text",
                      },
                      {
                        option_code: "A",
                        label:
                          "How many of the Feed Pelletizers are NOT in working condition?",
                        name: "feed_pelletizers_number_not_working",
                        value: 0,
                        keyboardType: "numeric",
                        required: true,
                        type: "text",
                      },
                      {
                        option_code: "D",
                        value: [],
                        label:
                          "Who owns most of the frequently used equipment? (Feed Pelletizers)",
                        name: "feed_pelletizers_ownership",
                        required: true,
                        type: "multi_select",
                        options: [
                          {
                            name: "Self/family",
                            value: "Self/family",
                            code: "1",
                          },
                          { name: "Community", value: "Community", code: "2" },
                          { name: "Hirer", value: "Hirer", code: "3" },
                          {
                            name: "Government",
                            value: "Government",
                            code: "4",
                          },
                        ],
                      },
                    ],
                  },
                  {
                    name: "None",
                    value: "None",
                    code: "G",
                    uuid: "None_aqua_farming_tools",
                  },
                  {
                    name: "Others (Specify)",
                    value: "Others (Specify)",
                    code: "C",
                    uuid: "Others aquaculture farming tools",
                    questions: [
                      {
                        label:
                          "What is the other main types of aquaculture farming ,tools,equipment and machinery in use?",
                        name: "Others_aqua_farming_tools",
                        value: "",
                        required: true,
                        type: "text",
                      },
                      {
                        replace_bracket_value_in: "Others_aqua_farming_tools",
                        others_should_not_exceed: true,
                        label: "How many of [replace_value] do you have?",
                        name: "harrows_number",
                        value: 0,
                        keyboardType: "numeric",
                        required: true,
                        type: "text",
                        keyboardType: "numeric",
                      },
                      {
                        replace_bracket_value_in: "Others_aqua_farming_tools",
                        label:
                          "How many of the [replace_value] are in working condition?",
                        name: "harrows_number_working",
                        value: 0,
                        keyboardType: "numeric",
                        required: true,
                        type: "text",
                      },
                      {
                        replace_bracket_value_in: "Others_aqua_farming_tools",
                        label:
                          "How many of the [replace_value] are NOT in working condition?",
                        name: "harrows_number_not_working",
                        value: 0,
                        keyboardType: "numeric",
                        required: true,
                        type: "text",
                      },
                      {
                        replace_bracket_value_in: "Others_aqua_farming_tools",
                        value: [],
                        label:
                          "Who owns most of the frequently used equipment? ([replace_value])",
                        name: "harrows_ownership",
                        required: true,
                        type: "multi_select",
                        options: [
                          {
                            name: "Self/family",
                            value: "Self/family",
                            code: "1",
                          },
                          { name: "Community", value: "Community", code: "2" },
                          { name: "Hirer", value: "Hirer", code: "3" },
                          {
                            name: "Government",
                            value: "Government",
                            code: "4",
                          },
                        ],
                      },
                    ],
                  },
                ],
              },
            ],
          },
          {
            value: "None",
            uuid: "None farming tools",
            parallel_uuid: [
              "Livestock farming tools",
              "Aquaculture farming tools",
              "Crop farming tools",
            ],
          },
        ],
      },

      {
        required: true,
        q_code: "H07",
        label: "What are the main types of Transportation vehicles in use?",
        type: "radio",
        name: "main_type_transportation",
        options: [
          {
            value: "Bicycles",
            code: "A",
            uuid: "A",
            parallel_uuid: ["B", "C", "D", "E", "F", "G"],
          },
          {
            value: "Boats",
            code: "B",
            uuid: "B",
            parallel_uuid: ["A", "C", "D", "E", "F", "G"],
          },
          {
            value: "Motorcycle",
            code: "C",
            uuid: "C",
            parallel_uuid: ["A", "B", "D", "E", "F", "G"],
          },
          {
            value: "Ox carts",
            code: "D",
            uuid: "D",
            parallel_uuid: ["A", "B", "C", "E", "F", "G"],
          },
          {
            value: "Tractors",
            code: "E",
            uuid: "E",
            parallel_uuid: ["A", "B", "C", "D", "F", "G"],
          },
          {
            value: "Wheelbarrow",
            code: "F",
            uuid: "F",
            parallel_uuid: ["A", "B", "C", "D", "E", "G"],
          },
          {
            value: "None",
            code: "G",
            uuid: "G",
            parallel_uuid: ["A", "B", "C", "D", "E", "F"],
          },
        ],
        value: [],
      },

      {
        q_code: "H12",
        type: "multi_select",
        label: "Do you have any of the following farm structures?",
        value: [],
        required: true,
        name: "aqua_farming_tools",
        options: [
          {
            value: "Spray race",
            code: "A",
          },
          {
            value: "Animal Dip",
            code: "B",
          },
          {
            value: "Loading Ramp",
            code: "C",
          },
          {
            value: "Zero Grazing Unit",
            code: "D",
          },
          {
            value: "Hay Store",
            code: "E",
          },
          {
            value: "Feed Store",
            code: "F",
          },
          {
            value: "Sick Bay",
            code: "G",
          },
          {
            value: "Cattle Boma",
            code: "H",
          },
          {
            value: "Milking parlor",
            code: "I",
          },
          {
            value: "Animal crush",
            code: "J",
          },
          {
            value: "Traditional Granary",
            code: "K",
          },
          {
            value: "Modern Granary",
            code: "L",
          },
          {
            value: "General Store",
            code: "M",
          },
          {
            value: "Hay Bailers",
            code: "N",
          },
          {
            value: "Green house",
            code: "O",
          },
          {
            value: "Bee House",
            code: "P",
          },
          {
            value: "Hatchery",
            code: "Q",
          },
          {
            value: "Apiary",
            code: "R",
          },
          {
            value: "Cold stores",
            code: "S",
          },
          {
            value: "Pack houses",
            code: "T",
          },
          {
            value: "Charcoal cooler",
            code: "U",
          },
          {
            value: "None",
            code: "V",
          },
        ],
      },
    ],
  },
  {
    name: "Section J",
    heading: "SECTION J:FINANCIAL AND SERVICES",
    content: [
      {
        q_code: "J01",
        type: "multi_select",
        label: "What is your main source of income?",
        required: true,
        name: "source_income",
        value: [],
        options: [
          {
            value: "Sale of farming produce",
            uuid: "Sale_of_farming_produce",
            parallel_uuid: [
              "Non_farm_Trading",
              "Salary_from_employment_elsewhere",
              "Casual_labor_elsewhere",
              "Pension",
              "Remittances",
              "Cash_transfer",
              "Other",
            ],
          },
          {
            value: "Sale of livestock/livestock products",
            uuid: "Sale_of_livestock_produce",
            parallel_uuid: [
              "Sale_of_farming_produce",
              "Non_farm_Trading",
              "Salary_from_employment_elsewhere",
              "Casual_labor_elsewhere",
              "Pension",
              "Remittances",
              "Cash_transfer",
              "Other",
            ],
          },
          {
            value: "Non-farm Trading",
            uuid: "Non_farm_Trading",
            parallel_uuid: [
              "Sale_of_farming_produce",
              "Sale_of_livestock_produce",
              "Salary_from_employment_elsewhere",
              "Casual_labor_elsewhere",
              "Pension",
              "Remittances",
              "Cash_transfer",
              "Other",
            ],
          },
          {
            value: "Salary from employment elsewhere",
            uuid: "Salary_from_employment_elsewhere",
            parallel_uuid: [
              "Sale_of_livestock_produce",
              "Sale_of_farming_produce",
              "Non_farm_Trading",
              "Casual_labor_elsewhere",
              "Pension",
              "Remittances",
              "Cash_transfer",
              "Other",
            ],
          },
          {
            value: "Casual labor elsewhere",
            uuid: "Casual_labor_elsewhere",
            parallel_uuid: [
              "Sale_of_livestock_produce",
              "Sale_of_farming_produce",
              "Non_farm_Trading",
              "Salary_from_employment_elsewhere",
              "Pension",
              "Remittances",
              "Cash_transfer",
              "Other",
            ],
          },
          {
            value: "Pension",
            uuid: "Pension",
            parallel_uuid: [
              "Sale_of_livestock_produce",
              "Sale_of_farming_produce",
              "Non_farm_Trading",
              "Salary_from_employment_elsewhere",
              "Casual_labor_elsewhere",
              "Remittances",
              "Cash_transfer",
              "Other",
            ],
          },
          {
            value: "Remittances",
            uuid: "Remittances",
            parallel_uuid: [
              "Sale_of_livestock_produce",
              "Sale_of_farming_produce",
              "Non_farm_Trading",
              "Salary_from_employment_elsewhere",
              "Casual_labor_elsewhere",
              "Pension",
              "Cash_transfer",
              "Other",
            ],
          },
          {
            value: "Cash transfer",
            uuid: "Cash_transfer",
            parallel_uuid: [
              "Sale_of_livestock_produce",
              "Sale_of_farming_produce",
              "Non_farm_Trading",
              "Salary_from_employment_elsewhere",
              "Casual_labor_elsewhere",
              "Pension",
              "Remittances",
              "Other",
            ],
          },
          {
            value: "Other",
            uuid: "Other_main_source_income",
            parallel_uuid: [
              "Sale_of_livestock_produce",
              "Sale_of_farming_produce",
              "Non_farm_Trading",
              "Salary_from_employment_elsewhere",
              "Casual_labor_elsewhere",
              "Pension",
              "Remittances",
              "Cash_transfer",
            ],
            questions: [
              {
                label: "What is the other source of income?",
                name: "other_source_income",
                value: null,
                type: "text",
              },
            ],
          },
        ],
      },
      {
        q_code: "J02",
        type: "text",
        label:
          "What percentage of household income comes from farming activities?",
        value: "",
        required: true,
        keyboardType: "numeric",
        max: 100,
        minimum: 0,
        name: "percentage_household_income",
      },
      {
        q_code: "J03",
        label: "Do you belong to any farmer groups?",
        type: "radio",
        value: [],
        name: "belong_to_farmer_group",
        options: [
          {
            value: "Yes",
            uuid: "yes_farmer_group",
            parallel_uuid: ["no_farmer_group"],
            questions: [
              {
                q_code: "J03_1",
                label: "Which of the following farmer groups do you belong to?",
                value: [],
                name: "farmer_group",
                type: "multi_select",
                options: [
                  {
                    value: "Producer Group",
                    uuid: "Producer Group",
                    parallel_uuid: [
                      "Marketing Group",
                      "Table Banking Group",
                      "Common Interest Group",
                      "Vulnerable/ Marginalized Group",
                      "Faith Based Organizations",
                      "Community Based Organization",
                      "Other (Specify)_farmer_group",
                    ],
                    questions: [
                      {
                        label: "Name of Producer Group",
                        type: "text",
                        name: "name_producer_group",
                        value: null,
                      },
                      {
                        label:
                          "Where is the [replace_value] Producer Group located, enter a name of the location",
                        placeholder: "Kangemi",
                        type: "text",
                        name: "location_producer_group",
                        value: null,
                        replace_bracket_value_in: "name_producer_group",
                      },
                    ],
                  },
                  {
                    value: "Marketing Group",
                    uuid: "Marketing Group",
                    parallel_uuid: [
                      "Producer Group",
                      "Table Banking Group",
                      "Common Interest Group",
                      "Vulnerable/ Marginalized Group",
                      "Faith Based Organizations",
                      "Community Based Organization",
                      "Other (Specify)_farmer_group",
                    ],
                    questions: [
                      {
                        label: "Name of Marketing Group",
                        type: "text",
                        name: "name_marketing_group",
                        value: null,
                      },
                      {
                        label:
                          "Where is the [replace_value] Marketing Group located, enter a name of the location",
                        placeholder: "Kangemi",
                        type: "text",
                        name: "location_marketing_group",
                        value: null,
                        replace_bracket_value_in: "name_marketing_group",
                      },
                    ],
                  },
                  {
                    name: "Table Banking Group",
                    value: "Table Banking Group",
                    uuid: "Table Banking Group",
                    parallel_uuid: [
                      "Producer Group",
                      "Marketing Group",
                      "Common Interest Group",
                      "Vulnerable/ Marginalized Group",
                      "Faith Based Organizations",
                      "Community Based Organization",
                      "Other (Specify)_farmer_group",
                    ],
                    questions: [
                      {
                        label: "Name of Table Banking Group",
                        type: "text",
                        name: "name_table_banking_group",
                        value: null,
                      },
                      {
                        label:
                          "Where is the [replace_value] Table Banking Group located, enter a name of the location",
                        placeholder: "Kangemi",
                        type: "text",
                        name: "location_table_banking_group",
                        value: null,
                        replace_bracket_value_in: "name_table_banking_group",
                      },
                    ],
                  },
                  {
                    value: "Common Interest Group",
                    uuid: "Common Interest Group",
                    parallel_uuid: [
                      "Producer Group",
                      "Marketing Group",
                      "Table Banking Group",
                      "Vulnerable/ Marginalized Group",
                      "Faith Based Organizations",
                      "Community Based Organization",
                      "Other (Specify)_farmer_group",
                    ],
                    questions: [
                      {
                        label: "Name of Common Interest Group",
                        type: "text",
                        name: "name_common_interest_group",
                        value: null,
                      },

                      {
                        replace_bracket_value_in: "name_common_interest_group",
                        label:
                          "Where is the [replace_value] Common Interest Group located. Enter the name of the location",
                        type: "text",
                        name: "location_common_interest_group",
                        value: null,
                        placeholder: "Kangemi",
                      },
                    ],
                  },
                  {
                    value: "Vulnerable/ Marginalized Group",
                    uuid: "Vulnerable/ Marginalized Group",
                    parallel_uuid: [
                      "Producer Group",
                      "Marketing Group",
                      "Table Banking Group",
                      "Common Interest Group",
                      "Faith Based Organizations",
                      "Community Based Organization",
                      "Other (Specify)_farmer_group",
                    ],
                    questions: [
                      {
                        label: "Name of Vulnerable/ Marginalized Group",
                        type: "text",
                        name: "name_vulnerable_group",
                        value: null,
                      },

                      {
                        replace_bracket_value_in: "name_vulnerable_group",
                        label:
                          "Where is the [replace_value] Vulnerable/ Marginalized Group located. Enter the name of the location",
                        type: "text",
                        name: "location_vulnerable_group",
                        value: null,
                        placeholder: "Kangemi",
                      },
                    ],
                  },
                  {
                    value: "Faith Based Organizations",
                    uuid: "Faith Based Organizations",
                    parallel_uuid: [
                      "Producer Group",
                      "Marketing Group",
                      "Table Banking Group",
                      "Common Interest Group",
                      "Vulnerable/ Marginalized Group",
                      "Community Based Organization",
                      "Other (Specify)_farmer_group",
                    ],
                    questions: [
                      {
                        label: "Name of Faith Based Organization",
                        type: "text",
                        name: "name_faith_based_org",
                        value: null,
                      },

                      {
                        replace_bracket_value_in: "name_faith_based_org",
                        label:
                          "Where is the [replace_value] Faith Based Organization located. Enter the name of the location",
                        type: "text",
                        name: "location_faith_based_org",
                        value: null,
                        placeholder: "Kangemi",
                      },
                    ],
                  },
                  {
                    value: "Community Based Organization",
                    uuid: "Community Based Organization",
                    parallel_uuid: [
                      "Producer Group",
                      "Marketing Group",
                      "Table Banking Group",
                      "Common Interest Group",
                      "Vulnerable/ Marginalized Group",
                      "Faith Based Organizations",
                      "Other (Specify)_farmer_group",
                    ],
                    questions: [
                      {
                        label: "Name of Community Based Organization",
                        type: "text",
                        name: "name_cbo",
                        value: null,
                      },
                      {
                        replace_bracket_value_in: "name_cbo",
                        label:
                          "Where is the [replace_value] Community Based Organization located. Enter the name of the location",
                        type: "text",
                        name: "location_cbo",
                        value: null,
                        placeholder: "Kangemi",
                      },
                    ],
                  },
                  {
                    value: "Other (Specify)",
                    uuid: "Other (Specify)_farmer_group",
                    parallel_uuid: [
                      "Producer Group",
                      "Marketing Group",
                      "Table Banking Group",
                      "Common Interest Group",
                      "Vulnerable/ Marginalized Group",
                      "Faith Based Organizations",
                      "Community Based Organization",
                    ],
                    questions: [
                      {
                        label: "Name the other farmer group you belong to",
                        type: "text",
                        name: "other_farmer_group",
                        value: null,
                      },
                      {
                        replace_bracket_value_in: "other_farmer_group",
                        label:
                          "What is the Name of the [replace_value] group you belong to?",
                        type: "text",
                        name: "name_other_farmer_group",
                        value: null,
                      },
                      {
                        replace_bracket_value_in: "name_other_farmer_group",
                        label:
                          "Where is the  [replace_value] farmer group located, enter a name if the location",
                        type: "text",
                        name: "location_other_farmer_group",
                        value: null,
                        placeholder: "Kangemi",
                      },
                    ],
                  },
                ],
              },
            ],
          },
          {
            value: "No",
            uuid: "no_farmer_group",
            parallel_uuid: ["yes_farmer_group"],
          },
        ],
      },
      {
        q_code: "J04",
        label:
          "Where do you access financial / credit services to facilitate your farming operations?",
        type: "multi_select",
        value: [],
        required: true,
        name: "where_access_financial_services",
        options: [
          {
            value: "Self (Salary or Savings)",
            code: "A",
            uuid: "A",
            parallel_uuid: [
              "B",
              "C",
              "D",
              "E",
              "F",
              "G",
              "H",
              "I",
              "J",
              "K",
              "L",
            ],
          },
          {
            value: "Family",
            code: "B",
            uuid: "B",
            parallel_uuid: [
              "A",
              "C",
              "D",
              "E",
              "F",
              "G",
              "H",
              "I",
              "J",
              "K",
              "L",
            ],
          },
          {
            value: "Commercial Bank",
            code: "C",
            uuid: "C",
            parallel_uuid: [
              "A",
              "B",
              "D",
              "E",
              "F",
              "G",
              "H",
              "I",
              "J",
              "K",
              "L",
            ],
          },
          {
            value: "Business partners",
            code: "D",
            uuid: "D",
            parallel_uuid: [
              "A",
              "B",
              "C",
              "E",
              "F",
              "G",
              "H",
              "I",
              "J",
              "K",
              "L",
            ],
          },
          {
            value: "Savings & Credit groups",
            code: "E",
            uuid: "E",
            parallel_uuid: [
              "A",
              "B",
              "C",
              "D",
              "F",
              "G",
              "H",
              "I",
              "J",
              "K",
              "L",
            ],
          },
          {
            value: "Cooperatives",
            code: "F",
            uuid: "F",
            parallel_uuid: [
              "A",
              "B",
              "C",
              "D",
              "E",
              "G",
              "H",
              "I",
              "J",
              "K",
              "L",
            ],
          },
          {
            value: "Micro-finance institutions",
            code: "G",
            uuid: "G",
            parallel_uuid: [
              "A",
              "B",
              "C",
              "D",
              "E",
              "F",
              "H",
              "I",
              "J",
              "K",
              "L",
            ],
          },
          {
            value: "Non-governmental donors",
            code: "H",
            uuid: "H",
            parallel_uuid: [
              "A",
              "B",
              "C",
              "D",
              "E",
              "F",
              "G",
              "I",
              "J",
              "K",
              "L",
            ],
          },
          {
            value: "Mobile Money saving & loans",
            code: "I",
            uuid: "I",
            parallel_uuid: [
              "A",
              "B",
              "C",
              "D",
              "E",
              "F",
              "G",
              "H",
              "J",
              "K",
              "L",
            ],
          },
          {
            value: "Farmer Organization",
            code: "J",
            uuid: "J",
            parallel_uuid: [
              "A",
              "B",
              "C",
              "D",
              "E",
              "F",
              "G",
              "H",
              "I",
              "K",
              "L",
            ],
          },
          {
            value: "Other money lenders",
            code: "K",
            uuid: "K",
            parallel_uuid: [
              "A",
              "B",
              "C",
              "D",
              "E",
              "F",
              "G",
              "H",
              "I",
              "J",
              "L",
            ],
          },
          {
            value: "Other Specify",
            code: "L",
            uuid: "L",
            parallel_uuid: [
              "A",
              "B",
              "C",
              "D",
              "E",
              "F",
              "G",
              "H",
              "I",
              "J",
              "K",
            ],
            questions: [
              {
                label:
                  "Where else do you access financial / credit services to facilitate your farming operations?",
                type: "text",
                value: "",
                name: "where_access_financial_services_other",
              },
            ],
          },
        ],
      },

      {
        q_code: "J05",
        type: "select",
        label: "Do you insure your crops?",
        value: "",
        required: true,
        mode: "dropdown",
        name: "insure_crops",
        options: [
          { name: "Yes", value: "Yes" },
          { name: "No", value: "No" },
        ],
      },

      {
        q_code: "J08",
        type: "select",
        label: "Do you insure your farm buildings and other assets?",
        value: "",
        required: true,
        mode: "dropdown",
        name: "insure_farm_buildings",
        options: [
          { name: "Yes", value: "Yes" },
          { name: "No", value: "No" },
        ],
      },
      {
        q_code: "J09",

        type: "multi_select",
        label:
          "What is your source of information on good agricultural practices (GAP)?",
        required: true,
        name: "information_source",
        value: [],
        options: [
          { value: "Newspaper (Print and Digital)" },
          { value: "Extension services" },
          { value: "Internet" },
          { value: "Radio" },
          { value: "Television" },
          { value: "Public gatherings" },
          { value: "Relatives" },
          { value: "Social media (Instagram, Facebook, Tiktok and others)" },
        ],
      },
      {
        q_code: "J10",
        type: "multi_select",
        label: "What is the mode of extension service that you receive?",
        required: true,
        name: "information_source",
        value: [],
        options: [
          {
            value: "E-Extension",
            uuid: "E_Extension",
            parallel_uuid: [
              "Face_to_face",
              "Group_demonstrations",
              "Peer_to_Peer",
              "Other_mode_extension_service",
            ],
          },
          {
            value: "Face-to-face",
            uuid: "Face_to_face",
            parallel_uuid: [
              "E_Extension",
              "Group_demonstrations",
              "Peer_to_Peer",
              "Other_mode_extension_service",
            ],
          },
          {
            value: "Group demonstrations",
            uuid: "Group_demonstrations",
            parallel_uuid: [
              "E_Extension",
              "Face_to_face",
              "Peer_to_Peer",
              "Other_mode_extension_service",
            ],
          },
          {
            value: "Peer-to-Peer",
            uuid: "Peer_to_Peer",
            parallel_uuid: [
              "E_Extension",
              "Face_to_face",
              "Group_demonstrations",
              "Other_mode_extension_service",
            ],
          },
          {
            value: "Other",
            uuid: "Other_mode_extension_service",
            parallel_uuid: [
              "E_Extension",
              "Face_to_face",
              "Group_demonstrations",
              "Peer_to_Peer",
            ],
            questions: [
              {
                label:
                  "What is the other mode of extension service that you receive?",
                value: null,
                name: "other_mode_extension_service",
                type: "text",
              },
            ],
          },
        ],
      },
      {
        q_code: "J11",
        type: "multi_select",
        label: "Who is your extension service provider?",
        required: true,
        name: "information_source",
        value: [],

        options: [
          {
            value: "National Govt.",
            uuid: "National_Govt",
            parallel_uuid: [
              "County_Government",
              "NGO",
              "Private",
              "Other_mode_extension_service_prov",
            ],
          },
          {
            value: "County Government",
            uuid: "County_Government",
            parallel_uuid: [
              "National_Govt",
              "NGO",
              "Private",
              "Other_mode_extension_service_prov",
            ],
          },
          {
            value: "NGO",
            uuid: "NGO",
            parallel_uuid: [
              "National_Govt",
              "County_Government",
              "Private",
              "Other_mode_extension_service_prov",
            ],
          },
          {
            value: "Private",
            uuid: "Private",
            parallel_uuid: [
              "National_Govt",
              "County_Government",
              "NGO",
              "Other_mode_extension_service_prov",
            ],
          },
          {
            value: "Other",
            uuid: "Other_mode_extension_service_prov",
            parallel_uuid: [
              "National_Govt",
              "County_Government",
              "NGO",
              "Private",
            ],
            questions: [
              {
                label: "Who is your other main extension service provider?",
                value: null,
                name: "other_mode_extension_service_prov",
                type: "text",
              },
            ],
          },
        ],
      },
      {
        q_code: "J12",
        label: "Do you own a smart phone?",
        options: [
          { value: "Yes" },
          {
            value: "No",
          },
        ],
        type: "radio",
        required: true,
        value: [],
      },
    ],
  },
  {
    name: "Section L",
    heading: "SECTION L:SERVICES",
    services: [],
    content: SECTION_L_FORMS.content,
  },

  {
    // name: 'Livestock 2',
    name: "Section F (2)",
    heading: "SECTION F: LIVESTOCK MATERIAL AND SERVICE INPUTS",
    content: [
      {
        type: "multi_select",
        label:
          "Does the household use the following material inputs in livestock production?",
        required: true,
        name: "livestock_input",
        options: [
          { value: "Fertilizer" },
          { value: "Insecticides" },
          { value: "Acaricides" },
          { value: "Vaccines" },
          { value: "Fuel, Grease and Lubricants" },
          { value: "Electricity (Hydro-power)" },
          { value: "Protective clothing purchased for farm employees" },
          { value: "Spares for maintenance of machinery" },
          { value: "Solar Power" },
          {
            value: "Other (Specify)",
            uuid: "Other Specify",
            questions: [
              {
                name: "other_material_input",
                label:
                  "What is the other material inputs in livestock production the household uses",
                value: "",
                type: "text",
              },
            ],
          },
        ],

        value: [],
      },
      {
        type: "multi_select",
        label:
          "Does the household use any of the following types of service inputs in livestock production?",
        required: true,
        name: "service_inputs",
        options: [
          { value: "Livestock spraying" },
          { value: "Livestock Dipping" },
          { value: "Tractor services" },
          { value: "Private veterinary services" },
          { value: "Government veterinary services" },
          { value: "Insurance" },
          { value: "Accounting, secretarial and auditing service" },
          { value: "Farm planning and survey services" },
          { value: "Artificial insemination" },
          { value: "Construction of Livestock Structures" },
          { value: "Dehorning" },
          { value: "Honey Harvesting" },
          { value: "Artificial incubation" },
          { value: "Electro-ejaculation" },
          { value: "Queen rearing" },
          { value: "Livestock products processing" },
          { value: "Dusting" },
        ],

        value: [],
      },
    ],
  },

  {
    name: "Section I",
    description: "LAND AND WATER MANAGEMENT",
    heading: "SECTION I:LAND AND WATER MANAGEMENT",

    content: [
      {
        q_code: "I01",
        label:
          "What sustainable land & environmental Conservation management practices do you carry out on your farm?",
        type: "multi_select",
        value: [],
        name: "conservation_management_practices",
        required: true,
        options: [
          { value: "Trashlines", code: "A" },
          { value: "Grass Strips", code: "B" },
          { value: "Cutoff Drains", code: "C" },
          { value: "Contour Ploughing", code: "D" },
          { value: "Terracing", code: "E" },
          { value: "Deep Ripping", code: "F" },
          { value: "Mulching", code: "G" },
          { value: "Cumbered Beds", code: "H" },
          { value: "Growing Green Cover Crops", code: "I" },
          { value: "Crop Rotation", code: "J" },
          // {value: 'None', code: 'K'},
        ],
      },
      {
        q_code: "I02",
        label:
          '"What sustainable land & environmental Conservation management technologies do you carry out on your farm?',
        type: "multi_select",
        value: [],
        name: "conservation_management_technologies",
        required: true,
        options: [
          { value: "Integrated Pest Management (IPM)", code: "A" },
          { value: "Conservation Agriculture (CA)", code: "B" },
          { value: "Organic Farming", code: "C" },
          { value: "Minimum Tillage", code: "D" },
          { value: "Use of Zai pits", code: "E" },
          { value: "Biogas Production", code: "F" },
        ],
      },
      {
        q_code: "I03",
        label: "Have you benefited from Govt. Subsidized fertilizer?",
        name: "benefited_from_gok_fertilizer",
        required: true,
        value: [],
        type: "radio",
        options: [
          {
            value: "Yes",
          },
          {
            value: "No",
          },
        ],
      },
      {
        q_code: "I04",
        label: "Do you use lime on your soil?",
        name: "use_lime",
        required: true,
        value: [],
        type: "radio",
        options: [
          {
            value: "Yes",
          },
          {
            value: "No",
          },
        ],
      },
      {
        q_code: "I05",
        label: "Have you done soil testing in the last 3 years?",
        name: "soil_testing",
        required: true,
        value: [],
        type: "radio",

        options: [
          {
            value: "Yes",
          },
          {
            value: "No",
          },
        ],
      },
      {
        q_code: "I06",
        label: "Do you undertake irrigation?",
        name: "take_irrigation",
        required: true,
        type: "radio",
        value: [],

        options: [
          {
            name: "Yes",
            value: "Yes",
            uuid: "irrigation_yes",
            parallel_uuid: ["irrigation_no"],
            questions: [
              {
                q_code: "I07",
                label: "What type of irrigation do you undertake",
                name: "take_irrigation",
                required: true,
                value: [],
                type: "multi_select",
                options: [
                  { value: "Furrow/Canal" },
                  { value: "Basin" },
                  { value: "Bucket" },
                  { value: "Sprinker" },
                  {
                    value: "Other",
                    uuid: "other_irrigation",
                    questions: [
                      {
                        q_code: "I07_1",
                        label: "What other type of irrigation do you undertake",
                        name: "take_irrigation_other",
                        required: true,
                        value: "",
                        type: "text",
                      },
                    ],
                  },
                ],
              },

              {
                q_code: "I08",
                label:
                  "What is the main source of water for Irrigation activities?",
                name: "main_source_of_water",
                required: true,
                type: "radio",
                value: [],

                options: [
                  { value: "Natural rivers and streams" },
                  { value: "Man-made Dam" },
                  { value: "Shallow well or borehole" },
                  { value: "Lake" },
                  { value: "Springs" },
                  { value: "Ponds" },
                  { value: "Water pans" },
                ],
              },
              {
                q_code: "I09",
                label: "What is the reliability of the water source?",
                name: "reliability_water_source",
                required: true,
                type: "radio",
                value: [],

                options: [
                  {
                    value:
                      "Has water throughout the year and the amount is more than required for irrigation",
                    code: "1",
                  },
                  {
                    value:
                      "Has just adequate water to meet irrigation requirements",
                    code: "2",
                  },
                  {
                    value:
                      "Has water throughout the year but it is inadequate during some months",
                    code: "3",
                  },
                  {
                    value: "Does not have water during some months",
                    code: "4",
                  },
                ],
              },
              {
                q_code: "I10",
                label:
                  "What method does the  the household use for abstraction of irrigation water?",
                name: "abstraction_of_irrigation_water",
                required: true,
                type: "radio",
                value: [],

                options: [
                  { value: "Gravity", code: "1" },
                  { value: "Pumping (Electricity)", code: "2" },
                  { value: "Pumping (Fuel)", code: "3" },
                  { value: "Pumping (Solar)", code: "4" },
                  { value: "Pumping (Manual)", code: "5" },
                  { value: "Manual pulley", code: "6" },
                  { value: "Bucket", code: "7" },
                ],
              },
              {
                q_code: "I11",
                type: "text",
                label:
                  "What is the total area that is developed for irrigation?(Acres) ",
                value: "",
                name: "total_area_for_irrigation",
                keyboardType: "decimal-pad",
              },
              {
                q_code: "I12",
                type: "text",
                label:
                  "What is the total size of the cropland (acres) actually irrigated in the last 12 months?",
                value: "",
                name: "total_cropland",
                keyboardType: "decimal-pad",
              },

              {
                q_code: "I13",
                type: "multi_select",
                label: "Select the type of crop you irrigate",
                value: [],
                name: "crop_type_irrigated",
                keyboardType: "decimal-pad",
                options: [
                  {
                    q_code: "I13_A",
                    value: "Annual crop",
                    uuid: "type_crop_irrigated_annual",
                    parallel_uuid: ["type_crop_irrigated_Perennial"],
                    questions: [
                      {
                        type: "multi_select_crop",
                        required: true,
                        name: "annual_crop",
                        value: [],
                        label:
                          "What is the main Annual or temporary enterprise and operated acreage in each farm in that County?		",
                        options: crops_annual.map((crop, index) => {
                          const code = `A${index + 1}`;
                          const parallel_uuid = crops_annual
                            .map((_, idx) => `A${idx + 1}`)
                            .filter((c) => c !== code);
                          return {
                            value: crop,
                            code,
                            uuid: code,
                            parallel_uuid,
                            questions: [
                              {
                                q_code: "I14",
                                label: `What is the operated acreage (acres) of ${crop} in each farm in that county?`,
                                name: `acreage_${crop.toLowerCase().replace(/[\s\-]/g, "_")}`,
                                type: "text",
                                value: "",
                                keyboardType: "decimal-pad",
                              },
                            ],
                          };
                        }),
                      },
                    ],
                  },
                  {
                    q_code: "I15",
                    value: "Perennial crop",
                    uuid: "type_crop_irrigated_Perennial",
                    parallel_uuid: ["type_crop_irrigated_annual"],
                    questions: [
                      {
                        type: "multi_select_crop",
                        required: true,
                        name: "perennial_crop",
                        value: [],
                        label:
                          "What is the main Perennial crop and operated acreage / number of trees in each farm in that County?",
                        options: [
                          "Aloe",
                          "Alstromeria",
                          "Apples",
                          "Apricots",
                          "Arrow root",
                          "Avocados",
                          "Bamboo",
                          "Bananas",
                          "Bixa",
                          "Bracharia",
                          "Calliandra",
                          "Cashew nuts",
                          "Cassava",
                          "Castor",
                          "Cloves",
                          "Cocoa",
                          "Coconuts",
                          "Coffee",
                          "Custard Apple",
                          "Dates",
                          "Dragon fruit",
                          "Grapefruits",
                          "Guatemala",
                          "Guavas",
                          "Jack fruit",
                          "Jatropha",
                          "Jojoba",
                          "Lemons",
                          "Leucaena",
                          "Lime",
                          "Macadamia nuts",
                          "Miraa",
                          "Moringa",
                          "Napier",
                          "Oil Palm",
                          "Oranges",
                          "Papyrus",
                          "Passion fruits",
                          "Pawpaws",
                          "Peaches",
                          "Pears",
                          "Pennisetum",
                          "Pineapples",
                          "Plantains",
                          "Plums",
                          "Pyrethrum",
                          "Rhodes grass",
                          "Roses",
                          "Sisal",
                          "Sugar Cane",
                          "Tangerines",
                          "Tea",
                          "White Sapote",
                          "Yams",
                        ].map((crop, index) => {
                          const code = `B${index + 1}`;
                          const parallel_uuid = Array.from(
                            { length: 54 },
                            (_, idx) => `B${idx + 1}`,
                          ).filter((c) => c !== code);
                          const isSpecial =
                            special_prenial_crops.includes(crop);
                          return {
                            value: crop,
                            code,
                            uuid: code,
                            parallel_uuid,
                            questions: [
                              {
                                q_code: "I16",
                                label: isSpecial
                                  ? `What is the operated acreage (acres) of  ${crop} in each farm in that county?`
                                  : `What is the number of trees of ${crop} in each farm in that county?`,
                                name: `${isSpecial ? "acreage" : "number"}_${crop.toLowerCase().replace(/[\s\-]/g, "_")}`,
                                type: "text",
                                value: "",
                                keyboardType: isSpecial
                                  ? "numeric"
                                  : "decimal-pad",
                              },
                            ],
                          };
                        }),
                      },
                    ],
                  },
                ],
              },

              // {
              //   label:
              //     'What is the method of abstraction of irrigation water for the household?',
              //   name: 'method_of_abstraction_of_irrigation',
              //   required: true,
              //   type: 'radio',
              //   value: [],

              //   options: [
              //     {value: 'Gravity'},
              //     {value: 'Pumping (Electricity)'},
              //     {value: 'Pumping (Fuel)'},
              //     {value: 'Pumping (Solar)'},
              //     {value: 'Pumping (Manual)'},
              //     {value: 'Manual pulley'},
              //     {value: 'Bucket'},

              //   ],
              // },
              {
                q_code: "I17",
                label:
                  "What type of irrigation scheme does the farm belong to?",
                name: "method_of_irrigation_scheme",
                required: true,
                type: "radio",
                value: [],

                options: [
                  {
                    value: "Private on farm initiative",
                    uuid: "Private on farm initiative",
                    parallel_uuid: [
                      "Public irrigation scheme",
                      "Community scheme",
                    ],
                  },
                  {
                    value: "Community scheme",
                    uuid: "Community scheme",
                    parallel_uuid: [
                      "Public irrigation scheme",
                      "Private on farm initiative",
                    ],
                    questions: [
                      {
                        q_code: "I18",
                        type: "text",
                        label:
                          "If it is a community irrigation scheme, What is the name of the scheme?",
                        value: "",
                        name: "community_scheme_name",
                        keyboardType: "default",
                      },
                      {
                        q_code: "I19",
                        label:
                          "What is the implementing body for the irrigation scheme?",
                        name: "implementing_body",
                        required: true,
                        type: "radio",
                        value: [],
                        options: [
                          {
                            value: "County Government",
                            uuid: "county_government",
                            parallel_uuid: [
                              "ministry_of_water",
                              "national_irrigation_authority",
                              "government_ministry",
                              "non_governmental_organisation",
                              "other_implementing_body",
                            ],
                          },
                          {
                            value: "Ministry of Water, Sanitation & Irrigation",
                            uuid: "ministry_of_water",
                            parallel_uuid: [
                              "county_government",
                              "national_irrigation_authority",
                              "government_ministry",
                              "non_governmental_organisation",
                              "other_implementing_body",
                            ],
                          },
                          {
                            value: "National Irrigation Authority",
                            uuid: "national_irrigation_authority",
                            parallel_uuid: [
                              "county_government",
                              "ministry_of_water",
                              "government_ministry",
                              "non_governmental_organisation",
                              "other_implementing_body",
                            ],
                          },
                          {
                            value: "Government Ministry",
                            uuid: "government_ministry",
                            parallel_uuid: [
                              "county_government",
                              "ministry_of_water",
                              "national_irrigation_authority",
                              "non_governmental_organisation",
                              "other_implementing_body",
                            ],
                          },
                          {
                            value: "Non Governmental Organisation",
                            uuid: "non_governmental_organisation",
                            parallel_uuid: [
                              "county_government",
                              "ministry_of_water",
                              "national_irrigation_authority",
                              "government_ministry",
                              "other_implementing_body",
                            ],
                          },
                          {
                            value: "Other",
                            uuid: "other_implementing_body",
                            parallel_uuid: [
                              "county_government",
                              "ministry_of_water",
                              "national_irrigation_authority",
                              "government_ministry",
                              "non_governmental_organisation",
                            ],
                            questions: [
                              {
                                type: "text",
                                label:
                                  "What is the other implementing body for the irrigation scheme?",
                                value: "",
                                name: "other_implementing_body_irrigation",
                                keyboardType: "default",
                              },
                            ],
                          },
                        ],
                      },
                    ],
                  },
                  {
                    value: "Public irrigation scheme",
                    uuid: "Public irrigation scheme",
                    parallel_uuid: [
                      "Community scheme",
                      "Private on farm initiative",
                    ],
                    questions: [
                      {
                        q_code: "I18_2",
                        type: "text",
                        label:
                          "If it is a Public irrigation scheme, What is the name of the scheme?",
                        value: "",
                        name: "public_scheme_name",
                        keyboardType: "default",
                      },
                      {
                        q_code: "I19_2",
                        label:
                          "What is the implementing body for the irrigation scheme?",
                        name: "implementing_body",
                        required: true,
                        type: "radio",
                        value: [],
                        options: [
                          {
                            value: "County Government",
                            uuid: "county_government",
                            parallel_uuid: [
                              "ministry_of_water",
                              "national_irrigation_authority",
                              "government_ministry",
                              "non_governmental_organisation",
                              "other_implementing_body",
                            ],
                          },
                          {
                            value: "Ministry of Water, Sanitation & Irrigation",
                            uuid: "ministry_of_water",
                            parallel_uuid: [
                              "county_government",
                              "national_irrigation_authority",
                              "government_ministry",
                              "non_governmental_organisation",
                              "other_implementing_body",
                            ],
                          },
                          {
                            value: "National Irrigation Authority",
                            uuid: "national_irrigation_authority",
                            parallel_uuid: [
                              "county_government",
                              "ministry_of_water",
                              "government_ministry",
                              "non_governmental_organisation",
                              "other_implementing_body",
                            ],
                          },
                          {
                            value: "Government Ministry",
                            uuid: "government_ministry",
                            parallel_uuid: [
                              "county_government",
                              "ministry_of_water",
                              "national_irrigation_authority",
                              "non_governmental_organisation",
                              "other_implementing_body",
                            ],
                          },
                          {
                            value: "Non Governmental Organisation",
                            uuid: "non_governmental_organisation",
                            parallel_uuid: [
                              "county_government",
                              "ministry_of_water",
                              "national_irrigation_authority",
                              "government_ministry",
                              "other_implementing_body",
                            ],
                          },
                          {
                            value: "Other",
                            uuid: "other_implementing_body",
                            parallel_uuid: [
                              "county_government",
                              "ministry_of_water",
                              "national_irrigation_authority",
                              "government_ministry",
                              "non_governmental_organisation",
                            ],
                            questions: [
                              {
                                type: "text",
                                label:
                                  "What is the other implementing body for the irrigation scheme?",
                                value: "",
                                name: "other_implementing_body_irrigation",
                                keyboardType: "default",
                              },
                            ],
                          },
                        ],
                      },
                    ],
                  },
                ],
              },

              {
                q_code: "I20",
                label:
                  "Is there an association or a management unit for the irrigation infrastructure in place?",
                name: "association_or_a_management_unit_for_the_irrigation",
                required: true,
                type: "radio",
                value: [],

                options: [
                  {
                    value: "Yes",
                    uuid: "association_or_a_management_unit_for_the_irrigation_yes",
                    parallel_uuid: [
                      "association_or_a_management_unit_for_the_irrigation_no",
                    ],
                    questions: [
                      {
                        q_code: "I21",
                        type: "text",
                        label:
                          "What is the name of the association or the management unit?",
                        value: "",
                        name: "association_or_a_management_unit_for_the_irrigation_name",
                        keyboardType: "default",
                      },
                      {
                        q_code: "I22",
                        label:
                          "Does the association or management unit charge the household an irrigation service fee?",
                        name: "charge_irrigation_service_fee",
                        required: true,
                        type: "radio",
                        value: [],

                        options: [
                          {
                            value: "Yes",
                            uuid: "charge_irrigation_service_fee_yes",
                            parallel_uuid: ["charge_irrigation_service_fee_no"],
                            questions: [
                              {
                                q_code: "I23",
                                label: "What are the charges based on?",
                                name: "charge_irrigation_service_fee_based_on",
                                required: true,
                                type: "select",
                                value: [],

                                options: [
                                  { name: "Group Meter", value: "Group Meter" },
                                  { name: "Acreage", value: "Acreage" },
                                  { name: "Others", value: "Others" },
                                ],
                              },
                            ],
                          },
                          {
                            value: "No",
                            uuid: "charge_irrigation_service_fee_no",
                            parallel_uuid: [
                              "charge_irrigation_service_fee_yes",
                            ],
                          },
                        ],
                      },
                    ],
                  },
                  {
                    value: "No",
                    uuid: "association_or_a_management_unit_for_the_irrigation_no",
                    parallel_uuid: [
                      "association_or_a_management_unit_for_the_irrigation_yes",
                    ],
                  },
                ],
              },

              {
                q_code: "I24",
                label: "Do you have an irrigation water storage facility?",
                name: "have_irrigation_storage_facility",
                required: true,
                type: "radio",
                value: [],
                options: [
                  {
                    name: "Yes",
                    value: "Yes",
                    uuid: "have_irrigation_storage_facility_yes",
                    parallel_uuid: ["have_irrigation_storage_facility_no"],
                    questions: [
                      {
                        q_code: "I25",
                        label:
                          "What is the capacity of the storage facility (m3)?",
                        name: "storage_capacity",
                        required: true,
                        type: "radio",
                        value: [],
                        options: [
                          { name: "0 - 1500", value: "0 - 1500" },
                          { name: "1500 - 3000", value: "1500 - 3000" },
                          { name: "Above 3000", value: "Above 3000" },
                        ],
                      },
                      {
                        q_code: "I25_2",
                        label: "What is the reliability of the water source?",
                        name: "reliability_of_water_source",
                        required: true,
                        type: "radio",
                        value: [],
                        options: [
                          {
                            name: "More than adequate to meet all irrigation needs throughout the year",
                            value:
                              "More than adequate to meet all irrigation needs throughout the year",
                          },
                          {
                            name: "Just adequate to meet irrigation requirements",
                            value:
                              "Just adequate to meet irrigation requirements",
                          },
                          {
                            name: "Inadequate in some months",
                            value: "Inadequate in some months",
                          },
                          {
                            name: "Inadequate throughout the year",
                            value: "Inadequate throughout the year",
                          },
                        ],
                      },
                      {
                        q_code: "I26",
                        label:
                          "Is the water storage facility adequate to meet all irrigation needs?",
                        name: "reliability_of_water_source_to_meet_irrigation_needs",
                        required: true,
                        type: "radio",
                        value: [],
                        options: [
                          {
                            value: "Yes",
                          },
                          {
                            value: "No",
                          },
                        ],
                      },
                    ],
                  },
                  {
                    name: "No",
                    value: "No",
                    uuid: "have_irrigation_storage_facility_no",
                    parallel_uuid: ["have_irrigation_storage_facility_yes"],
                  },
                ],
              },

              {
                q_code: "I27",
                label:
                  "Is the household part of a Farmer Producer and Marketing Group?",
                name: "farmer_producer_group",
                required: true,
                type: "radio",
                value: [],
                options: [
                  {
                    value: "Yes",
                    uuid: "farmer_producer_group_yes",
                  },
                  {
                    value: "No",
                    uuid: "farmer_producer_group_no",
                  },
                ],
              },
            ],
          },
          {
            name: "No",
            value: "No",
            uuid: "irrigation_no",
            parallel_uuid: ["irrigation_yes"],
          },
        ],
      },
    ],
  },
  {
    name: "Section F",
    heading: "SECTION F:LIVESTOCK",
    note: "For this section, selecting an option  generates other section, use the top sections to navigate to the livestock selected form.",
    content: [
      {
        label:
          "Which of the following livestock types does any member of the household currently keep?",
        value: [],
        name: "livestock_type",
        required: true,
        type: "multi_select",
        options: [
          {
            name: "Cattle",
            value: "Cattle",
            code: "01",
          },
          {
            name: "Goats",
            value: "Goats",
            code: "02",
          },
          {
            name: "Sheep",
            value: "Sheep",
            code: "03",
          },
          {
            name: "Camel",
            value: "Camel",
            code: "04",
          },
          {
            name: "Donkeys",
            value: "Donkeys",
            code: "05",
          },
          {
            name: "Horses",
            value: "Horses",
            code: "06",
          },
          {
            name: "Poultry Chicken",
            value: "Poultry Chicken",
            code: "07",
          },
          {
            name: "Turkey Ducks Geese",
            value: "Turkey Ducks Geese",
            code: "08",
          },
          {
            name: "Rabbits",
            value: "Rabbits",
            code: "09",
          },
          {
            name: "Pigs",
            value: "Pigs",
            code: "10",
          },
          {
            name: "Apiculture",
            value: "Apiculture",
            code: "11",
          },
          {
            name: "Crocodiles",
            value: "Crocodiles",
            code: "12",
          },
          {
            name: "Ostriches",
            value: "Ostriches",
            code: "13",
          },
          {
            name: "Guinea Fowl",
            value: "Guinea Fowl",
            code: "14",
          },
          {
            name: "Companion Animals",
            value: "Companion Animals",
            code: "15",
          },
          {
            name: "Other Livestock",
            value: "Other Livestock",
            code: "16",
          },
        ],
      },
      {
        type: "radio",
        label: "Do you insure your livestock?",
        value: [],
        required: true,
        mode: "dropdown",
        name: "insure_livestock",
        options: [
          { name: "Yes", value: "Yes" },
          { name: "No", value: "No" },
        ],
      },
    ],
  },

  {
    name: "Consent",
    heading: "Consent",
    services: [],
    content: [
      {
        q_code: "Consent_1",
        label:
          "Do you consent to the collection, storage, and use of your personal and farm data in accordance with the Data Protection Act, 2019 (Kenya), for purposes of agricultural planning, policy development, and service delivery by the Ministry of Agriculture and its authorized partners?",
        options: [
          {
            value: "Yes",
            uuid: "yes_constent_1",
            parallel_uuid: ["no_constent_1"],
          },
          {
            value: "No",
            uuid: "no_constent_1",
            parallel_uuid: ["yes_constent_1"],
          },
        ],
        type: "radio",
        required: true,
        value: [],
        name: "Consent_3",
      },
      {
        q_code: "Consent_2",
        label:
          "Do you understand that you have the right to withdraw your consent at any time by notifying the Ministry of Agriculture or the data controller?",
        options: [
          {
            value: "Yes",
            uuid: "yes_constent_2",
            parallel_uuid: ["no_constent_2"],
          },
          {
            value: "No",
            uuid: "no_constent_2",
            parallel_uuid: ["yes_constent_2"],
          },
        ],

        type: "radio",
        required: true,
        value: [],
        name: "Consent_2",
      },
      {
        q_code: "Consent_3",
        label:
          "Do you confirm that the information you have provided is true, accurate, and complete to the best of your knowledge?",
        options: [
          {
            value: "Yes",
            uuid: "yes_constent_3",
            parallel_uuid: ["no_constent_34"],
          },
          {
            value: "No",
            uuid: "no_constent_3",
            parallel_uuid: ["yes_constent_3"],
          },
        ],
        type: "radio",
        required: true,
        value: [],
        name: "Consent_3",
      },
    ],
  },
];

export { FORMS };
