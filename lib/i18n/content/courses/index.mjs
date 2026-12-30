/**
 * Tamil and Hindi text of course pages, by course slug. Each file holds the
 * page title, description, heading, introduction, syllabus and questions.
 * Course names, tool names and syllabus terms stay in English on purpose:
 * students meet them in English in class, at work and in interviews.
 *
 * Update a file when the English course data changes
 * (app/courses/[categorySlug]/coursesData.js or app/data/newCourseData.js).
 */
import aiPoweredFullstack from "./ai-powered-fullstack-training-in-chennai.mjs";
import automationTesting from "./automation-testing-training-in-chennai.mjs";
import aws from "./aws-training-in-chennai.mjs";
import dataAnalytics from "./data-analytics-training-in-chennai.mjs";
import generativeAi from "./generative-ai-training-in-chennai.mjs";

export default {
  "ai-powered-fullstack-training-in-chennai": aiPoweredFullstack,
  "automation-testing-training-in-chennai": automationTesting,
  "aws-training-in-chennai": aws,
  "data-analytics-training-in-chennai": dataAnalytics,
  "generative-ai-training-in-chennai": generativeAi,
};
