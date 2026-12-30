export default {
  ta: {
    title: "சென்னையில் Azure Data Engineering பயிற்சி | Urbancode",
    description:
      "சென்னையில் Azure Data Engineering பயிற்சி: SQL, Python, Data Factory, Synapse, Spark, Databricks. தமிழில் விளக்கம், செய்முறை வகுப்புகள், வேலை தேட உதவி.",
    heroTitle: ["சென்னையில்", "Azure Data Engineering பயிற்சி"],
    subtitle:
      "SQL, Python, data modeling அடிப்படையில் தொடங்கி Azure Data Factory, Synapse, PySpark, Databricks வரை கற்கலாம். Developer, analyst-கள் data pipeline வேலைக்கு மாற ஏற்றது.",
    curriculum: [
      {
        title: "வாரம் 1: Data Engineering, SQL அடிப்படைகள்",
        items: [
          "Data Engineer என்ன செய்வார்",
          "ETL, ELT வேறுபாடு",
          "OLTP, OLAP, data warehouse, data lake",
          "Batch, real-time processing",
          "MySQL, SQL Server அறிமுகம்",
          "SELECT, WHERE, ORDER BY, DISTINCT, LIMIT",
        ],
      },
      {
        title: "வாரம் 2: SQL அடுத்த கட்டம்",
        items: [
          "COUNT, SUM, AVG, MIN, MAX",
          "GROUP BY, HAVING",
          "INNER, LEFT, RIGHT, FULL OUTER JOIN",
          "Subquery",
          "UNION, INTERSECT, EXCEPT",
        ],
      },
      {
        title: "வாரம் 3: மேம்பட்ட SQL",
        items: [
          "Window function: RANK, ROW_NUMBER, LEAD, LAG",
          "CTE, view",
          "Data சரிபார்க்கும் query",
          "Query மேம்படுத்துதல்",
          "செய்முறை: வணிக அறிக்கை query",
        ],
      },
      {
        title: "வாரம் 4: Data modeling, warehouse",
        items: [
          "Star schema, snowflake schema",
          "Slowly Changing Dimensions",
          "Fact, dimension table",
          "Data warehouse கருத்துகள்",
          "சிறு project: data warehouse schema",
          "SQL, data modeling தேர்வு",
        ],
      },
      {
        title: "வாரம் 5: Python",
        items: [
          "Data type, loop, function",
          "Pandas, NumPy",
          "CSV, JSON, Parquet கையாளுதல்",
          "API-யிலிருந்து data எடுத்தல்",
          "Error handling, logging",
          "சிறு project: Python ETL script",
        ],
      },
      {
        title: "வாரம் 6: Azure அடிப்படைகள்",
        items: [
          "IaaS, PaaS, SaaS",
          "Azure அறிமுகம்",
          "Blob Storage, Data Lake Storage Gen2",
          "Azure SQL Database",
          "Azure Portal, resource group, அனுமதிகள்",
        ],
      },
      {
        title: "வாரம் 7: Azure Synapse Analytics",
        items: [
          "Synapse அறிமுகம்",
          "Workspace, dedicated, serverless SQL pool",
          "Synapse pipeline",
          "Data Lake-ல் query இயக்குதல்",
          "Power BI, Spark pool இணைப்பு",
          "செய்முறை: Synapse-ல் data ஏற்றி query எழுதுதல்",
        ],
      },
      {
        title: "வாரம் 8: Azure Data Factory",
        items: [
          "ETL/ELT pipeline அறிமுகம்",
          "ADF architecture",
          "Linked service, dataset, pipeline",
          "Copy Data activity",
          "Schedule, trigger",
        ],
      },
      {
        title: "வாரம் 9: மேம்பட்ட Data Factory",
        items: [
          "Mapping data flow",
          "Integration runtime",
          "Pipeline கண்காணித்தல், பிழை திருத்துதல்",
          "Azure SQL, Synapse, Blob Storage இணைத்தல்",
          "செய்முறை: முழுமையான ADF pipeline",
        ],
      },
      {
        title: "வாரம் 10: Apache Spark, PySpark",
        items: [
          "RDD, DataFrame, Dataset",
          "PySpark மூலம் data மாற்றுதல்",
          "Spark SQL, மேம்படுத்துதல்",
          "Spark Streaming அறிமுகம்",
          "Project: PySpark கொண்டு big data",
        ],
      },
      {
        title: "வாரம் 11: Databricks",
        items: [
          "Databricks workspace, architecture",
          "Notebook, cluster, job, library",
          "Delta Lake: ACID, Time Travel, schema evolution",
          "Databricks-ல் data ஏற்றி மாற்றுதல்",
          "ADF, Synapse-உடன் இணைத்தல்",
          "செய்முறை: Databricks pipeline",
        ],
      },
      {
        title: "வாரம் 12: Capstone, நேர்காணல் தயாரிப்பு",
        items: [
          "SQL, Python, ADF, Synapse, Spark, Databricks அனைத்தும் இணைந்த project",
          "Cloud செலவைக் குறைத்தல், pipeline கண்காணித்தல்",
          "Resume, GitHub portfolio",
          "மாதிரி நேர்காணல்",
          "சந்தேகம் தீர்க்கும் வகுப்பு, இறுதித் தேர்வு",
        ],
      },
    ],
    faqs: [
      {
        q: "Data Analytics, Data Engineering: எதைத் தேர்ந்தெடுப்பது?",
        a: "Dashboard, அறிக்கை வேலை பிடித்தால் [Data Analytics](/data-analytics-training-in-chennai). Data-வைச் சேகரித்து, மாற்றி, warehouse-க்குக் கொண்டுசெல்லும் pipeline உருவாக்க விரும்பினால் Data Engineering.",
      },
      {
        q: "SQL, Python தெரியாமல் சேரலாமா?",
        a: "சேரலாம். முதல் மாதம் முழுவதும் SQL, ஐந்தாம் வாரம் Python கற்றுத்தருகிறோம். அதன் பிறகே Azure பாடங்கள்.",
      },
      {
        q: "பயிற்சி எவ்வளவு காலம்?",
        a: "3 மாதங்கள், அதாவது 12 வாரங்கள். கடைசி வாரத்தில் capstone project-உம் நேர்காணல் தயாரிப்பும் உண்டு.",
      },
    ],
  },
  hi: {
    title: "चेन्नई में Azure Data Engineering कोर्स | Urbancode",
    description:
      "चेन्नई में Azure Data Engineering कोर्स: SQL, Python, Data Factory, Synapse, Spark, Databricks। प्रैक्टिकल क्लास, मॉक इंटरव्यू और नौकरी खोजने में मदद।",
    heroTitle: ["चेन्नई में", "Azure Data Engineering कोर्स"],
    subtitle:
      "SQL, Python और data modeling की बुनियाद से शुरू करके Azure Data Factory, Synapse, PySpark और Databricks तक सीखें। Data pipeline के काम में जाने वाले developer और analyst के लिए सही।",
    curriculum: [
      {
        title: "हफ़्ता 1: Data Engineering और SQL की बुनियाद",
        items: [
          "Data Engineer क्या करता है",
          "ETL और ELT में फ़र्क",
          "OLTP, OLAP, data warehouse, data lake",
          "Batch, real-time processing",
          "MySQL, SQL Server का परिचय",
          "SELECT, WHERE, ORDER BY, DISTINCT, LIMIT",
        ],
      },
      {
        title: "हफ़्ता 2: SQL का अगला स्तर",
        items: [
          "COUNT, SUM, AVG, MIN, MAX",
          "GROUP BY, HAVING",
          "INNER, LEFT, RIGHT, FULL OUTER JOIN",
          "Subquery",
          "UNION, INTERSECT, EXCEPT",
        ],
      },
      {
        title: "हफ़्ता 3: एडवांस SQL",
        items: [
          "Window function: RANK, ROW_NUMBER, LEAD, LAG",
          "CTE, view",
          "Data जाँचने की query",
          "Query को बेहतर करना",
          "अभ्यास: बिज़नेस रिपोर्ट की query",
        ],
      },
      {
        title: "हफ़्ता 4: Data modeling और warehouse",
        items: [
          "Star schema, snowflake schema",
          "Slowly Changing Dimensions",
          "Fact, dimension table",
          "Data warehouse के कॉन्सेप्ट",
          "मिनी प्रोजेक्ट: data warehouse schema",
          "SQL, data modeling का टेस्ट",
        ],
      },
      {
        title: "हफ़्ता 5: Python",
        items: [
          "Data type, loop, function",
          "Pandas, NumPy",
          "CSV, JSON, Parquet संभालना",
          "API से data निकालना",
          "Error handling, logging",
          "मिनी प्रोजेक्ट: Python ETL script",
        ],
      },
      {
        title: "हफ़्ता 6: Azure की बुनियाद",
        items: [
          "IaaS, PaaS, SaaS",
          "Azure का परिचय",
          "Blob Storage, Data Lake Storage Gen2",
          "Azure SQL Database",
          "Azure Portal, resource group, अनुमतियाँ",
        ],
      },
      {
        title: "हफ़्ता 7: Azure Synapse Analytics",
        items: [
          "Synapse का परिचय",
          "Workspace, dedicated, serverless SQL pool",
          "Synapse pipeline",
          "Data Lake पर query चलाना",
          "Power BI, Spark pool से जोड़ना",
          "अभ्यास: Synapse में data लोड करके query लिखना",
        ],
      },
      {
        title: "हफ़्ता 8: Azure Data Factory",
        items: [
          "ETL/ELT pipeline का परिचय",
          "ADF architecture",
          "Linked service, dataset, pipeline",
          "Copy Data activity",
          "Schedule, trigger",
        ],
      },
      {
        title: "हफ़्ता 9: एडवांस Data Factory",
        items: [
          "Mapping data flow",
          "Integration runtime",
          "Pipeline की निगरानी, की गलतियाँ सुधारना",
          "Azure SQL, Synapse, Blob Storage जोड़ना",
          "अभ्यास: पूरी ADF pipeline",
        ],
      },
      {
        title: "हफ़्ता 10: Apache Spark और PySpark",
        items: [
          "RDD, DataFrame, Dataset",
          "PySpark से data बदलना",
          "Spark SQL, को बेहतर करना",
          "Spark Streaming का परिचय",
          "Project: PySpark से big data",
        ],
      },
      {
        title: "हफ़्ता 11: Databricks",
        items: [
          "Databricks workspace, architecture",
          "Notebook, cluster, job, library",
          "Delta Lake: ACID, Time Travel, schema evolution",
          "Databricks में data लोड करना और बदलना",
          "ADF, Synapse से जोड़ना",
          "अभ्यास: Databricks pipeline",
        ],
      },
      {
        title: "हफ़्ता 12: Capstone और इंटरव्यू की तैयारी",
        items: [
          "SQL, Python, ADF, Synapse, Spark, Databricks सबको जोड़ने वाला प्रोजेक्ट",
          "Cloud का खर्च घटाना, pipeline की निगरानी",
          "Resume, GitHub portfolio",
          "मॉक इंटरव्यू",
          "Doubt क्लास, आखिरी टेस्ट",
        ],
      },
    ],
    faqs: [
      {
        q: "Data Analytics या Data Engineering, कौन सा चुनें?",
        a: "Dashboard और रिपोर्ट का काम पसंद हो तो [Data Analytics](/data-analytics-training-in-chennai)। Data इकट्ठा करके, बदलकर warehouse तक पहुँचाने वाली pipeline बनानी हो तो Data Engineering।",
      },
      {
        q: "क्या SQL और Python जाने बिना सीख सकते हैं?",
        a: "हाँ। पहला पूरा महीना SQL और पाँचवें हफ़्ते में Python सिखाते हैं। Azure के विषय उसके बाद आते हैं।",
      },
      {
        q: "कोर्स कितने समय का है?",
        a: "3 महीने, यानी 12 हफ़्ते। आखिरी हफ़्ते में capstone प्रोजेक्ट और इंटरव्यू की तैयारी होती है।",
      },
    ],
  },
};
