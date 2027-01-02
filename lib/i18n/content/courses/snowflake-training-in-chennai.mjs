export default {
  ta: {
    title: "சென்னையில் Snowflake பயிற்சி | Urbancode",
    description:
      "சென்னையில் Snowflake பயிற்சி: SQL, AWS S3, dbt, Power BI, Streamlit, Cortex AI. 10 module, 9 செய்முறை lab, ஒரு முழு project. தமிழில் விளக்கம்.",
    heroTitle: ["சென்னையில்", "Snowflake பயிற்சி"],
    subtitle:
      "Snowflake data engineering-ஐ அடிப்படையிலிருந்து கற்றுக்கொள்ளுங்கள். SQL, AWS S3, Snowpipe, dbt, Power BI, Streamlit, Cortex AI ஆகியவற்றைப் பழகி, ஒரு முழுமையான data pipeline உருவாக்கலாம்.",
    curriculum: [
      {
        title: "Snowflake அடிப்படைகள், architecture",
        items: [
          "OLTP, OLAP, ETL, ELT வேறுபாடுகள்",
          "Architecture: storage, compute, cloud services",
          "Virtual warehouse: அளவு, credit, scale up, scale out",
          "Database, schema, table, view, micro-partition",
          "Time Travel, Fail-safe, zero-copy cloning",
          "Role, அனுமதிகள், செலவைக் கட்டுப்படுத்தும் resource monitor",
          "Lab: RetailMart warehouse, database, role அமைத்தல்",
        ],
      },
      {
        title: "Snowflake SQL: அடிப்படை முதல் மேம்பட்ட நிலை வரை",
        items: [
          "Filter, group, join, subquery",
          "CTE, date function, string function",
          "Window function, QUALIFY",
          "JSON, VARIANT, LATERAL FLATTEN",
          "Stored procedure, UDF",
          "Query வேகத்தை மேம்படுத்துதல், interview கேள்விகள்",
          "Lab: RetailMart data-வில் 25 query",
        ],
      },
      {
        title: "Snowflake data engineering",
        items: [
          "Stage, file format, COPY INTO",
          "Stream, task, CDC",
          "Incremental loading, MERGE, deduplication",
          "SCD Type 1, Type 2, fact, dimension",
          "Data தரச் சோதனை, reconciliation",
          "Dynamic table, materialized view, வேகத்தை மேம்படுத்துதல்",
          "Lab: incremental pipeline உருவாக்குதல்",
        ],
      },
      {
        title: "AWS S3, IAM இணைப்பு",
        items: [
          "S3 bucket, object, folder அமைப்பு",
          "IAM user, role, policy",
          "Access key பகிராமல் storage integration, external stage",
          "S3-இலிருந்து COPY INTO மூலம் ஏற்றுதல்",
          "Snowpipe மூலம் தானாக ஏற்றுதல்",
          "Lab: private bucket-ஐ Snowflake-உடன் இணைத்தல்",
        ],
      },
      {
        title: "dbt",
        items: [
          "dbt architecture, project அமைத்தல், Snowflake இணைப்பு",
          "Source, staging, intermediate, mart model",
          "Materialization, incremental முறைகள்",
          "Jinja, macro, seed, snapshot",
          "Test, documentation, lineage",
          "Snowflake, dbt, GitHub இணைப்பு, deployment",
          "Lab: dbt project உருவாக்கி GitHub-இல் சேர்த்தல்",
        ],
      },
      {
        title: "Airflow அறிமுகம்",
        items: [
          "Orchestration ஏன் தேவை",
          "DAG, task, schedule, operator",
          "Airflow-ன் முக்கியப் பகுதிகள்",
          "Airflow, Snowflake task வேறுபாடு",
          "கோட்பாடு மட்டும்; installation, coding இல்லை",
        ],
      },
      {
        title: "Power BI இணைப்பு",
        items: [
          "Read-only role மூலம் Snowflake-உடன் இணைத்தல்",
          "Import, DirectQuery வேறுபாடு",
          "Star schema, எளிய DAX measure",
          "Visual, slicer, scheduled refresh",
          "Lab: ஒரு பக்க விற்பனை அறிக்கை",
        ],
      },
      {
        title: "Streamlit dashboard",
        items: [
          "Snowflake-க்குள் Streamlit app உருவாக்குதல்",
          "SQL, dataframe, caching",
          "Metric, chart, select box, filter",
          "Role மூலம் app பகிர்தல்",
          "Lab: RetailMart விற்பனை app",
        ],
      },
      {
        title: "Snowflake Cortex AI",
        items: [
          "Cortex AI வசதிகள், அனுமதிகள், model",
          "AI_COMPLETE: SQL-இல் prompt எழுதுதல்",
          "AI_SENTIMENT, AI_CLASSIFY, AI_SUMMARIZE_AGG",
          "Cortex Search, Cortex Analyst அறிமுகம்",
          "AI முடிவுகளின் தரம், token செலவு",
          "Lab: வாடிக்கையாளர் review-களை ஆராய்தல்",
        ],
      },
      {
        title: "முழு project, இறுதித் தேர்வு",
        items: [
          "Architecture, data model, GitHub அமைத்தல்",
          "S3, Snowpipe, stream, task மூலம் data ஏற்றுதல்",
          "dbt மாற்றங்கள், test, reconciliation",
          "Power BI அறிக்கை, Streamlit app",
          "இறுதித் தேர்வு, project demo, mock interview",
        ],
      },
    ],
    faqs: [
      {
        q: "பயிற்சி எவ்வளவு காலம்? செய்முறை உண்டா?",
        a: "3 முதல் 4 வாரங்கள். 10 module, 9 செய்முறை lab உண்டு. ஒவ்வொரு lab-உம் ஒரே retail project-ன் ஒரு பகுதியை உருவாக்கும். Mentor-ன் தனிப்பட்ட உதவியும் உண்டு.",
      },
      {
        q: "யார் சேரலாம்?",
        a: "Data Engineer ஆக விரும்புபவர்கள், SQL developer, Snowflake developer, data துறைக்கு மாற விரும்பும் IT ஊழியர்கள். அடிப்படை SQL தெரிந்தால் உதவியாக இருக்கும்.",
      },
      {
        q: "என்ன project உருவாக்குவோம்?",
        a: "RetailMart data platform. AWS S3-இல் உள்ள file-களை Snowpipe மூலம் Snowflake-க்குள் ஏற்றி, dbt மூலம் சரிசெய்து, Power BI, Streamlit-இல் காட்டுவீர்கள். Code GitHub-இல் இருக்கும்.",
      },
    ],
  },
  hi: {
    title: "चेन्नई में Snowflake कोर्स | Urbancode",
    description:
      "चेन्नई में Snowflake कोर्स: SQL, AWS S3, dbt, Power BI, Streamlit, Cortex AI। 10 मॉड्यूल, 9 प्रैक्टिकल लैब और एक पूरा प्रोजेक्ट। क्लासरूम या ऑनलाइन।",
    heroTitle: ["चेन्नई में", "Snowflake कोर्स"],
    subtitle:
      "Snowflake data engineering बुनियाद से सीखें। SQL, AWS S3, Snowpipe, dbt, Power BI, Streamlit और Cortex AI का अभ्यास करते हुए एक पूरी data pipeline बनाएँ।",
    curriculum: [
      {
        title: "Snowflake की बुनियाद और architecture",
        items: [
          "OLTP, OLAP, ETL और ELT का फ़र्क",
          "Architecture: storage, compute, cloud services",
          "Virtual warehouse: साइज़, credit, scale up, scale out",
          "Database, schema, table, view, micro-partition",
          "Time Travel, Fail-safe, zero-copy cloning",
          "Role, अनुमतियाँ और खर्च के लिए resource monitor",
          "लैब: RetailMart warehouse, database और role बनाना",
        ],
      },
      {
        title: "Snowflake SQL: शुरुआत से एडवांस तक",
        items: [
          "Filter, group, join, subquery",
          "CTE, date function, string function",
          "Window function, QUALIFY",
          "JSON, VARIANT, LATERAL FLATTEN",
          "Stored procedure, UDF",
          "Query की स्पीड बढ़ाना और इंटरव्यू के सवाल",
          "लैब: RetailMart data पर 25 query",
        ],
      },
      {
        title: "Snowflake data engineering",
        items: [
          "Stage, file format, COPY INTO",
          "Stream, task, CDC",
          "Incremental loading, MERGE, deduplication",
          "SCD Type 1 और Type 2, fact, dimension",
          "Data की गुणवत्ता जाँच और reconciliation",
          "Dynamic table, materialized view, स्पीड बढ़ाना",
          "लैब: incremental pipeline बनाना",
        ],
      },
      {
        title: "AWS S3 और IAM से जोड़ना",
        items: [
          "S3 bucket, object, folder की बनावट",
          "IAM user, role, policy",
          "Access key साझा किए बिना storage integration, external stage",
          "S3 से COPY INTO द्वारा लोड करना",
          "Snowpipe से अपने आप लोड करना",
          "लैब: private bucket को Snowflake से जोड़ना",
        ],
      },
      {
        title: "dbt",
        items: [
          "dbt architecture, प्रोजेक्ट सेटअप, Snowflake से जोड़ना",
          "Source, staging, intermediate, mart model",
          "Materialization और incremental तरीके",
          "Jinja, macro, seed, snapshot",
          "Test, documentation, lineage",
          "Snowflake, dbt और GitHub को जोड़ना, deployment",
          "लैब: dbt प्रोजेक्ट बनाकर GitHub पर डालना",
        ],
      },
      {
        title: "Airflow का परिचय",
        items: [
          "Orchestration क्यों ज़रूरी है",
          "DAG, task, schedule, operator",
          "Airflow के मुख्य हिस्से",
          "Airflow और Snowflake task का फ़र्क",
          "सिर्फ़ थ्योरी; installation या coding नहीं",
        ],
      },
      {
        title: "Power BI से जोड़ना",
        items: [
          "Read-only role से Snowflake जोड़ना",
          "Import और DirectQuery का फ़र्क",
          "Star schema और आसान DAX measure",
          "Visual, slicer, scheduled refresh",
          "लैब: एक पेज की सेल्स रिपोर्ट",
        ],
      },
      {
        title: "Streamlit dashboard",
        items: [
          "Snowflake के अंदर Streamlit app बनाना",
          "SQL, dataframe, caching",
          "Metric, chart, select box, filter",
          "Role से app साझा करना",
          "लैब: RetailMart सेल्स app",
        ],
      },
      {
        title: "Snowflake Cortex AI",
        items: [
          "Cortex AI की सुविधाएँ, अनुमतियाँ, model",
          "AI_COMPLETE: SQL में prompt लिखना",
          "AI_SENTIMENT, AI_CLASSIFY, AI_SUMMARIZE_AGG",
          "Cortex Search और Cortex Analyst का परिचय",
          "AI के नतीजों की गुणवत्ता और token का खर्च",
          "लैब: ग्राहकों के review का विश्लेषण",
        ],
      },
      {
        title: "पूरा प्रोजेक्ट और फ़ाइनल टेस्ट",
        items: [
          "Architecture, data model, GitHub सेटअप",
          "S3, Snowpipe, stream और task से data लोड करना",
          "dbt से बदलाव, test, reconciliation",
          "Power BI रिपोर्ट और Streamlit app",
          "फ़ाइनल टेस्ट, प्रोजेक्ट डेमो, मॉक इंटरव्यू",
        ],
      },
    ],
    faqs: [
      {
        q: "कोर्स कितने समय का है? क्या प्रैक्टिकल है?",
        a: "3 से 4 हफ़्ते। 10 मॉड्यूल और 9 प्रैक्टिकल लैब हैं। हर लैब एक ही retail प्रोजेक्ट का एक हिस्सा बनाती है। Mentor की व्यक्तिगत मदद भी मिलती है।",
      },
      {
        q: "यह कोर्स किसके लिए है?",
        a: "Data Engineer बनने वाले, SQL developer, Snowflake developer और data के काम में आने वाले IT कर्मचारी। बुनियादी SQL आती हो तो मदद मिलेगी।",
      },
      {
        q: "कौन सा प्रोजेक्ट बनाएँगे?",
        a: "RetailMart data platform। AWS S3 की फ़ाइलें Snowpipe से Snowflake में लोड करेंगे, dbt से साफ़ करेंगे और Power BI व Streamlit में दिखाएँगे। Code GitHub पर रहेगा।",
      },
    ],
  },
};
