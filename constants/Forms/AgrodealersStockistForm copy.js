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

const FORMS_AGRODEALER = [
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
    heading: "SECTION B: AGRODEALER ESTABLISHMENT DETAILS",
    content: [
      {
        q_code: "B01",
        type: "text",
        label: "Name of the Agrodealer establishment",
        name: "agrodealer_establishment_name",
        value: "",
        required: true,
      },

      {
        q_code: "B02",
        type: "gps",
        label: "GPS coordinates of the Agrodealer establishment",
        name: "agrodealer_gps",
        value: "",
        required: true,
      },

      {
        q_code: "B03",
        type: "narration",
        label:
          "GPS accuracy is greater than 15 metres, please retake the GPS coordinates.",
      },

      {
        q_code: "B04",
        type: "text",
        label: "Shopping Centre or Market where the Agrodealer is located",
        name: "shopping_centre_market",
        value: "",
        required: true,
      },

      {
        q_code: "B05",
        type: "text",
        label: "Postal address of the Agrodealer establishment",
        name: "postal_address",
        value: "",
      },

      {
        q_code: "B06",
        type: "text",
        label: "Postal code of the Agrodealer establishment",
        name: "postal_code",
        keyboardType: "numeric",
        value: "",
      },

      {
        q_code: "B07",
        type: "text",
        label: "Postal town of the Agrodealer establishment",
        name: "postal_town",
        value: "",
      },

      {
        q_code: "B08",
        type: "text",
        label: "Mobile Telephone Number of the Agrodealer establishment",
        name: "mobile_telephone",
        keyboardType: "numeric",
        value: "",
        required: true,
      },

      {
        q_code: "B09",
        type: "text",
        label: "Email address of the Agrodealer establishment",
        name: "email_address",
        keyboardType: "email",
        value: "",
      },

      {
        q_code: "B10",
        type: "text",
        label: "Website of the Agrodealer establishment",
        name: "website",
        value: "",
      },
    ],
  },

  {
    name: "Section C",
    heading: "SECTION C: AGRODEALER LOCATION, OWNERSHIP AND SERVICES",
    content: [
      // ------------------------------------------------
      // LOCATION (AUTO FILLED)
      // ------------------------------------------------
      {
        q_code: "C01",
        type: "text",
        label: "County the Agrodealer is located",
        name: "county",
        value: "",
        disabled: true,
      },
      {
        q_code: "C02",
        type: "text",
        label: "Sub county the Agrodealer is located",
        name: "sub_county",
        value: "",
        disabled: true,
      },
      {
        q_code: "C03",
        type: "text",
        label: "Ward the Agrodealer is located",
        name: "ward",
        value: "",
        disabled: true,
      },

      // ------------------------------------------------
      // OWNERSHIP
      // ------------------------------------------------
      {
        q_code: "C04",
        type: "radio",
        label: "Ownership of the Agrodealer establishment",
        name: "ownership_type",
        value: [],
        required: true,
        options: [
          {
            name: "Sole proprietor",
            value: "Sole proprietor",
            code: 1,
            uuid: "sole_proprietor",
            parallel_uuid: [
              "partnership",
              "limited_company",
              "cooperative",
              "other_ownership",
            ],
          },
          {
            name: "Partnership",
            value: "Partnership",
            code: 2,
            uuid: "partnership",
            parallel_uuid: [
              "sole_proprietor",
              "limited_company",
              "cooperative",
              "other_ownership",
            ],
          },
          {
            name: "Limited company",
            value: "Limited company",
            code: 3,
            uuid: "limited_company",
            parallel_uuid: [
              "sole_proprietor",
              "partnership",
              "cooperative",
              "other_ownership",
            ],
          },
          {
            name: "Cooperative",
            value: "Cooperative",
            code: 4,
            uuid: "cooperative",
            parallel_uuid: [
              "sole_proprietor",
              "partnership",
              "limited_company",
              "other_ownership",
            ],
          },
          {
            name: "Other",
            value: "Other",
            code: 5,
            uuid: "other_ownership",
            parallel_uuid: [
              "sole_proprietor",
              "partnership",
              "limited_company",
              "cooperative",
            ],
            questions: [
              {
                q_code: "C04_1",
                option_code: 5,
                type: "text",
                label: "Specify other ownership type",
                name: "other_ownership_type",
                value: "",
                required: true,
                options: [],
              },
            ],
          },
        ],
      },

      // ------------------------------------------------
      // INPUTS SUPPLIED
      // ------------------------------------------------
      {
        q_code: "C05",
        type: "multi_select",
        label: "What types of inputs are supplied by the agro-inputs dealer?",
        name: "inputs_supplied",
        value: [],
        required: true,
        options: [
          {
            name: "Seeds",
            value: "Seeds",
            code: 1,
            uuid: "inputs_seeds",
            parallel_uuid: [],
          },
          {
            name: "Fertilizers",
            value: "Fertilizers",
            code: 2,
            uuid: "inputs_fertilizers",
            parallel_uuid: [],
          },
          {
            name: "Pesticides",
            value: "Pesticides",
            code: 3,
            uuid: "inputs_pesticides",
            parallel_uuid: [],
          },
          {
            name: "Herbicides",
            value: "Herbicides",
            code: 4,
            uuid: "inputs_herbicides",
            parallel_uuid: [],
          },
          {
            name: "Animal feeds",
            value: "Animal feeds",
            code: 5,
            uuid: "inputs_feeds",
            parallel_uuid: [],
          },
          {
            name: "Other",
            value: "Other",
            code: 6,
            uuid: "inputs_other",
            parallel_uuid: [],
            questions: [
              {
                q_code: "C05_1",
                option_code: 6,
                type: "text",
                label: "Specify other input(s)",
                name: "other_inputs_specify",
                value: "",
                required: true,
                options: [],
              },
            ],
          },
        ],
      },

      // ------------------------------------------------
      // SERVICES OFFERED
      // ------------------------------------------------
      {
        q_code: "C06",
        type: "radio",
        label: "Does the Agro-Inputs dealer provide other services to farmers?",
        name: "provides_services",
        value: [],
        required: true,
        options: [
          {
            name: "Yes",
            value: "Yes",
            code: 1,
            uuid: "services_yes",
            parallel_uuid: ["services_no"],
            questions: [
              {
                q_code: "C06_1",
                option_code: 1,
                type: "multi_select",
                label:
                  "If YES, please name the key services provided by the dealer:",
                name: "services_provided",
                value: [],
                options: [
                  {
                    name: "Crop advisory services",
                    value: "Crop advisory services",
                    code: 1,
                    uuid: "service_advisory",
                    parallel_uuid: [],
                  },
                  {
                    name: "Soil testing",
                    value: "Soil testing",
                    code: 2,
                    uuid: "service_soil",
                    parallel_uuid: [],
                  },
                  {
                    name: "Input application guidance",
                    value: "Input application guidance",
                    code: 3,
                    uuid: "service_application",
                    parallel_uuid: [],
                  },
                  {
                    name: "Farmer training / demonstrations",
                    value: "Farmer training / demonstrations",
                    code: 4,
                    uuid: "service_training",
                    parallel_uuid: [],
                  },
                  {
                    name: "Other",
                    value: "Other",
                    code: 5,
                    uuid: "service_other",
                    parallel_uuid: [],
                    questions: [
                      {
                        q_code: "C06_2",
                        option_code: 5,
                        type: "text",
                        label: "Specify other service(s)",
                        name: "other_services_specify",
                        value: "",
                        required: true,
                        options: [],
                      },
                    ],
                  },
                ],
              },
            ],
          },
          {
            name: "No",
            value: "No",
            code: 2,
            uuid: "services_no",
            parallel_uuid: ["services_yes"],
          },
        ],
      },
    ],
  },
];

export { FORMS_AGRODEALER };
