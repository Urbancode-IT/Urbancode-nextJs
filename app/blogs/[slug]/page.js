import React from 'react';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import '../../components/blog/blog.css';
import BlogFaq from '../../components/blog/BlogFaq';
import blogsData from '../../../lib/data/blogsData.json';
import { fitDescription, fitTitle } from '../../../lib/seoText.mjs';

// Generate static params for dynamic routes (required for output: export)
export async function generateStaticParams() {
    return blogsData.map((blog) => ({
        slug: blog.slug,
    }));
}

// Generate metadata for SEO
export async function generateMetadata({ params }) {
    const { slug } = await params;
    const blog = blogsData.find((b) => b.slug === slug);

    if (!blog) {
        return {
            title: 'Blog Not Found',
        };
    }

    const title = fitTitle([
        blog.metaTitle,
        `${blog.title} | Urbancode Blog`,
        blog.title,
    ]);
    const description = fitDescription(blog.metaDescription || blog.excerpt);
    const image = blog.image
        ? `https://www.urbancode.in${blog.image}`
        : 'https://www.urbancode.in/images/home/og-image.jpg';
    const url = `https://www.urbancode.in/blogs/${blog.slug}`;

    return {
        title,
        description,
        keywords: blog.keywords,
        authors: [{ name: 'UrbanCode Edutech' }],
        robots: {
            index: true,
            follow: true,
            googleBot: {
                index: true,
                follow: true,
                'max-image-preview': 'large',
                'max-snippet': -1,
                'max-video-preview': -1,
            },
        },
        openGraph: {
            title,
            description,
            url,
            siteName: 'Urbancode Edutech',
            images: [
                {
                    url: image,
                    width: 1200,
                    height: 630,
                    alt: blog.title,
                },
            ],
            type: 'article',
            locale: 'en_IN',
            publishedTime: blog.date,
            tags: Array.isArray(blog.keywords) ? blog.keywords.slice(0, 10) : undefined,
        },
        twitter: {
            card: 'summary_large_image',
            title,
            description,
            images: [image],
        },
        alternates: {
            canonical: url,
        },
    };
}

export default async function BlogDetailPage({ params }) {
    const { slug } = await params;
    // Find the blog by slug
    const blog = blogsData.find(b => b.slug === slug);

    // If blog not found, show 404
    if (!blog) {
        notFound();
    }

    // "More blogs": always include the next post in list order (so every post
    // is linked from at least one other post), then posts from the same
    // category, then the following posts. Deterministic, so no hydration drift.
    const blogIndex = blogsData.findIndex(b => b.id === blog.id);
    const otherBlogs = [
        ...blogsData.slice(blogIndex + 1),
        ...blogsData.slice(0, blogIndex),
    ];
    const moreBlogs = [
        ...new Set([
            otherBlogs[0],
            ...otherBlogs.filter(b => b.category === blog.category),
            ...otherBlogs,
        ]),
    ]
        .filter(Boolean)
        .slice(0, 3);

    const DE_COURSE =
        "/data-engineering-with-microsoft-azure-training-in-chennai";

    const keywordMap = [
        { name: "Data Engineering with Microsoft Azure", link: DE_COURSE },
        { name: "Azure Data Engineering Course", link: DE_COURSE },
        { name: "Azure Data Factory Training", link: DE_COURSE },
        { name: "Data Engineering Course", link: DE_COURSE },
        { name: "Data Engineering Training", link: DE_COURSE },
        { name: "Data Engineer Training", link: DE_COURSE },
        { name: "Data Engineer Course", link: DE_COURSE },
        { name: "Cloud Data Engineering", link: DE_COURSE },
        { name: "Python for Data Engineering", link: DE_COURSE },
        { name: "SQL for Data Engineering", link: DE_COURSE },
        { name: "Data Engineering with Azure", link: DE_COURSE },
        { name: "SQL and Python Training", link: DE_COURSE },
        { name: "Star Schema vs Snowflake Schema", link: DE_COURSE },
        { name: "Azure Synapse Analytics", link: DE_COURSE },
        { name: "Azure Data Factory", link: DE_COURSE },
        { name: "Apache Spark Training", link: DE_COURSE },
        { name: "Databricks Training", link: DE_COURSE },
        { name: "PySpark Training", link: DE_COURSE },
        { name: "Data Warehousing", link: DE_COURSE },
        { name: "Data Modelling", link: DE_COURSE },
        { name: "Data Modeling", link: DE_COURSE },
        { name: "Data Engineering", link: DE_COURSE },
        { name: "Apache Spark", link: DE_COURSE },
        { name: "Databricks", link: DE_COURSE },
        { name: "PySpark", link: DE_COURSE },
        { name: "Microsoft Azure", link: DE_COURSE },
        { name: "webMethods training", link: "/software-ag-webmethods-training-in-chennai" },
        { name: "webMethods", link: "/software-ag-webmethods-training-in-chennai" },
        { name: "React Native", link: "/react-native-training-in-chennai" },
        { name: "Fullstack Development", link: "/full-stack-development-course-in-chennai" },
        { name: "Full Stack Development", link: "/full-stack-development-course-in-chennai" },
        { name: "Java Full Stack", link: "/java-full-stack-development-training-in-chennai" },
        { name: "MERN Stack", link: "/mern-stack-training-in-chennai" },
        { name: "MEAN Stack", link: "/mean-stack-training-in-chennai" },
        { name: "Next.js", link: "/nextjs-development-training-in-chennai" },
        { name: "Nextjs", link: "/nextjs-development-training-in-chennai" },
        { name: "AI Software Engineering", link: "/ai-software-engineering-training-in-chennai" },
        { name: "Data Analytics", link: "/data-analytics-training-in-chennai" },
        { name: "Data Science", link: "/ai-and-machine-learning-training-in-chennai" },
        { name: "Machine Learning", link: "/ai-and-machine-learning-training-in-chennai" },
        { name: "Generative AI", link: "/generative-ai-training-in-chennai" },
        { name: "Artificial Intelligence", link: "/ai-and-data-science-course-in-chennai" },
        { name: "Cloud and DevOps", link: "/cloud-computing-and-devops-course-in-chennai" },
        { name: "Core Python", link: "/core-python-training-in-chennai" },
        { name: "MySQL Database", link: "/mysql-database-training-in-chennai" },
        { name: "Power BI", link: "/power-bi-training-in-chennai" },
        { name: "Kubernetes", link: "/kubernetes-training-in-chennai" },
        { name: "Jenkins", link: "/jenkins-training-in-chennai" },
        { name: "AWS", link: "/aws-training-in-chennai" },
        { name: "Python", link: "/core-python-training-in-chennai" },
        { name: "MySQL", link: "/mysql-database-training-in-chennai" },
        { name: "SQL", link: "/mysql-database-training-in-chennai" },
        { name: "UI/UX design", link: "/ui-ux-designing-course-in-chennai" },
        { name: "Software Testing", link: "/software-testing-course-in-chennai" },
        { name: "Selenium", link: "/selenium-training-in-chennai" },
        { name: "Playwright", link: "/playwright-training-in-chennai" },
        { name: "UrbanCode Edutech", link: "/" },
    ];

    const sortedKeywords = [...keywordMap].sort(
        (a, b) => b.name.length - a.name.length
    );
    const keywordSource = `(${sortedKeywords
        .map((kw) => kw.name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"))
        .join("|")})`;
    const makeKeywordPattern = () => new RegExp(keywordSource, "gi");

    const findKeywordLink = (part) =>
        keywordMap.find((kw) => kw.name.toLowerCase() === part.toLowerCase());

    // Helper function to render text with clickable keyword links
    const renderParagraphWithLinks = (text) => {
        if (!text) return null;

        const parts = text.split(makeKeywordPattern());

        return parts.map((part, i) => {
            const match = findKeywordLink(part);
            if (match) {
                return (
                    <Link key={i} href={match.link} className="keyword-link">
                        {part}
                    </Link>
                );
            }
            return part;
        });
    };

    // Linkify course keywords inside HTML blocks (skip existing <a> tags)
    const linkifyHtmlContent = (html) => {
        if (!html) return html;
        const pattern = makeKeywordPattern();
        const segments = html.split(/(<a\b[^>]*>[\s\S]*?<\/a>)/gi);
        return segments
            .map((segment) => {
                if (/^<a\b/i.test(segment)) return segment;
                return segment.replace(pattern, (matched) => {
                    const link = findKeywordLink(matched)?.link;
                    if (!link) return matched;
                    return `<a href="${link}" class="keyword-link">${matched}</a>`;
                });
            })
            .join("");
    };

    const faqsWithLinks = blog.faqs?.map((faq) => ({
        ...faq,
        answer: linkifyHtmlContent(faq.answer),
    }));

    const pageUrl = `https://www.urbancode.in/blogs/${blog.slug}`;
    const pageImage = blog.image
        ? `https://www.urbancode.in${blog.image}`
        : 'https://www.urbancode.in/images/home/og-image.jpg';

    const articleSchema = {
        '@context': 'https://schema.org',
        '@type': 'BlogPosting',
        headline: blog.title,
        description: blog.metaDescription || blog.excerpt,
        image: [pageImage],
        datePublished: blog.date,
        dateModified: blog.date,
        author: {
            '@type': 'Organization',
            name: 'UrbanCode Edutech',
            url: 'https://www.urbancode.in',
        },
        publisher: {
            '@type': 'Organization',
            name: 'UrbanCode Edutech',
            logo: {
                '@type': 'ImageObject',
                url: 'https://www.urbancode.in/images/home/logo.png',
            },
        },
        mainEntityOfPage: {
            '@type': 'WebPage',
            '@id': pageUrl,
        },
        keywords: Array.isArray(blog.keywords) ? blog.keywords.join(', ') : undefined,
        articleSection: blog.category,
    };

    const faqSchema = blog.faqs?.length
        ? {
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: blog.faqs.map((faq) => ({
                '@type': 'Question',
                name: faq.question,
                acceptedAnswer: {
                    '@type': 'Answer',
                    text: String(faq.answer || '').replace(/<[^>]*>/g, ' '),
                },
            })),
        }
        : null;

    return (
        <div className="blog-detail-container">
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
            />
            {faqSchema && (
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
                />
            )}

            {/* Category + Date */}
            <div className="category-date">
                <span className="category">{blog.category}</span>
                <span className="date">{blog.date}</span>
            </div>

            {/* Title */}
            <h1 className="blog-detail-title">{blog.title}</h1>

            {/* Main Header Image */}
            <div
                className="header-image"
                style={{ backgroundImage: `url('${blog.image}')` }}
            ></div>

            {/* Blog Content */}
            {blog.content && blog.content.map((paragraph, index) => {
                // If the paragraph contains HTML tags, render it as HTML
                const hasHtml = /<[a-z][\s\S]*>/i.test(paragraph);
                if (hasHtml) {
                    return (
                        <div
                            key={index}
                            className="content-text"
                            dangerouslySetInnerHTML={{
                                __html: linkifyHtmlContent(paragraph),
                            }}
                        />
                    );
                }
                return (
                    <p key={index} className="content-text">
                        {renderParagraphWithLinks(paragraph)}
                    </p>
                );
            })}

            {faqsWithLinks && <BlogFaq faqs={faqsWithLinks} />}

            {/* Divider */}
            <div className="divider"></div>

            {/* More Blogs Section */}
            <h2 className="more-blogs-title">More blogs</h2>

            <div className="blog-grid">
                {moreBlogs.map(moreBlog => (
                    <Link
                        key={moreBlog.id}
                        href={`/blogs/${moreBlog.slug}`}
                        className="blog-card-small"
                    >
                        <div
                            className="blog-image"
                            style={{ backgroundImage: `url('${moreBlog.image}')` }}
                        ></div>
                        <div className="blog-info">
                            <div className="blog-cat-date">
                                <span className="category">{moreBlog.category}</span>
                                <span className="date">{moreBlog.date}</span>
                            </div>
                            <div className="blog-small-title">{moreBlog.title}</div>
                            <div className="blog-small-desc">{moreBlog.excerpt}</div>
                            <div className="read-more">Read More...</div>
                        </div>
                    </Link>
                ))}
            </div>
        </div>
    );
}
