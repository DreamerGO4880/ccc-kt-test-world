var APP_DATA = {
  "scenes": [
    {
      "id": "0-office---passage",
      "name": "office - passage",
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
        }
      ],
      "faceSize": 960,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": -0.0721402891147136,
          "pitch": 0.2161927744614882,
          "rotation": 0,
          "target": "1-1702-main"
        },
        {
          "yaw": 0.19029753060108057,
          "pitch": 0.30962298656149123,
          "rotation": 0,
          "target": "2-1702-shelf"
        }
      ],
      "infoHotspots": [
        {
          "yaw": 0.20665031739078188,
          "pitch": 0.15996142032738092,
          "title": "Bookshelf",
          "text": "Text"
        },
        {
          "yaw": -0.3867227146959653,
          "pitch": -0.00709064630357048,
          "title": "1702 Room",
          "text": "Text"
        }
      ]
    },
    {
      "id": "1-1702-main",
      "name": "1702 main",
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
        }
      ],
      "faceSize": 960,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": 0.126138829713474,
          "pitch": 0.37274019790785395,
          "rotation": 0,
          "target": "2-1702-shelf"
        },
        {
          "yaw": 0.5848050178653583,
          "pitch": 0.2183120828608871,
          "rotation": 0,
          "target": "0-office---passage"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "2-1702-shelf",
      "name": "1702 shelf",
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
        }
      ],
      "faceSize": 960,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": 0.9358996452778747,
          "pitch": 0.2841209435080021,
          "rotation": 0,
          "target": "0-office---passage"
        },
        {
          "yaw": -2.9497288895746294,
          "pitch": 0.5277446624257731,
          "rotation": 0,
          "target": "1-1702-main"
        }
      ],
      "infoHotspots": []
    }
  ],
  "name": "Project Title",
  "settings": {
    "mouseViewMode": "drag",
    "autorotateEnabled": true,
    "fullscreenButton": false,
    "viewControlButtons": false
  }
};
