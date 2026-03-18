var APP_DATA = {
  "scenes": [
    {
      "id": "0-entry",
      "name": "ENTRY",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": -0.3072929205345094,
          "pitch": 0.07898867322682435,
          "rotation": 0,
          "target": "3-billing"
        },
        {
          "yaw": 0.14603381956507278,
          "pitch": -0.03509382994165122,
          "rotation": 0,
          "target": "4-staff-counter"
        },
        {
          "yaw": -0.7548354932352765,
          "pitch": 0.060589387595921806,
          "rotation": 0,
          "target": "2-cosmetics-section"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "1-baby-care",
      "name": "BABY CARE",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": -0.7005253864624947,
          "pitch": 0.009256557324681225,
          "rotation": 0,
          "target": "2-cosmetics-section"
        },
        {
          "yaw": 0.5000925051549387,
          "pitch": 0.1378549272068934,
          "rotation": 1.5707963267948966,
          "target": "0-entry"
        },
        {
          "yaw": -0.3314917803419988,
          "pitch": 0.04172517769302608,
          "rotation": 0,
          "target": "3-billing"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "2-cosmetics-section",
      "name": "COSMETICS SECTION",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": -0.4244847178495803,
          "pitch": 0.1471116900686411,
          "rotation": 0,
          "target": "3-billing"
        },
        {
          "yaw": 0.9604717676737131,
          "pitch": 0.014069529234081557,
          "rotation": 0,
          "target": "1-baby-care"
        },
        {
          "yaw": 0.6975381946032755,
          "pitch": -0.04863833996647671,
          "rotation": 0,
          "target": "0-entry"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "3-billing",
      "name": "BILLING",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": 0.4246972852959754,
          "pitch": 0.005189512509842231,
          "rotation": 0,
          "target": "4-staff-counter"
        },
        {
          "yaw": 1.5552030081915973,
          "pitch": 0.1331686674892687,
          "rotation": 0,
          "target": "0-entry"
        },
        {
          "yaw": -2.871385464376303,
          "pitch": 0.17936659892277085,
          "rotation": 0,
          "target": "2-cosmetics-section"
        },
        {
          "yaw": 2.4507100475063055,
          "pitch": 0.12591076283902325,
          "rotation": 0,
          "target": "1-baby-care"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "4-staff-counter",
      "name": "STAFF COUNTER",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": -0.22593449817213163,
        "pitch": 0.025110686500148915,
        "fov": 1.335888521808506
      },
      "linkHotspots": [
        {
          "yaw": 2.9762921043591053,
          "pitch": 0.07513388070471194,
          "rotation": 0,
          "target": "5-center-back"
        },
        {
          "yaw": -1.3082913599075159,
          "pitch": -0.01896146441166202,
          "rotation": 1.5707963267948966,
          "target": "0-entry"
        },
        {
          "yaw": 0.4271065820725859,
          "pitch": 0.09395722017618446,
          "rotation": 0,
          "target": "3-billing"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "5-center-back",
      "name": "CENTER BACK",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": 0.1458007245347268,
        "pitch": 0.008849771612661428,
        "fov": 1.335888521808506
      },
      "linkHotspots": [
        {
          "yaw": -1.6557510089499807,
          "pitch": 0.07176630958958263,
          "rotation": 0,
          "target": "7-left-corner"
        },
        {
          "yaw": 1.7488656209975524,
          "pitch": 0.05951835916447834,
          "rotation": 0,
          "target": "6-right-corner"
        },
        {
          "yaw": 0.05136414552878321,
          "pitch": 0.0970625420799962,
          "rotation": 0,
          "target": "4-staff-counter"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "6-right-corner",
      "name": "RIGHT CORNER",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": -0.4769733470837565,
        "pitch": 0.05022137300031204,
        "fov": 1.335888521808506
      },
      "linkHotspots": [
        {
          "yaw": -1.2679648088441837,
          "pitch": 0.11031800190807672,
          "rotation": 0,
          "target": "5-center-back"
        },
        {
          "yaw": -1.3955518459619327,
          "pitch": 0.05581796570342945,
          "rotation": 1.5707963267948966,
          "target": "7-left-corner"
        },
        {
          "yaw": 0.11093265535418695,
          "pitch": 0.08742419445146155,
          "rotation": 4.71238898038469,
          "target": "4-staff-counter"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "7-left-corner",
      "name": "LEFT CORNER",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": 0.5289782150736038,
        "pitch": 0.06528778490041276,
        "fov": 1.335888521808506
      },
      "linkHotspots": [
        {
          "yaw": 1.2296352460142153,
          "pitch": 0.17161521724013795,
          "rotation": 12.566370614359176,
          "target": "5-center-back"
        },
        {
          "yaw": 1.4277393030473835,
          "pitch": 0.0570248211611748,
          "rotation": 4.71238898038469,
          "target": "6-right-corner"
        },
        {
          "yaw": -0.1161133274977928,
          "pitch": 0.09020322185229013,
          "rotation": 1.5707963267948966,
          "target": "4-staff-counter"
        },
        {
          "yaw": -0.34994923692592295,
          "pitch": 0.02793147320767808,
          "rotation": 0,
          "target": "0-entry"
        }
      ],
      "infoHotspots": []
    }
  ],
  "name": "TURKEE PHARMACY ",
  "settings": {
    "mouseViewMode": "drag",
    "autorotateEnabled": true,
    "fullscreenButton": false,
    "viewControlButtons": false
  }
};
