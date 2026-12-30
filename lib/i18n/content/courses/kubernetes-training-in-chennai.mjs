export default {
  ta: {
    title: "சென்னையில் Kubernetes பயிற்சி | Urbancode",
    description:
      "சென்னையில் Kubernetes பயிற்சி: Pod, Deployment, Service, scaling, Helm, monitoring. தமிழில் விளக்கம், செய்முறை வகுப்புகள், வேலை தேட உதவி.",
    heroTitle: ["சென்னையில்", "Kubernetes பயிற்சி"],
    subtitle:
      "Container-களில் இயங்கும் செயலிகளை வெளியிட, நிர்வகிக்க, தேவைக்கேற்ப விரிவாக்க Kubernetes கற்றுக்கொள்ளுங்கள்.",
    curriculum: [
      {
        title: "Kubernetes அடிப்படைகள்",
        items: [
          "Container, Docker அறிமுகம்",
          "Kubernetes என்றால் என்ன, ஏன் தேவை",
          "Architecture: master, worker node",
          "கணினியிலும் cloud-லும் cluster அமைத்தல்",
        ],
      },
      {
        title: "முக்கியப் பகுதிகள்",
        items: [
          "Pod, ReplicaSet, Deployment",
          "Service, networking",
          "ConfigMap, Secret",
          "Namespace",
        ],
      },
      {
        title: "Scaling, monitoring",
        items: [
          "Horizontal, vertical scaling",
          "Rolling update, rollback",
          "Prometheus, Grafana மூலம் கண்காணிப்பு",
          "Log சிறந்த நடைமுறைகள்",
        ],
      },
      {
        title: "நிஜ project-கள்",
        items: [
          "Microservices செயலியை Kubernetes-ல் வெளியிடுதல்",
          "Jenkins CI/CD-உடன் இணைத்தல்",
          "Helm chart",
          "RBAC, பாதுகாப்பு",
        ],
      },
    ],
    faqs: [
      {
        q: "Docker முதலில் தெரிந்திருக்க வேண்டுமா?",
        a: "தெரிந்தால் உதவியாக இருக்கும். முதல் பாடத்தில் container, image ஆகியவற்றை நினைவூட்டுகிறோம்.",
      },
      {
        q: "Helm chart, rolling update கற்றுத்தருகிறீர்களா?",
        a: "ஆம். செயலி நிற்காமல் புதிய version வெளியிடுவது, health probe, RBAC, monitoring ஆகியவற்றையும் பழகலாம்.",
      },
      {
        q: "பயிற்சி எவ்வளவு காலம்? என்னென்ன பாடங்கள்?",
        a: "2 மாதங்கள். பாடங்கள்: Kubernetes அடிப்படைகள், முக்கியப் பகுதிகள், Scaling, monitoring, நிஜ project-கள்.",
      },
    ],
  },
  hi: {
    title: "चेन्नई में Kubernetes कोर्स | Urbancode",
    description:
      "चेन्नई में Kubernetes कोर्स: Pod, Deployment, Service, scaling, Helm, monitoring। प्रैक्टिकल क्लास, मॉक इंटरव्यू और नौकरी खोजने में मदद।",
    heroTitle: ["चेन्नई में", "Kubernetes कोर्स"],
    subtitle:
      "Container में चलने वाले ऐप को लाइव करने, संभालने और ज़रूरत के हिसाब से बढ़ाने के लिए Kubernetes सीखें।",
    curriculum: [
      {
        title: "Kubernetes की बुनियाद",
        items: [
          "Container, Docker का परिचय",
          "Kubernetes क्या है और क्यों ज़रूरी है",
          "Architecture: master, worker node",
          "कंप्यूटर और cloud पर cluster सेट करना",
        ],
      },
      {
        title: "मुख्य हिस्से",
        items: [
          "Pod, ReplicaSet, Deployment",
          "Service, networking",
          "ConfigMap, Secret",
          "Namespace",
        ],
      },
      {
        title: "Scaling, monitoring",
        items: [
          "Horizontal, vertical scaling",
          "Rolling update, rollback",
          "Prometheus, Grafana से निगरानी",
          "Log के सही तरीके",
        ],
      },
      {
        title: "असली प्रोजेक्ट",
        items: [
          "Microservices ऐप को Kubernetes पर लाइव करना",
          "Jenkins CI/CD से जोड़ना",
          "Helm chart",
          "RBAC, सुरक्षा",
        ],
      },
    ],
    faqs: [
      {
        q: "क्या पहले Docker आना चाहिए?",
        a: "आता हो तो मदद मिलती है। पहले पाठ में हम container और image दोहराते हैं।",
      },
      {
        q: "क्या Helm chart और rolling update सिखाते हैं?",
        a: "हाँ। ऐप बंद किए बिना नया version लाइव करना, health probe, RBAC और monitoring का भी अभ्यास होता है।",
      },
      {
        q: "कोर्स कितने समय का है और इसमें क्या है?",
        a: "2 महीने। इसमें शामिल हैं: Kubernetes की बुनियाद, मुख्य हिस्से, Scaling, monitoring, असली प्रोजेक्ट।",
      },
    ],
  },
};
