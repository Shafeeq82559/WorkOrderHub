"""Which catalogue part categories fit which equipment. Used by the technician app to suggest spares."""

COMPATIBILITY = {
    "Daikin": {
        "FTXM25": {
            "FILTERS": [
                "FIL-00514",
                "FIL-00727",
                "FIL-00948",
                "FIL-01075",
                "FIL-01589",
                "FIL-01829",
            ],
            "ELECTRICAL": [
                "ELE-01208",
                "ELE-01533",
            ],
            "PLUMBING": [
                "PLU-00076",
                "PLU-00606",
                "PLU-00887",
                "PLU-01761",
            ],
            "LIFT": [
                "LIF-00427",
                "LIF-00698",
            ],
            "FIRE": [
                "FIR-00304",
                "FIR-00565",
                "FIR-00697",
                "FIR-00743",
                "FIR-01251",
                "FIR-01881",
            ],
            "CONSUMABLES": [
                "CON-00189",
                "CON-00364",
                "CON-00628",
                "CON-00640",
                "CON-00649",
                "CON-01405",
            ],
        },
        "FTXM35": {
            "FILTERS": [
                "FIL-00305",
                "FIL-01284",
            ],
            "ELECTRICAL": [
                "ELE-00100",
                "ELE-00331",
                "ELE-00991",
                "ELE-01475",
            ],
            "PLUMBING": [
                "PLU-01093",
                "PLU-01231",
            ],
            "LIFT": [
                "LIF-00066",
                "LIF-00487",
                "LIF-00705",
                "LIF-01217",
                "LIF-01517",
            ],
            "FIRE": [
                "FIR-00299",
                "FIR-00864",
                "FIR-00934",
                "FIR-01334",
            ],
            "CONSUMABLES": [
                "CON-01308",
                "CON-01877",
            ],
        },
        "FXSQ50": {
            "FILTERS": [
                "FIL-01011",
                "FIL-01642",
            ],
            "ELECTRICAL": [
                "ELE-00268",
                "ELE-00425",
                "ELE-01499",
                "ELE-01718",
            ],
            "PLUMBING": [
                "PLU-00272",
                "PLU-00848",
                "PLU-01292",
                "PLU-01614",
                "PLU-01837",
                "PLU-01946",
            ],
            "LIFT": [
                "LIF-00346",
                "LIF-00890",
            ],
            "FIRE": [
                "FIR-00121",
                "FIR-00306",
                "FIR-00862",
                "FIR-01731",
            ],
            "CONSUMABLES": [
                "CON-00290",
                "CON-00929",
                "CON-01271",
                "CON-01889",
            ],
        },
        "RZAG71": {
            "FILTERS": [
                "FIL-00929",
                "FIL-01070",
                "FIL-01967",
            ],
            "ELECTRICAL": [
                "ELE-00562",
                "ELE-00651",
                "ELE-00982",
                "ELE-01411",
                "ELE-01495",
            ],
            "PLUMBING": [
                "PLU-00301",
                "PLU-00827",
                "PLU-00963",
                "PLU-01848",
            ],
            "LIFT": [
                "LIF-00773",
                "LIF-01684",
            ],
            "FIRE": [
                "FIR-00368",
                "FIR-01023",
                "FIR-01285",
                "FIR-01778",
                "FIR-01920",
                "FIR-01966",
            ],
            "CONSUMABLES": [
                "CON-00183",
                "CON-00369",
                "CON-00558",
                "CON-01008",
            ],
        },
        "VRV IV": {
            "FILTERS": [
                "FIL-00130",
                "FIL-00740",
                "FIL-01030",
                "FIL-01123",
                "FIL-01602",
                "FIL-01777",
            ],
            "ELECTRICAL": [
                "ELE-00071",
                "ELE-01204",
                "ELE-01360",
                "ELE-01423",
            ],
            "PLUMBING": [
                "PLU-00745",
                "PLU-01146",
                "PLU-01369",
                "PLU-01443",
            ],
            "LIFT": [
                "LIF-00543",
                "LIF-00995",
                "LIF-01577",
                "LIF-01711",
            ],
            "FIRE": [
                "FIR-00697",
                "FIR-01331",
                "FIR-01937",
                "FIR-01960",
            ],
            "CONSUMABLES": [
                "CON-00024",
                "CON-01190",
                "CON-01745",
            ],
        },
    },
    "Mitsubishi": {
        "MSZ-AP25": {
            "FILTERS": [
                "FIL-00514",
                "FIL-00668",
                "FIL-01121",
                "FIL-01376",
                "FIL-01585",
            ],
            "ELECTRICAL": [
                "ELE-00592",
                "ELE-00949",
                "ELE-01025",
                "ELE-01673",
            ],
            "PLUMBING": [
                "PLU-00561",
                "PLU-00708",
                "PLU-00713",
                "PLU-01320",
            ],
            "LIFT": [
                "LIF-00354",
                "LIF-00717",
                "LIF-01727",
                "LIF-01782",
                "LIF-01889",
            ],
            "FIRE": [
                "FIR-00291",
                "FIR-00685",
                "FIR-00747",
                "FIR-01062",
                "FIR-01959",
            ],
            "CONSUMABLES": [
                "CON-00341",
                "CON-00407",
                "CON-00742",
                "CON-01714",
                "CON-01749",
                "CON-01920",
            ],
        },
        "PEAD-M71": {
            "FILTERS": [
                "FIL-00162",
                "FIL-00580",
                "FIL-01374",
                "FIL-01417",
                "FIL-01474",
            ],
            "ELECTRICAL": [
                "ELE-00352",
                "ELE-01190",
                "ELE-01264",
                "ELE-01599",
                "ELE-01918",
            ],
            "PLUMBING": [
                "PLU-00620",
                "PLU-00862",
                "PLU-01133",
                "PLU-01278",
                "PLU-01364",
                "PLU-01918",
            ],
            "LIFT": [
                "LIF-00057",
                "LIF-00328",
                "LIF-00401",
                "LIF-01476",
            ],
            "FIRE": [
                "FIR-00371",
                "FIR-00449",
                "FIR-00904",
                "FIR-01279",
                "FIR-01332",
                "FIR-01555",
            ],
            "CONSUMABLES": [
                "CON-00086",
                "CON-01293",
                "CON-01472",
            ],
        },
        "PUZ-ZM100": {
            "FILTERS": [
                "FIL-00111",
                "FIL-00274",
                "FIL-00340",
                "FIL-00464",
                "FIL-01827",
            ],
            "ELECTRICAL": [
                "ELE-00372",
                "ELE-00650",
            ],
            "PLUMBING": [
                "PLU-00074",
                "PLU-00397",
                "PLU-00851",
                "PLU-00953",
                "PLU-01123",
            ],
            "LIFT": [
                "LIF-00148",
                "LIF-00779",
                "LIF-01253",
                "LIF-01357",
            ],
            "FIRE": [
                "FIR-00002",
                "FIR-00419",
                "FIR-00488",
                "FIR-00766",
                "FIR-01471",
                "FIR-01850",
            ],
            "CONSUMABLES": [
                "CON-00571",
                "CON-00831",
                "CON-01753",
                "CON-01950",
            ],
        },
        "City Multi": {
            "FILTERS": [
                "FIL-00236",
                "FIL-01121",
                "FIL-01411",
                "FIL-01703",
                "FIL-01775",
            ],
            "ELECTRICAL": [
                "ELE-00074",
                "ELE-01127",
                "ELE-01257",
                "ELE-01976",
            ],
            "PLUMBING": [
                "PLU-00195",
                "PLU-00605",
                "PLU-01050",
                "PLU-01117",
            ],
            "LIFT": [
                "LIF-00601",
                "LIF-01190",
                "LIF-01948",
                "LIF-01963",
            ],
            "FIRE": [
                "FIR-00265",
                "FIR-00839",
                "FIR-00859",
                "FIR-01677",
            ],
            "CONSUMABLES": [
                "CON-00292",
                "CON-00322",
                "CON-00757",
                "CON-00958",
                "CON-01103",
                "CON-01316",
            ],
        },
    },
    "Otis": {
        "Gen2": {
            "FILTERS": [
                "FIL-00273",
                "FIL-00408",
                "FIL-00784",
                "FIL-00977",
                "FIL-01155",
                "FIL-01961",
            ],
            "ELECTRICAL": [
                "ELE-00002",
                "ELE-00187",
                "ELE-00720",
                "ELE-01356",
                "ELE-01682",
                "ELE-01830",
            ],
            "PLUMBING": [
                "PLU-00222",
                "PLU-00668",
                "PLU-01159",
                "PLU-01260",
                "PLU-01877",
            ],
            "LIFT": [
                "LIF-00289",
                "LIF-00667",
                "LIF-01156",
                "LIF-01290",
                "LIF-01796",
                "LIF-01826",
            ],
            "FIRE": [
                "FIR-00464",
                "FIR-00597",
                "FIR-00880",
                "FIR-00885",
                "FIR-01011",
            ],
            "CONSUMABLES": [
                "CON-00778",
                "CON-00787",
                "CON-01451",
                "CON-01751",
                "CON-01969",
            ],
        },
        "SkyBuild": {
            "FILTERS": [
                "FIL-00533",
                "FIL-01217",
                "FIL-01221",
            ],
            "ELECTRICAL": [
                "ELE-00041",
                "ELE-00515",
                "ELE-00851",
                "ELE-01017",
            ],
            "PLUMBING": [
                "PLU-00630",
                "PLU-01008",
                "PLU-01904",
                "PLU-01936",
            ],
            "LIFT": [
                "LIF-00049",
                "LIF-00250",
                "LIF-00294",
                "LIF-00977",
            ],
            "FIRE": [
                "FIR-00082",
                "FIR-00503",
                "FIR-00601",
                "FIR-00909",
                "FIR-01601",
                "FIR-01968",
            ],
            "CONSUMABLES": [
                "CON-00028",
                "CON-00804",
                "CON-01694",
            ],
        },
        "Gen360": {
            "FILTERS": [
                "FIL-00499",
                "FIL-00561",
                "FIL-01091",
                "FIL-01148",
                "FIL-01916",
            ],
            "ELECTRICAL": [
                "ELE-00076",
                "ELE-00504",
                "ELE-00549",
                "ELE-01004",
                "ELE-01602",
            ],
            "PLUMBING": [
                "PLU-00586",
                "PLU-00601",
                "PLU-01478",
            ],
            "LIFT": [
                "LIF-00973",
                "LIF-01062",
                "LIF-01246",
                "LIF-01321",
                "LIF-01769",
            ],
            "FIRE": [
                "FIR-00034",
                "FIR-00243",
                "FIR-01523",
                "FIR-01558",
                "FIR-01804",
                "FIR-01833",
            ],
            "CONSUMABLES": [
                "CON-00579",
                "CON-00616",
                "CON-01093",
            ],
        },
    },
    "Kone": {
        "MonoSpace 500": {
            "FILTERS": [
                "FIL-00608",
                "FIL-01086",
                "FIL-01257",
                "FIL-01498",
            ],
            "ELECTRICAL": [
                "ELE-00717",
                "ELE-00951",
            ],
            "PLUMBING": [
                "PLU-01210",
                "PLU-01397",
                "PLU-01526",
                "PLU-01665",
            ],
            "LIFT": [
                "LIF-00006",
                "LIF-00075",
                "LIF-00517",
            ],
            "FIRE": [
                "FIR-00221",
                "FIR-00934",
                "FIR-01405",
                "FIR-01408",
                "FIR-01819",
                "FIR-01878",
            ],
            "CONSUMABLES": [
                "CON-00030",
                "CON-00392",
                "CON-00876",
                "CON-00880",
                "CON-01595",
                "CON-01654",
            ],
        },
        "EcoSpace": {
            "FILTERS": [
                "FIL-01179",
                "FIL-01295",
                "FIL-01329",
                "FIL-01412",
                "FIL-01451",
                "FIL-01953",
            ],
            "ELECTRICAL": [
                "ELE-00790",
                "ELE-00975",
                "ELE-01723",
                "ELE-01759",
                "ELE-01868",
            ],
            "PLUMBING": [
                "PLU-00403",
                "PLU-01398",
                "PLU-01474",
                "PLU-01745",
                "PLU-01841",
            ],
            "LIFT": [
                "LIF-00136",
                "LIF-00953",
                "LIF-01553",
                "LIF-01700",
            ],
            "FIRE": [
                "FIR-00007",
                "FIR-01423",
                "FIR-01596",
                "FIR-01713",
            ],
            "CONSUMABLES": [
                "CON-00587",
                "CON-00968",
                "CON-01193",
                "CON-01328",
                "CON-01599",
            ],
        },
        "TranSys": {
            "FILTERS": [
                "FIL-00293",
                "FIL-00339",
                "FIL-00980",
                "FIL-01424",
            ],
            "ELECTRICAL": [
                "ELE-00315",
                "ELE-00678",
                "ELE-00872",
                "ELE-01020",
                "ELE-01102",
                "ELE-01821",
            ],
            "PLUMBING": [
                "PLU-00100",
                "PLU-00141",
                "PLU-00472",
                "PLU-01109",
                "PLU-01501",
                "PLU-01663",
            ],
            "LIFT": [
                "LIF-00129",
                "LIF-00175",
                "LIF-01622",
                "LIF-01679",
            ],
            "FIRE": [
                "FIR-00683",
                "FIR-01480",
            ],
            "CONSUMABLES": [
                "CON-00101",
                "CON-00141",
                "CON-00830",
                "CON-00997",
                "CON-01437",
            ],
        },
    },
    "Grundfos": {
        "UPS3": {
            "FILTERS": [
                "FIL-00251",
                "FIL-01725",
            ],
            "ELECTRICAL": [
                "ELE-01259",
                "ELE-01323",
                "ELE-01689",
            ],
            "PLUMBING": [
                "PLU-01460",
                "PLU-01833",
            ],
            "LIFT": [
                "LIF-00600",
                "LIF-01446",
                "LIF-01881",
            ],
            "FIRE": [
                "FIR-00307",
                "FIR-00375",
                "FIR-00380",
                "FIR-00848",
                "FIR-01251",
            ],
            "CONSUMABLES": [
                "CON-00138",
                "CON-00437",
                "CON-01275",
            ],
        },
        "MAGNA3": {
            "FILTERS": [
                "FIL-00222",
                "FIL-01138",
            ],
            "ELECTRICAL": [
                "ELE-00118",
                "ELE-00148",
                "ELE-00574",
                "ELE-01170",
                "ELE-01527",
            ],
            "PLUMBING": [
                "PLU-00243",
                "PLU-00276",
                "PLU-00817",
                "PLU-01278",
                "PLU-01521",
                "PLU-01800",
            ],
            "LIFT": [
                "LIF-00188",
                "LIF-00885",
            ],
            "FIRE": [
                "FIR-00724",
                "FIR-01003",
                "FIR-01230",
                "FIR-01404",
            ],
            "CONSUMABLES": [
                "CON-00115",
                "CON-00284",
                "CON-01429",
                "CON-01874",
            ],
        },
        "CR 10": {
            "FILTERS": [
                "FIL-00310",
                "FIL-01165",
                "FIL-01293",
                "FIL-01389",
            ],
            "ELECTRICAL": [
                "ELE-00595",
                "ELE-01127",
                "ELE-01137",
                "ELE-01272",
                "ELE-01865",
                "ELE-01930",
            ],
            "PLUMBING": [
                "PLU-00130",
                "PLU-00540",
                "PLU-01130",
            ],
            "LIFT": [
                "LIF-00521",
                "LIF-01538",
                "LIF-01706",
            ],
            "FIRE": [
                "FIR-00274",
                "FIR-00481",
                "FIR-01059",
                "FIR-01655",
            ],
            "CONSUMABLES": [
                "CON-00368",
                "CON-00797",
                "CON-00929",
                "CON-01509",
            ],
        },
    },
    "Honeywell": {
        "Notifier ID3000": {
            "FILTERS": [
                "FIL-00039",
                "FIL-01342",
                "FIL-01461",
            ],
            "ELECTRICAL": [
                "ELE-00074",
                "ELE-00175",
                "ELE-01174",
                "ELE-01368",
            ],
            "PLUMBING": [
                "PLU-00256",
                "PLU-01769",
            ],
            "LIFT": [
                "LIF-00489",
                "LIF-00799",
                "LIF-00929",
                "LIF-00948",
                "LIF-01217",
                "LIF-01796",
            ],
            "FIRE": [
                "FIR-00221",
                "FIR-00663",
                "FIR-01087",
                "FIR-01632",
                "FIR-01973",
            ],
            "CONSUMABLES": [
                "CON-01111",
                "CON-01485",
            ],
        },
        "Gent Vigilon": {
            "FILTERS": [
                "FIL-00110",
                "FIL-00309",
                "FIL-01738",
                "FIL-01935",
                "FIL-01950",
            ],
            "ELECTRICAL": [
                "ELE-00238",
                "ELE-00457",
                "ELE-01395",
                "ELE-01536",
                "ELE-01627",
            ],
            "PLUMBING": [
                "PLU-01363",
                "PLU-01867",
            ],
            "LIFT": [
                "LIF-00287",
                "LIF-00434",
                "LIF-01280",
                "LIF-01437",
                "LIF-01681",
            ],
            "FIRE": [
                "FIR-00482",
                "FIR-00594",
                "FIR-00683",
                "FIR-00726",
                "FIR-01712",
            ],
            "CONSUMABLES": [
                "CON-00280",
                "CON-00715",
                "CON-00775",
                "CON-00791",
                "CON-01445",
                "CON-01631",
            ],
        },
        "XLS80e": {
            "FILTERS": [
                "FIL-00607",
                "FIL-01293",
                "FIL-01327",
                "FIL-01648",
            ],
            "ELECTRICAL": [
                "ELE-00075",
                "ELE-00742",
                "ELE-01060",
                "ELE-01745",
                "ELE-01969",
            ],
            "PLUMBING": [
                "PLU-00130",
                "PLU-00370",
                "PLU-00441",
                "PLU-00811",
                "PLU-01175",
                "PLU-01516",
            ],
            "LIFT": [
                "LIF-00068",
                "LIF-00076",
            ],
            "FIRE": [
                "FIR-00081",
                "FIR-00401",
                "FIR-00415",
            ],
            "CONSUMABLES": [
                "CON-00986",
                "CON-01355",
                "CON-01558",
                "CON-01822",
                "CON-01920",
            ],
        },
    },
    "Schneider": {
        "Acti9 iC60": {
            "FILTERS": [
                "FIL-00001",
                "FIL-00616",
                "FIL-00875",
                "FIL-00963",
            ],
            "ELECTRICAL": [
                "ELE-00205",
                "ELE-00663",
                "ELE-00878",
                "ELE-00946",
                "ELE-00954",
                "ELE-01888",
            ],
            "PLUMBING": [
                "PLU-00317",
                "PLU-00326",
                "PLU-01339",
            ],
            "LIFT": [
                "LIF-00768",
                "LIF-01780",
            ],
            "FIRE": [
                "FIR-00312",
                "FIR-00962",
                "FIR-01131",
                "FIR-01780",
                "FIR-01803",
            ],
            "CONSUMABLES": [
                "CON-00226",
                "CON-00331",
                "CON-00569",
                "CON-01677",
            ],
        },
        "Easy9": {
            "FILTERS": [
                "FIL-00068",
                "FIL-00482",
                "FIL-00988",
                "FIL-01377",
            ],
            "ELECTRICAL": [
                "ELE-00706",
                "ELE-01894",
            ],
            "PLUMBING": [
                "PLU-00121",
                "PLU-00648",
                "PLU-01409",
                "PLU-01921",
            ],
            "LIFT": [
                "LIF-00936",
                "LIF-01380",
            ],
            "FIRE": [
                "FIR-00242",
                "FIR-00320",
                "FIR-01609",
                "FIR-01739",
                "FIR-01937",
            ],
            "CONSUMABLES": [
                "CON-00492",
                "CON-00597",
                "CON-00930",
                "CON-01382",
            ],
        },
        "PrismaSeT": {
            "FILTERS": [
                "FIL-00069",
                "FIL-00412",
                "FIL-01464",
            ],
            "ELECTRICAL": [
                "ELE-00473",
                "ELE-01178",
            ],
            "PLUMBING": [
                "PLU-00822",
                "PLU-01265",
            ],
            "LIFT": [
                "LIF-00378",
                "LIF-00639",
                "LIF-00959",
                "LIF-01394",
            ],
            "FIRE": [
                "FIR-00137",
                "FIR-00580",
                "FIR-01471",
                "FIR-01500",
            ],
            "CONSUMABLES": [
                "CON-00335",
                "CON-00360",
                "CON-00493",
                "CON-01377",
                "CON-01589",
            ],
        },
    },
    "Baxi": {
        "Duo-tec": {
            "FILTERS": [
                "FIL-00090",
                "FIL-01323",
                "FIL-01927",
            ],
            "ELECTRICAL": [
                "ELE-00013",
                "ELE-00125",
                "ELE-00555",
                "ELE-00882",
                "ELE-00947",
                "ELE-01488",
            ],
            "PLUMBING": [
                "PLU-00093",
                "PLU-00348",
                "PLU-00841",
                "PLU-01396",
                "PLU-01596",
            ],
            "LIFT": [
                "LIF-01124",
                "LIF-01712",
            ],
            "FIRE": [
                "FIR-00146",
                "FIR-00193",
                "FIR-00717",
                "FIR-01158",
                "FIR-01468",
                "FIR-01925",
            ],
            "CONSUMABLES": [
                "CON-01006",
                "CON-01645",
                "CON-01841",
            ],
        },
        "Platinum": {
            "FILTERS": [
                "FIL-00966",
                "FIL-01917",
            ],
            "ELECTRICAL": [
                "ELE-00499",
                "ELE-01399",
            ],
            "PLUMBING": [
                "PLU-00814",
                "PLU-01019",
            ],
            "LIFT": [
                "LIF-00099",
                "LIF-00524",
            ],
            "FIRE": [
                "FIR-00106",
                "FIR-00627",
                "FIR-00914",
                "FIR-01312",
                "FIR-01793",
            ],
            "CONSUMABLES": [
                "CON-00399",
                "CON-01946",
            ],
        },
        "Megaflo": {
            "FILTERS": [
                "FIL-01042",
                "FIL-01312",
                "FIL-01425",
            ],
            "ELECTRICAL": [
                "ELE-00173",
                "ELE-00386",
                "ELE-00479",
                "ELE-01089",
                "ELE-01899",
            ],
            "PLUMBING": [
                "PLU-00178",
                "PLU-00222",
                "PLU-01110",
                "PLU-01620",
            ],
            "LIFT": [
                "LIF-00155",
                "LIF-01226",
                "LIF-01755",
            ],
            "FIRE": [
                "FIR-00036",
                "FIR-00904",
                "FIR-01280",
            ],
            "CONSUMABLES": [
                "CON-00733",
                "CON-00772",
                "CON-00867",
                "CON-00997",
                "CON-01171",
                "CON-01574",
            ],
        },
    },
    "Carrier": {
        "30RB": {
            "FILTERS": [
                "FIL-00026",
                "FIL-00272",
                "FIL-01281",
                "FIL-01487",
                "FIL-01549",
                "FIL-01870",
            ],
            "ELECTRICAL": [
                "ELE-00920",
                "ELE-01411",
                "ELE-01693",
                "ELE-01826",
            ],
            "PLUMBING": [
                "PLU-00237",
                "PLU-00285",
                "PLU-01136",
            ],
            "LIFT": [
                "LIF-00180",
                "LIF-00990",
                "LIF-01582",
                "LIF-01598",
            ],
            "FIRE": [
                "FIR-00272",
                "FIR-00641",
                "FIR-00825",
                "FIR-01679",
            ],
            "CONSUMABLES": [
                "CON-00168",
                "CON-00966",
                "CON-01100",
            ],
        },
        "42N": {
            "FILTERS": [
                "FIL-00173",
                "FIL-01428",
                "FIL-01636",
            ],
            "ELECTRICAL": [
                "ELE-00126",
                "ELE-00503",
                "ELE-00565",
                "ELE-01182",
                "ELE-01365",
            ],
            "PLUMBING": [
                "PLU-00099",
                "PLU-00410",
                "PLU-00510",
                "PLU-01435",
                "PLU-01441",
            ],
            "LIFT": [
                "LIF-00202",
                "LIF-00766",
                "LIF-01808",
                "LIF-01814",
            ],
            "FIRE": [
                "FIR-00862",
                "FIR-01576",
            ],
            "CONSUMABLES": [
                "CON-00778",
                "CON-01139",
                "CON-01541",
                "CON-01576",
            ],
        },
        "AquaSnap": {
            "FILTERS": [
                "FIL-00586",
                "FIL-01836",
            ],
            "ELECTRICAL": [
                "ELE-00058",
                "ELE-00906",
                "ELE-01178",
            ],
            "PLUMBING": [
                "PLU-01343",
                "PLU-01409",
                "PLU-01673",
            ],
            "LIFT": [
                "LIF-00097",
                "LIF-01491",
            ],
            "FIRE": [
                "FIR-00219",
                "FIR-00549",
                "FIR-00784",
                "FIR-01650",
                "FIR-01664",
            ],
            "CONSUMABLES": [
                "CON-00136",
                "CON-00267",
                "CON-00282",
                "CON-00347",
                "CON-00628",
                "CON-00658",
            ],
        },
    },
    "Trane": {
        "CGAM": {
            "FILTERS": [
                "FIL-00585",
                "FIL-00662",
                "FIL-01020",
                "FIL-01385",
            ],
            "ELECTRICAL": [
                "ELE-00131",
                "ELE-01111",
            ],
            "PLUMBING": [
                "PLU-00057",
                "PLU-00058",
                "PLU-00104",
                "PLU-00250",
                "PLU-00267",
                "PLU-01693",
            ],
            "LIFT": [
                "LIF-00529",
                "LIF-00893",
                "LIF-01761",
                "LIF-01945",
            ],
            "FIRE": [
                "FIR-00035",
                "FIR-00257",
                "FIR-00474",
                "FIR-00743",
                "FIR-00879",
                "FIR-01081",
            ],
            "CONSUMABLES": [
                "CON-00026",
                "CON-00677",
                "CON-00734",
            ],
        },
        "RTAF": {
            "FILTERS": [
                "FIL-01197",
                "FIL-01269",
                "FIL-01694",
            ],
            "ELECTRICAL": [
                "ELE-00196",
                "ELE-00550",
                "ELE-01489",
            ],
            "PLUMBING": [
                "PLU-00295",
                "PLU-00351",
                "PLU-00914",
                "PLU-01241",
                "PLU-01292",
                "PLU-01453",
            ],
            "LIFT": [
                "LIF-00243",
                "LIF-00650",
                "LIF-00683",
                "LIF-00880",
                "LIF-01628",
            ],
            "FIRE": [
                "FIR-00468",
                "FIR-00890",
                "FIR-00945",
                "FIR-01222",
                "FIR-01874",
            ],
            "CONSUMABLES": [
                "CON-00100",
                "CON-00905",
                "CON-01572",
            ],
        },
        "Sintesis": {
            "FILTERS": [
                "FIL-00970",
                "FIL-01007",
                "FIL-01091",
            ],
            "ELECTRICAL": [
                "ELE-00004",
                "ELE-00213",
                "ELE-00260",
                "ELE-00860",
                "ELE-01668",
                "ELE-01742",
            ],
            "PLUMBING": [
                "PLU-00003",
                "PLU-00426",
            ],
            "LIFT": [
                "LIF-01182",
                "LIF-01862",
            ],
            "FIRE": [
                "FIR-00988",
                "FIR-01444",
                "FIR-01806",
            ],
            "CONSUMABLES": [
                "CON-00413",
                "CON-00442",
                "CON-00805",
                "CON-00951",
            ],
        },
    },
}


def spares_for(make: str, model: str, category: str | None = None) -> list[str]:
    models = COMPATIBILITY.get(make, {})
    cats = models.get(model, {})
    if category:
        return list(cats.get(category, []))
    out: list[str] = []
    for skus in cats.values():
        out.extend(skus)
    return out


def makes() -> list[str]:
    return sorted(COMPATIBILITY)


def models_for(make: str) -> list[str]:
    return sorted(COMPATIBILITY.get(make, {}))
