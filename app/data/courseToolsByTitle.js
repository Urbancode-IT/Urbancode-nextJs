const HOME = "/images/home/tools";
const COURSE = "/images/courses/tools";

/** @param {string} path */
export function icon(path) {
  return path;
}

/**
 * @param {{ name: string, icon: string }[]} entries
 * @returns {{ id: number, name: string, icon: string }[]}
 */
function tools(entries) {
  return entries.map((entry, index) => ({
    id: index + 1,
    name: entry.name,
    icon: entry.icon,
  }));
}

const T = {
  html5: `${HOME}/html5.svg`,
  css3: `${HOME}/css3.svg`,
  javascript: `${HOME}/javascript.svg`,
  bootstrap: `${HOME}/bootstrap.svg`,
  tailwind: `${HOME}/tailwind.svg`,
  react: `${HOME}/react.svg`,
  redux: `${HOME}/redux.svg`,
  nextjs: `${HOME}/nextjs.svg`,
  angular: `${HOME}/angular.svg`,
  nodejs: `${HOME}/nodejs.svg`,
  express: `${HOME}/express.svg`,
  mongodb: `${HOME}/mongodb.svg`,
  mysql: `${HOME}/mysql.svg`,
  postgresql: `${HOME}/postgresql.svg`,
  python: `${HOME}/python.svg`,
  pandas: `${HOME}/pandas.svg`,
  numpy: `${HOME}/numpy.svg`,
  jupyter: `${HOME}/jupyter.svg`,
  tensorflow: `${HOME}/tensorflow.svg`,
  pytorch: `${HOME}/pytorch.svg`,
  java: `${HOME}/java.svg`,
  spring: `${HOME}/spring.svg`,
  typescript: `${HOME}/typescript.svg`,
  django: `${HOME}/django.svg`,
  git: `${HOME}/git.svg`,
  github: `${HOME}/github.svg`,
  vscode: `${HOME}/vscode.svg`,
  postman: `${HOME}/postman.svg`,
  swagger: `${HOME}/swagger.svg`,
  aws: `${HOME}/aws.svg`,
  azure: `${HOME}/azure.svg`,
  googleCloud: `${HOME}/google-cloud.svg`,
  bigquery: `${HOME}/bigquery.svg`,
  docker: `${HOME}/docker.svg`,
  kubernetes: `${HOME}/kubernetes.svg`,
  jenkins: `${HOME}/jenkins.svg`,
  terraform: `${HOME}/terraform.svg`,
  ansible: `${HOME}/ansible.svg`,
  linux: `${HOME}/linux.svg`,
  bash: `${HOME}/bash.svg`,
  ubuntu: `${HOME}/ubuntu.svg`,
  gcc: `${HOME}/gcc.svg`,
  c: `${HOME}/c.svg`,
  cplusplus: `${HOME}/cplusplus.svg`,
  powerBi: `${HOME}/power-bi.svg`,
  tableau: `${HOME}/tableau.svg`,
  excel: `${HOME}/excel.svg`,
  spark: `${HOME}/spark.svg`,
  databricks: `${HOME}/databricks.svg`,
  selenium: `${HOME}/selenium.svg`,
  playwright: `${HOME}/playwright.svg`,
  figma: `${HOME}/figma.svg`,
  photoshop: `${HOME}/photoshop.svg`,
  illustrator: `${HOME}/illustrator.svg`,
  canva: `${HOME}/canva.svg`,
  indesign: `${HOME}/indesign.svg`,
  adobexd: `${HOME}/adobexd.svg`,
  sketch: `${HOME}/sketch.svg`,
  salesforce: `${HOME}/salesforce.svg`,
  androidstudio: `${HOME}/androidstudio.svg`,
  xcode: `${HOME}/xcode.svg`,
  wireshark: `${HOME}/wireshark.svg`,
  nmap: `${HOME}/nmap.png`,
  metasploit: `${HOME}/metasploit.svg`,
  portswigger: `${HOME}/portswigger.svg`,
  kalilinux: `${HOME}/kalilinux.svg`,
  owasp: `${HOME}/owasp.svg`,
  cisco: `${HOME}/cisco.svg`,
  packettracer: `${HOME}/packettracer.svg`,
  meta: `${HOME}/meta.svg`,
  facebook: `${HOME}/facebook.svg`,
  instagram: `${HOME}/instagram.svg`,
  linkedin: `${HOME}/linkedin.svg`,
  googleanalytics: `${HOME}/googleanalytics.svg`,
  semrush: `${HOME}/semrush.svg`,
  wordpress: `${HOME}/wordpress.svg`,
  mailchimp: `${HOME}/mailchimp.svg`,
  openai: `${HOME}/openai.svg`,
  claude: `${HOME}/claude.svg`,
  cursor: `${HOME}/cursor.svg`,
  githubCopilot: `${HOME}/github-copilot.svg`,
  vercel: `${HOME}/vercel.svg`,
  netlify: `${HOME}/netlify.svg`,
  rLang: `${HOME}/r.svg`,
  jwt: `${HOME}/jwt.svg`,
  json: `${HOME}/json.svg`,
  snowflake: `${COURSE}/snowflake.svg`,
  dbt: `${COURSE}/dbt.svg`,
  streamlit: `${COURSE}/streamlit.svg`,
  airflow: `${COURSE}/airflow.svg`,
  maven: `${COURSE}/maven.svg`,
  oracle: `${COURSE}/oracle.svg`,
  powerAutomate: `${HOME}/power-automate.svg`,
  sharepoint: `${HOME}/sharepoint.svg`,
  microsoft: `${HOME}/microsoft.svg`,
  msTeams: `${HOME}/ms-teams.svg`,
  outlook: `${HOME}/outlook.svg`,
  testng: `${HOME}/testng.svg`,
};

const MERN_STACK_TOOLS = tools([
  { name: "HTML", icon: T.html5 },
  { name: "CSS", icon: T.css3 },
  { name: "JavaScript", icon: T.javascript },
  { name: "Bootstrap", icon: T.bootstrap },
  { name: "React.js", icon: T.react },
  { name: "MongoDB", icon: T.mongodb },
  { name: "Node.js", icon: T.nodejs },
  { name: "GitHub", icon: T.github },
  { name: "Postman", icon: T.postman },
  { name: "Express.js", icon: T.express },
]);

const MEAN_STACK_TOOLS = tools([
  { name: "HTML", icon: T.html5 },
  { name: "CSS", icon: T.css3 },
  { name: "JavaScript", icon: T.javascript },
  { name: "Angular", icon: T.angular },
  { name: "TypeScript", icon: T.typescript },
  { name: "Node.js", icon: T.nodejs },
  { name: "Express.js", icon: T.express },
  { name: "MongoDB", icon: T.mongodb },
  { name: "GitHub", icon: T.github },
  { name: "Postman", icon: T.postman },
]);

const PYTHON_LANGUAGE_TOOLS = tools([
  { name: "Python", icon: T.python },
  { name: "VS Code", icon: T.vscode },
  { name: "Jupyter", icon: T.jupyter },
  { name: "Git", icon: T.git },
  { name: "GitHub", icon: T.github },
]);

const DSA_TOOLS = tools([
  { name: "C", icon: T.c },
  { name: "C++", icon: T.cplusplus },
  { name: "GCC", icon: T.gcc },
  { name: "VS Code", icon: T.vscode },
  { name: "Git", icon: T.git },
  { name: "GitHub", icon: T.github },
  { name: "Linux", icon: T.linux },
  { name: "Bash", icon: T.bash },
]);

const ML_DATA_SCIENCE_TOOLS = tools([
  { name: "Python", icon: T.python },
  { name: "Pandas", icon: T.pandas },
  { name: "NumPy", icon: T.numpy },
  { name: "Jupyter", icon: T.jupyter },
  { name: "TensorFlow", icon: T.tensorflow },
  { name: "PyTorch", icon: T.pytorch },
  { name: "Scikit-learn", icon: T.python },
  { name: "VS Code", icon: T.vscode },
  { name: "GitHub", icon: T.github },
  { name: "Docker", icon: T.docker },
]);

/**
 * @param {string} title
 * @returns {{ id: number, name: string, icon: string }[]}
 */
export function getToolsForCourse(title) {
  const t = (title || "").toLowerCase().trim();
  if (!t) return [];

  // —— Hide tools (empty) ——
  if (/\bsas\b/.test(t)) return [];
  if (/\bcanva\b/.test(t) && !t.includes("graphic")) return [];
  if (
    t.includes("medical") ||
    /\banatomy\b/.test(t) ||
    t.includes("icd-10") ||
    t.includes("hcpcs")
  ) {
    return [];
  }
  if (
    /\bielts\b/.test(t) ||
    /\bpte\b/.test(t) ||
    t.includes("spoken english") ||
    t.includes("basics of english") ||
    (t.includes("english") && !t.includes("tamil")) ||
    t.includes("communication") ||
    (/\blanguage\b/.test(t) && !t.includes("programming") && !t.includes("tamil"))
  ) {
    return [];
  }

  // —— Enterprise / integration ——
  if (t.includes("sap abap") || t === "sap" || t.includes("abap")) {
    return tools([
      { name: "SAP ERP", icon: `${COURSE}/sap.svg` },
      { name: "ABAP", icon: `${COURSE}/abap.svg` },
      { name: "SAP GUI", icon: `${COURSE}/sap-gui.svg` },
      { name: "SE80 Workbench", icon: `${COURSE}/se80-workbench.svg` },
      { name: "ABAP Dictionary", icon: `${COURSE}/abap-dictionary.svg` },
      { name: "Function Builder", icon: `${COURSE}/function-builder.svg` },
      { name: "Class Builder", icon: `${COURSE}/class-builder.svg` },
      { name: "Open SQL", icon: `${COURSE}/open-sql.svg` },
      { name: "ALV Reports", icon: `${COURSE}/alv.svg` },
      { name: "BAdI / BAPI", icon: `${COURSE}/badi-bapi.svg` },
      { name: "SAP Fiori", icon: `${COURSE}/sap-fiori.svg` },
      { name: "OData / UI5", icon: `${COURSE}/odata.svg` },
    ]);
  }

  if (t.includes("mulesoft") || t.includes("mule soft") || t.includes("anypoint")) {
    return tools([
      { name: "MuleSoft", icon: `${COURSE}/mulesoft.svg` },
      { name: "Java", icon: T.java },
      { name: "Maven", icon: `${COURSE}/maven.png` },
      { name: "Postman", icon: T.postman },
      { name: "JSON", icon: T.json },
      { name: "XML", icon: `${COURSE}/xml.svg` },
      { name: "MySQL", icon: T.mysql },
      { name: "Salesforce", icon: T.salesforce },
      { name: "Git", icon: T.git },
      { name: "GitHub", icon: T.github },
      { name: "VS Code", icon: T.vscode },
      { name: "REST / OpenAPI", icon: `${COURSE}/openapi.svg` },
    ]);
  }

  if (t.includes("webmethods") || t.includes("web methods") || t.includes("software ag")) {
    return tools([
      { name: "webMethods", icon: `${COURSE}/softwareag.svg` },
      { name: "Integration Server", icon: `${COURSE}/integration-server.svg` },
      { name: "Designer", icon: `${COURSE}/eclipse.svg` },
      { name: "Java", icon: T.java },
      { name: "XML", icon: `${COURSE}/xml.svg` },
      { name: "JSON", icon: T.json },
      { name: "SOAP / WSDL", icon: `${COURSE}/soap.svg` },
      { name: "REST / OpenAPI", icon: `${COURSE}/openapi.svg` },
      { name: "JDBC / SQL", icon: T.oracle },
      { name: "Postman", icon: T.postman },
      { name: "GitHub", icon: T.github },
    ]);
  }

  if (t.includes("power automate") || t.includes("automate flow")) {
    return tools([
      { name: "Power Automate", icon: T.powerAutomate },
      { name: "SharePoint", icon: T.sharepoint },
      { name: "Microsoft 365", icon: T.microsoft },
      { name: "MS Teams", icon: T.msTeams },
      { name: "Excel", icon: T.excel },
      { name: "Outlook", icon: T.outlook },
    ]);
  }

  if (t.includes("sharepoint")) {
    return tools([
      { name: "SharePoint", icon: T.sharepoint },
      { name: "Power Automate", icon: T.powerAutomate },
      { name: "React", icon: T.react },
      { name: "TypeScript", icon: T.typescript },
      { name: "Node.js", icon: T.nodejs },
      { name: "VS Code", icon: T.vscode },
      { name: "GitHub", icon: T.github },
    ]);
  }

  if (t.includes("salesforce")) {
    return tools([
      { name: "Salesforce", icon: T.salesforce },
      { name: "Apex", icon: T.salesforce },
      { name: "LWC", icon: T.salesforce },
      { name: "Flow Builder", icon: T.salesforce },
      { name: "Salesforce CLI", icon: T.salesforce },
      { name: "VS Code", icon: T.vscode },
      { name: "GitHub", icon: T.github },
    ]);
  }

  // —— Social / ads (before broad “marketing”) ——
  if (
    t.includes("meta campaign") ||
    t.includes("meta advertising") ||
    t.includes("meta campaigns") ||
    /^meta\b/.test(t)
  ) {
    return tools([
      { name: "Meta", icon: T.meta },
      { name: "Facebook", icon: T.facebook },
      { name: "Instagram", icon: T.instagram },
      { name: "Google Analytics", icon: T.googleanalytics },
      { name: "Canva", icon: T.canva },
    ]);
  }

  if (t.includes("linkedin marketing") || t.includes("linkedin")) {
    return tools([
      { name: "LinkedIn", icon: T.linkedin },
      { name: "Google Analytics", icon: T.googleanalytics },
      { name: "Canva", icon: T.canva },
      { name: "Meta", icon: T.meta },
    ]);
  }

  if (t.includes("social media")) {
    return tools([
      { name: "Meta", icon: T.meta },
      { name: "Facebook", icon: T.facebook },
      { name: "Instagram", icon: T.instagram },
      { name: "LinkedIn", icon: T.linkedin },
      { name: "Canva", icon: T.canva },
      { name: "Google Analytics", icon: T.googleanalytics },
    ]);
  }

  if (t.includes("marketing") || t.includes("seo") || t.includes("search engine")) {
    return tools([
      { name: "Google Analytics", icon: T.googleanalytics },
      { name: "SEMrush", icon: T.semrush },
      { name: "WordPress", icon: T.wordpress },
      { name: "Mailchimp", icon: T.mailchimp },
      { name: "Meta", icon: T.meta },
    ]);
  }

  // —— DSA before python / “structures” ——
  if (
    /\bdsa\b/.test(t) ||
    t.includes("data structures and algorithms") ||
    (t.includes("data structures") && t.includes("algorithms"))
  ) {
    return DSA_TOOLS;
  }

  // —— Databases (title-level) ——
  if (t.includes("mongodb")) {
    return tools([
      { name: "MongoDB", icon: T.mongodb },
      { name: "Compass", icon: T.mongodb },
      { name: "VS Code", icon: T.vscode },
      { name: "GitHub", icon: T.github },
    ]);
  }
  if (t.includes("mysql")) {
    return tools([
      { name: "MySQL", icon: T.mysql },
      { name: "SQL", icon: T.mysql },
      { name: "VS Code", icon: T.vscode },
      { name: "GitHub", icon: T.github },
    ]);
  }
  if (t.includes("postgresql") || t.includes("postgres")) {
    return tools([
      { name: "PostgreSQL", icon: T.postgresql },
      { name: "SQL", icon: T.postgresql },
      { name: "VS Code", icon: T.vscode },
      { name: "GitHub", icon: T.github },
    ]);
  }
  if (t.includes("mssql") || t.includes("sql server")) {
    return tools([
      { name: "Microsoft SQL Server", icon: T.microsoft },
      { name: "SQL", icon: T.mysql },
      { name: "SSMS", icon: T.azure },
      { name: "VS Code", icon: T.vscode },
      { name: "GitHub", icon: T.github },
    ]);
  }
  if (t.includes("oracle") && t.includes("database")) {
    return tools([
      { name: "Oracle Database", icon: T.oracle },
      { name: "SQL", icon: T.oracle },
      { name: "SQL Developer", icon: T.oracle },
      { name: "GitHub", icon: T.github },
    ]);
  }

  // —— Snowflake ——
  if (t.includes("snowflake") && !t.includes("schema")) {
    return tools([
      { name: "Snowflake", icon: T.snowflake },
      { name: "SQL", icon: T.mysql },
      { name: "AWS S3 and IAM", icon: T.aws },
      { name: "dbt", icon: T.dbt },
      { name: "Git and GitHub", icon: T.github },
      { name: "Power BI", icon: T.powerBi },
      { name: "Streamlit", icon: T.streamlit },
      { name: "Cortex AI", icon: T.snowflake },
      { name: "Apache Airflow (theory)", icon: T.airflow },
    ]);
  }

  // —— Azure data tracks ——
  if (t.includes("data engineering with microsoft azure")) {
    return tools([
      { name: "Azure", icon: T.azure },
      { name: "SQL", icon: T.mysql },
      { name: "Python", icon: T.python },
      { name: "Apache Spark", icon: T.spark },
      { name: "Databricks", icon: T.databricks },
      { name: "Azure Data Factory", icon: T.azure },
      { name: "Git & GitHub", icon: T.github },
    ]);
  }

  if (t.includes("data analyst") && t.includes("microsoft azure")) {
    return tools([
      { name: "Azure", icon: T.azure },
      { name: "SQL", icon: T.mysql },
      { name: "Python", icon: T.python },
      { name: "Pandas", icon: T.pandas },
      { name: "Power BI", icon: T.powerBi },
      { name: "Excel", icon: T.excel },
      { name: "GitHub", icon: T.github },
    ]);
  }

  if (t.includes("data engineering with gcp") || (t.includes("gcp") && t.includes("data engineering"))) {
    return tools([
      { name: "Google Cloud", icon: T.googleCloud },
      { name: "BigQuery", icon: T.bigquery },
      { name: "Python", icon: T.python },
      { name: "Apache Spark", icon: T.spark },
      { name: "GitHub", icon: T.github },
    ]);
  }

  if (t.includes("data engineering with python")) {
    return tools([
      { name: "Python", icon: T.python },
      { name: "MySQL", icon: T.mysql },
      { name: "Apache Spark", icon: T.spark },
      { name: "Git", icon: T.git },
      { name: "GitHub", icon: T.github },
      { name: "VS Code", icon: T.vscode },
    ]);
  }

  // —— BI ——
  if (t.includes("power bi")) {
    return tools([
      { name: "Power BI", icon: T.powerBi },
      { name: "Excel", icon: T.excel },
      { name: "SQL", icon: T.mysql },
      { name: "DAX", icon: T.powerBi },
      { name: "GitHub", icon: T.github },
    ]);
  }

  if (t.includes("tableau")) {
    return tools([
      { name: "Tableau", icon: T.tableau },
      { name: "Excel", icon: T.excel },
      { name: "SQL", icon: T.mysql },
      { name: "Google Analytics", icon: T.googleanalytics },
    ]);
  }

  if (t.includes("r programming") || t === "r" || /^r language/.test(t)) {
    return tools([
      { name: "R", icon: T.rLang },
      { name: "RStudio", icon: T.rLang },
      { name: "Jupyter", icon: T.jupyter },
      { name: "GitHub", icon: T.github },
    ]);
  }

  // —— Python learning paths ——
  if (t.includes("python for data analyst") || t.includes("python for data analytics")) {
    return tools([
      { name: "Python", icon: T.python },
      { name: "Pandas", icon: T.pandas },
      { name: "NumPy", icon: T.numpy },
      { name: "Jupyter", icon: T.jupyter },
      { name: "Excel", icon: T.excel },
      { name: "Power BI", icon: T.powerBi },
      { name: "GitHub", icon: T.github },
      { name: "VS Code", icon: T.vscode },
    ]);
  }

  if (
    t === "core python" ||
    t === "advanced python" ||
    t === "python core" ||
    t.includes("core python") ||
    (t.includes("advanced python") && !t.includes("data science"))
  ) {
    return PYTHON_LANGUAGE_TOOLS;
  }

  if (t.includes("gen ai") || t.includes("generative ai") || t.includes("agentic ai")) {
    return tools([
      { name: "Python", icon: T.python },
      { name: "LangChain", icon: `${COURSE}/langchain-dark.png` },
      { name: "Crew AI", icon: `${COURSE}/crewai.svg` },
      { name: "OpenAI", icon: T.openai },
      { name: "Jupyter", icon: T.jupyter },
      { name: "VS Code", icon: T.vscode },
      { name: "GitHub", icon: T.github },
      { name: "Docker", icon: T.docker },
    ]);
  }

  if (
    t.includes("ai and ml") ||
    t.includes("ai & ml") ||
    t.includes("machine learning") ||
    t.includes("data science") ||
    t.includes("python for data science")
  ) {
    return ML_DATA_SCIENCE_TOOLS;
  }

  if (t.includes("data analytics") || t === "data analytics") {
    return tools([
      { name: "Excel", icon: T.excel },
      { name: "SQL", icon: T.mysql },
      { name: "Python", icon: T.python },
      { name: "Power BI", icon: T.powerBi },
      { name: "Tableau", icon: T.tableau },
      { name: "Pandas", icon: T.pandas },
      { name: "Databricks", icon: T.databricks },
    ]);
  }

  // —— Full-stack & frameworks ——
  if (t.includes("ai software engineering")) {
    return tools([
      { name: "HTML5", icon: T.html5 },
      { name: "CSS3", icon: T.css3 },
      { name: "Bootstrap", icon: T.bootstrap },
      { name: "JavaScript", icon: T.javascript },
      { name: "React", icon: T.react },
      { name: "Node.js", icon: T.nodejs },
      { name: "Express.js", icon: T.express },
      { name: "MongoDB", icon: T.mongodb },
      { name: "JWT", icon: T.jwt },
      { name: "Postman", icon: T.postman },
      { name: "Swagger", icon: T.swagger },
      { name: "AWS", icon: T.aws },
      { name: "React Native", icon: T.react },
    ]);
  }

  if (t.includes("ai powered fullstack") || t.includes("ai-powered full stack")) {
    return tools([
      { name: "HTML5", icon: T.html5 },
      { name: "CSS3", icon: T.css3 },
      { name: "JavaScript", icon: T.javascript },
      { name: "React.js", icon: T.react },
      { name: "Node.js", icon: T.nodejs },
      { name: "Express.js", icon: T.express },
      { name: "MongoDB", icon: T.mongodb },
      { name: "GitHub", icon: T.github },
      { name: "Postman", icon: T.postman },
      { name: "ChatGPT", icon: T.openai },
      { name: "GitHub Copilot", icon: T.githubCopilot },
      { name: "Cursor", icon: T.cursor },
      { name: "Claude", icon: T.claude },
      { name: "Vercel", icon: T.vercel },
      { name: "Netlify", icon: T.netlify },
    ]);
  }

  if (t.includes("python full stack")) {
    return tools([
      { name: "HTML5", icon: T.html5 },
      { name: "CSS3", icon: T.css3 },
      { name: "JavaScript", icon: T.javascript },
      { name: "Bootstrap", icon: T.bootstrap },
      { name: "React.js", icon: T.react },
      { name: "Python", icon: T.python },
      { name: "Django", icon: T.django },
      { name: "MySQL", icon: T.mysql },
      { name: "Git", icon: T.git },
      { name: "GitHub", icon: T.github },
      { name: "Postman", icon: T.postman },
    ]);
  }

  if (t.includes("mern")) return MERN_STACK_TOOLS;
  if (t.includes("mean stack") || t.includes("mean-stack")) return MEAN_STACK_TOOLS;

  if (t.includes("next.js") || t.includes("nextjs")) {
    return tools([
      { name: "Next.js", icon: T.nextjs },
      { name: "React", icon: T.react },
      { name: "TypeScript", icon: T.typescript },
      { name: "JavaScript", icon: T.javascript },
      { name: "Node.js", icon: T.nodejs },
      { name: "MongoDB", icon: T.mongodb },
      { name: "Tailwind CSS", icon: T.tailwind },
      { name: "Vercel", icon: T.vercel },
      { name: "GitHub", icon: T.github },
      { name: "VS Code", icon: T.vscode },
    ]);
  }

  if (
    (t.includes("react.js") || t === "react" || (t.includes("react") && !t.includes("native"))) &&
    !t.includes("mern") &&
    !t.includes("mean") &&
    !t.includes("fullstack") &&
    !t.includes("full stack")
  ) {
    return tools([
      { name: "React", icon: T.react },
      { name: "Redux", icon: T.redux },
      { name: "JavaScript", icon: T.javascript },
      { name: "HTML5", icon: T.html5 },
      { name: "CSS3", icon: T.css3 },
      { name: "Vite", icon: T.javascript },
      { name: "VS Code", icon: T.vscode },
      { name: "GitHub", icon: T.github },
    ]);
  }

  if (t.includes("react native") || (t.includes("mobile app") && t.includes("react"))) {
    return tools([
      { name: "React Native", icon: T.react },
      { name: "Redux", icon: T.redux },
      { name: "Android Studio", icon: T.androidstudio },
      { name: "Xcode", icon: T.xcode },
      { name: "JavaScript", icon: T.javascript },
      { name: "Node.js", icon: T.nodejs },
      { name: "VS Code", icon: T.vscode },
      { name: "GitHub", icon: T.github },
    ]);
  }

  if (t.includes("java full stack")) {
    return tools([
      { name: "Java", icon: T.java },
      { name: "Spring", icon: T.spring },
      { name: "MySQL", icon: T.mysql },
      { name: "HTML5", icon: T.html5 },
      { name: "CSS3", icon: T.css3 },
      { name: "JavaScript", icon: T.javascript },
      { name: "Angular", icon: T.angular },
      { name: "Docker", icon: T.docker },
      { name: "PostgreSQL", icon: T.postgresql },
      { name: "GitHub", icon: T.github },
    ]);
  }

  if (t.includes(".net") && t.includes("angular")) {
    return tools([
      { name: "Angular", icon: T.angular },
      { name: "TypeScript", icon: T.typescript },
      { name: "C# / .NET", icon: T.microsoft },
      { name: "SQL Server", icon: T.microsoft },
      { name: "Azure", icon: T.azure },
      { name: "VS Code", icon: T.vscode },
      { name: "GitHub", icon: T.github },
    ]);
  }

  if (t.includes("angular")) {
    return tools([
      { name: "Angular", icon: T.angular },
      { name: "TypeScript", icon: T.typescript },
      { name: "HTML5", icon: T.html5 },
      { name: "CSS3", icon: T.css3 },
      { name: "JavaScript", icon: T.javascript },
      { name: "Bootstrap", icon: T.bootstrap },
      { name: "Node.js", icon: T.nodejs },
      { name: "GitHub", icon: T.github },
      { name: "VS Code", icon: T.vscode },
    ]);
  }

  if (t.includes("java") && !t.includes("javascript")) {
    return tools([
      { name: "Java", icon: T.java },
      { name: "Spring", icon: T.spring },
      { name: "Maven", icon: T.maven },
      { name: "MySQL", icon: T.mysql },
      { name: "VS Code", icon: T.vscode },
      { name: "Git", icon: T.git },
      { name: "GitHub", icon: T.github },
    ]);
  }

  // —— Cloud & DevOps (specific before broad) ——
  if (t.includes("terraform")) {
    return tools([
      { name: "Terraform", icon: T.terraform },
      { name: "AWS", icon: T.aws },
      { name: "Azure", icon: T.azure },
      { name: "Google Cloud", icon: T.googleCloud },
      { name: "GitHub", icon: T.github },
      { name: "Linux", icon: T.linux },
    ]);
  }

  if (t.includes("jenkins")) {
    return tools([
      { name: "Jenkins", icon: T.jenkins },
      { name: "Docker", icon: T.docker },
      { name: "Git", icon: T.git },
      { name: "GitHub", icon: T.github },
      { name: "Maven", icon: T.maven },
      { name: "Linux", icon: T.linux },
    ]);
  }

  if (t.includes("kubernetes") || /\bk8s\b/.test(t)) {
    return tools([
      { name: "Kubernetes", icon: T.kubernetes },
      { name: "Docker", icon: T.docker },
      { name: "Helm", icon: T.kubernetes },
      { name: "AWS", icon: T.aws },
      { name: "Linux", icon: T.linux },
      { name: "GitHub", icon: T.github },
    ]);
  }

  if (t.includes("google cloud") || /\bgcp\b/.test(t)) {
    return tools([
      { name: "Google Cloud", icon: T.googleCloud },
      { name: "BigQuery", icon: T.bigquery },
      { name: "Docker", icon: T.docker },
      { name: "Kubernetes", icon: T.kubernetes },
      { name: "Terraform", icon: T.terraform },
      { name: "GitHub", icon: T.github },
    ]);
  }

  if (t.includes("microsoft azure") || (t.includes("azure") && !t.includes("data engineering") && !t.includes("data analyst"))) {
    return tools([
      { name: "Microsoft Azure", icon: T.azure },
      { name: "Azure CLI", icon: T.azure },
      { name: "PowerShell", icon: T.microsoft },
      { name: "VS Code", icon: T.vscode },
      { name: "GitHub", icon: T.github },
      { name: "Docker", icon: T.docker },
    ]);
  }

  if (t === "aws" || (t.includes("aws") && !t.includes("azure"))) {
    return tools([
      { name: "AWS", icon: T.aws },
      { name: "EC2", icon: T.aws },
      { name: "S3", icon: T.aws },
      { name: "IAM", icon: T.aws },
      { name: "CloudWatch", icon: T.aws },
      { name: "AWS CLI", icon: T.aws },
      { name: "Docker", icon: T.docker },
      { name: "GitHub", icon: T.github },
    ]);
  }

  if (t.includes("devops")) {
    return tools([
      { name: "Docker", icon: T.docker },
      { name: "Kubernetes", icon: T.kubernetes },
      { name: "Jenkins", icon: T.jenkins },
      { name: "Terraform", icon: T.terraform },
      { name: "Ansible", icon: T.ansible },
      { name: "AWS", icon: T.aws },
      { name: "Linux", icon: T.linux },
      { name: "GitHub", icon: T.github },
    ]);
  }

  if (t.includes("docker") && !t.includes("kubernetes")) {
    return tools([
      { name: "Docker", icon: T.docker },
      { name: "Linux", icon: T.linux },
      { name: "GitHub", icon: T.github },
      { name: "AWS", icon: T.aws },
    ]);
  }

  // —— QA / testing ——
  if (t.includes("playwright")) {
    return tools([
      { name: "Playwright", icon: T.playwright },
      { name: "TypeScript", icon: T.typescript },
      { name: "JavaScript", icon: T.javascript },
      { name: "VS Code", icon: T.vscode },
      { name: "GitHub", icon: T.github },
      { name: "Jenkins", icon: T.jenkins },
    ]);
  }

  if (t === "typescript" || (t.includes("typescript") && t.includes("test"))) {
    return tools([
      { name: "TypeScript", icon: T.typescript },
      { name: "Jest", icon: T.javascript },
      { name: "Playwright", icon: T.playwright },
      { name: "VS Code", icon: T.vscode },
      { name: "GitHub", icon: T.github },
      { name: "Selenium", icon: T.selenium },
    ]);
  }

  if (t.includes("selenium") || t.includes("automation testing") || (t.includes("testing") && t.includes("qa"))) {
    return tools([
      { name: "Selenium", icon: T.selenium },
      { name: "Java", icon: T.java },
      { name: "TestNG", icon: T.testng },
      { name: "Postman", icon: T.postman },
      { name: "Jenkins", icon: T.jenkins },
      { name: "Maven", icon: T.maven },
      { name: "Git", icon: T.git },
      { name: "GitHub", icon: T.github },
    ]);
  }

  // —— Networking & security ——
  if (t.includes("ccna") || t.includes("cisco")) {
    return tools([
      { name: "Cisco", icon: T.cisco },
      { name: "Packet Tracer", icon: T.packettracer },
      { name: "Linux", icon: T.linux },
      { name: "Wireshark", icon: T.wireshark },
      { name: "GitHub", icon: T.github },
    ]);
  }

  if (
    t.includes("cyber") ||
    t.includes("ethical hacking") ||
    t.includes("penetration") ||
    (t.includes("security") && !t.includes("sharepoint"))
  ) {
    return tools([
      { name: "Wireshark", icon: T.wireshark },
      { name: "Nmap", icon: T.nmap },
      { name: "Metasploit", icon: T.metasploit },
      { name: "Burp Suite", icon: T.portswigger },
      { name: "Kali Linux", icon: T.kalilinux },
      { name: "Linux", icon: T.linux },
      { name: "OWASP ZAP", icon: T.owasp },
    ]);
  }

  // —— Design ——
  if (t === "figma" || (t.includes("figma") && !t.includes("graphic"))) {
    return tools([
      { name: "Figma", icon: T.figma },
      { name: "Photoshop", icon: T.photoshop },
      { name: "Illustrator", icon: T.illustrator },
    ]);
  }

  if (t.includes("photoshop")) {
    return tools([
      { name: "Photoshop", icon: T.photoshop },
      { name: "Lightroom", icon: `${HOME}/lightroom.svg` },
      { name: "Adobe Bridge", icon: T.photoshop },
    ]);
  }

  if (t.includes("graphic design") || (t.includes("graphic") && t.includes("design"))) {
    return tools([
      { name: "Photoshop", icon: T.photoshop },
      { name: "Illustrator", icon: T.illustrator },
      { name: "Figma", icon: T.figma },
      { name: "InDesign", icon: T.indesign },
    ]);
  }

  if (t.includes("ui/ux") || t.includes("ux design") || t.includes("ui ux")) {
    return tools([
      { name: "Figma", icon: T.figma },
      { name: "Adobe XD", icon: T.adobexd },
      { name: "Photoshop", icon: T.photoshop },
      { name: "Illustrator", icon: T.illustrator },
      { name: "Sketch", icon: T.sketch },
    ]);
  }

  // —— Systems languages ——
  if (t.includes("c and c++") || t.includes("c++") || (/\bc programming\b/.test(t) && !t.includes("java"))) {
    return tools([
      { name: "C", icon: T.c },
      { name: "C++", icon: T.cplusplus },
      { name: "GCC", icon: T.gcc },
      { name: "VS Code", icon: T.vscode },
      { name: "Linux", icon: T.linux },
      { name: "Bash", icon: T.bash },
      { name: "Ubuntu", icon: T.ubuntu },
      { name: "GitHub", icon: T.github },
    ]);
  }

  if (t.includes("html") || t.includes("css")) {
    return tools([
      { name: "HTML5", icon: T.html5 },
      { name: "CSS3", icon: T.css3 },
      { name: "JavaScript", icon: T.javascript },
      { name: "Bootstrap", icon: T.bootstrap },
      { name: "Tailwind CSS", icon: T.tailwind },
      { name: "Figma", icon: T.figma },
      { name: "VS Code", icon: T.vscode },
      { name: "GitHub", icon: T.github },
    ]);
  }

  // AI word boundary (never match substrings like "campaigns")
  if (/\bai\b/.test(t) && (t.includes("ml") || t.includes("machine") || t.includes("software"))) {
    return ML_DATA_SCIENCE_TOOLS;
  }

  return [];
}