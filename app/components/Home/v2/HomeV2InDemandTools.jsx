"use client";

import Link from "next/link";
import { getBranchAwarePath } from "@/lib/branchSeo.mjs";
import { useTranslation } from "@/app/components/common/Translation";
import "./HomeV2InDemandTools.css";

const T = "/images/home/tools";

/** Unique tools from legacy InDemandTools (row1 + row2 + row3). */
const TOOLS = [
  { name: "Angular", icon: `${T}/angular.svg`, link: "/angular-training-in-chennai" },
  { name: "GitHub", icon: `${T}/github.svg`, link: "/full-stack-development-course-in-chennai" },
  { name: "React", icon: `${T}/react.svg`, link: "/reactjs-training-in-chennai" },
  { name: "Python", icon: `${T}/python.svg`, link: "/core-python-training-in-chennai" },
  { name: "Vue.js", icon: `${T}/vue.svg`, link: "/full-stack-development-course-in-chennai" },
  { name: "Figma", icon: `${T}/figma.svg`, link: "/figma-training-in-chennai" },
  { name: "MongoDB", icon: `${T}/mongodb.svg`, link: "/mongodb-database-training-in-chennai" },
  { name: "Terraform", icon: `${T}/terraform.svg`, link: "/terraform-training-in-chennai" },
  { name: "Power Automate", icon: `${T}/power-automate.svg`, link: "/microsoft-power-automate-training-in-chennai" },
  { name: "Power BI", icon: `${T}/power-bi.svg`, link: "/power-bi-training-in-chennai" },
  { name: "GraphQL", icon: `${T}/graphql.svg`, link: "/full-stack-development-course-in-chennai" },
  { name: "JSON", icon: `${T}/json.svg`, link: "/full-stack-development-course-in-chennai" },
  { name: "Kubernetes", icon: `${T}/kubernetes.svg`, link: "/kubernetes-training-in-chennai" },
  { name: "AWS", icon: `${T}/aws.svg`, link: "/aws-training-in-chennai" },
  { name: "Azure", icon: `${T}/azure.svg`, link: "/microsoft-azure-training-in-chennai" },
  { name: "Jenkins", icon: `${T}/jenkins.svg`, link: "/jenkins-training-in-chennai" },
  { name: "Docker", icon: `${T}/docker.svg`, link: "/devops-training-in-chennai" },
  { name: "Postman", icon: `${T}/postman.svg`, link: "/full-stack-development-course-in-chennai" },
  { name: "Tableau", icon: "/images/home/tableau_logo.svg", link: "/tableau-training-in-chennai" },
  { name: "SharePoint", icon: "/images/home/sharepoint_logo1.png", link: "/microsoft-sharepoint-training-in-chennai" },
  { name: "Node.js", icon: `${T}/nodejs.svg`, link: "/mern-stack-training-in-chennai" },
  { name: "Redis", icon: `${T}/redis.svg`, link: "/full-stack-development-course-in-chennai" },
  { name: "Data Engineering", icon: `${T}/spark.svg`, link: "/data-engineering-course-in-chennai" },
  { name: "Express", icon: `${T}/express.svg`, link: "/mern-stack-training-in-chennai" },
  { name: "Tailwind", icon: `${T}/tailwind.svg`, link: "/full-stack-development-course-in-chennai" },
  { name: "TensorFlow", icon: `${T}/tensorflow.svg`, link: "/ai-and-machine-learning-training-in-chennai" },
  { name: "PyTorch", icon: `${T}/pytorch.svg`, link: "/ai-and-machine-learning-training-in-chennai" },
  { name: "Flutter", icon: `${T}/flutter.svg`, link: "/mobile-app-development-course-in-chennai" },
  { name: "Java", icon: `${T}/java.svg`, link: "/core-java-training-in-chennai" },
  { name: "JavaScript", icon: "/images/home/js_logo.jpg", link: "/programming-languages-course-in-chennai" },
  { name: "Excel", icon: "/images/home/excel_logo.svg", link: "/data-analytics-training-in-chennai" },
  { name: "Selenium", icon: `${T}/selenium.svg`, link: "/selenium-training-in-chennai" },
  { name: "LambdaTest KaneAI", icon: `${T}/lambdatest.svg`, link: "/software-testing-course-in-chennai" },
  { name: "ContextQA", icon: `${T}/contextqa.png`, link: "/software-testing-course-in-chennai" },
  { name: "Katalon", icon: `${T}/katalon.svg`, link: "/software-testing-course-in-chennai" },
  { name: "mabl", icon: `${T}/mabl.png`, link: "/software-testing-course-in-chennai" },
  { name: "BrowserStack", icon: `${T}/browserstack.svg`, link: "/software-testing-course-in-chennai" },
  { name: "AI and ML", icon: "/images/home/aiml_new.svg", link: "/ai-and-machine-learning-training-in-chennai" },
  { name: "Generative AI", icon: `${T}/openai.svg`, link: "/generative-ai-training-in-chennai" },
];

const MID = Math.ceil(TOOLS.length / 2);

/** Triple for seamless CSS loop (translate by 1/3). */
function loopTools(tools) {
  return [...tools, ...tools, ...tools];
}

function ToolCard({ tool }) {
  return (
    <Link
      href={tool.link}
      className="home-v2-tools-card"
      aria-label={`${tool.name} courses`}
    >
      <span className="home-v2-tools-icon-wrap">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={tool.icon}
          alt=""
          className="home-v2-tools-icon"
          loading="lazy"
          draggable={false}
        />
      </span>
      <span className="home-v2-tools-name">{tool.name}</span>
    </Link>
  );
}

function MarqueeRow({ tools, direction, label }) {
  const items = loopTools(tools);

  return (
    <div className="home-v2-tools-marquee" aria-label={label}>
      <div
        className={`home-v2-tools-track home-v2-tools-track--${direction}`}
      >
        {items.map((tool, index) => (
          <ToolCard key={`${label}-${tool.name}-${index}`} tool={tool} />
        ))}
      </div>
    </div>
  );
}

export default function HomeV2InDemandTools({ branch = null }) {
  const { t } = useTranslation();
  const validBranchPaths = branch
    ? new Set([
        `/${branch.slug}`,
        `/courses/${branch.slug}`,
        `/contact-us/${branch.slug}`,
        `/study-abroad/${branch.slug}`,
      ])
    : null;
  const tools = branch
    ? TOOLS.map((tool) => {
        const href = getBranchAwarePath(tool.link, branch.slug);
        const pathname = href.split(/[?#]/, 1)[0];
        const safeHref =
          pathname.endsWith(`/${branch.slug}`) &&
          !validBranchPaths.has(pathname)
            ? `/courses/${branch.slug}${href.slice(pathname.length)}`
            : href;
        return { ...tool, link: safeHref };
      })
    : TOOLS;
  const row1 = tools.slice(0, MID);
  const row2 = tools.slice(MID);

  return (
    <section
      className="home-v2-tools"
      aria-labelledby="home-v2-tools-title"
    >
      <div className="home-v2-tools-inner">
        <header className="home-v2-tools-head">
          <h2 id="home-v2-tools-title" className="home-v2-tools-title">
            {t("In-demand tools you’ll master")}
          </h2>
        </header>

        <div className="home-v2-tools-rows">
          <MarqueeRow
            tools={row1}
            direction="right"
            label="Tools row 1"
          />
          <MarqueeRow
            tools={row2}
            direction="left"
            label="Tools row 2"
          />
        </div>
      </div>
    </section>
  );
}
