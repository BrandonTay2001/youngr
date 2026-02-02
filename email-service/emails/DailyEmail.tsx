import {
    Body,
    Button,
    Container,
    Head,
    Heading,
    Hr,
    Html,
    Img,
    Link,
    Preview,
    Section,
    Text,
} from "@react-email/components";
import * as React from "react";

interface DailyEmailProps {
    userName?: string;
    article?: {
        title: string;
        summary: string;
        readMoreUrl: string;
    };
    lunch?: {
        name: string;
        ingredients: string[];
        benefit: string;
    };
    exercise?: {
        name: string;
        description: string;
        duration: string;
    };
    skincareTip?: string;
    supplementTip?: string;
    brainTeaserUrl?: string;
    dashboardUrl?: string;
}

const baseUrl = process.env.NEXT_PUBLIC_APP_URL || "https://youngr.com";

export const DailyEmail = ({
    userName = "Beautiful",
    article = {
        title: "The Science of Collagen: Why It Matters After 40",
        summary:
            "Collagen production naturally decreases as we age, but the right nutrition and skincare can help. Studies show that vitamin C-rich foods and targeted supplements can boost your body's collagen synthesis by up to 25%.",
        readMoreUrl: `${baseUrl}/articles/collagen-science`,
    },
    lunch = {
        name: "Mediterranean Salmon Bowl",
        ingredients: ["Wild salmon", "Quinoa", "Avocado", "Cherry tomatoes", "Olive oil", "Lemon"],
        benefit: "Rich in omega-3s for glowing skin and brain health",
    },
    exercise = {
        name: "Gentle Morning Flow",
        description: "A 10-minute yoga sequence focusing on spine flexibility and posture. Perfect for maintaining mobility and reducing stiffness.",
        duration: "10 minutes",
    },
    skincareTip = "Apply your vitamin C serum before sunscreen in the morning for maximum antioxidant protection against UV damage.",
    supplementTip = "Take your collagen supplement with vitamin C to enhance absorption—the perfect morning combo!",
    brainTeaserUrl = `${baseUrl}/brain-games`,
    dashboardUrl = `${baseUrl}/dashboard`,
}: DailyEmailProps) => {
    return (
        <Html>
            <Head />
            <Preview>Your daily Youngr wellness plan is here! 🌸</Preview>
            <Body style={main}>
                <Container style={container}>
                    {/* Header */}
                    <Section style={header}>
                        <Img
                            src={`${baseUrl}/logo.png`}
                            width="120"
                            height="40"
                            alt="Youngr"
                            style={logo}
                        />
                    </Section>

                    {/* Greeting */}
                    <Section style={greetingSection}>
                        <Heading style={heading}>
                            Good morning, {userName}! ☀️
                        </Heading>
                        <Text style={subheading}>
                            Here&apos;s Today&apos;s Youngr Plan Snapshot
                        </Text>
                    </Section>

                    <Hr style={divider} />

                    {/* Article Section */}
                    <Section style={section}>
                        <Text style={sectionLabel}>📖 TODAY&apos;S INSIGHT</Text>
                        <Heading as="h2" style={sectionTitle}>
                            {article.title}
                        </Heading>
                        <Text style={paragraph}>{article.summary}</Text>
                        <Link href={article.readMoreUrl} style={link}>
                            Read the full article →
                        </Link>
                    </Section>

                    <Hr style={divider} />

                    {/* Lunch Section */}
                    <Section style={section}>
                        <Text style={sectionLabel}>🥗 LUNCH IDEA</Text>
                        <Heading as="h2" style={sectionTitle}>
                            {lunch.name}
                        </Heading>
                        <Text style={ingredientsList}>
                            <strong>Ingredients:</strong> {lunch.ingredients.join(", ")}
                        </Text>
                        <Text style={benefitText}>💫 {lunch.benefit}</Text>
                    </Section>

                    <Hr style={divider} />

                    {/* Exercise Section */}
                    <Section style={section}>
                        <Text style={sectionLabel}>🧘 MOVEMENT OF THE DAY</Text>
                        <Heading as="h2" style={sectionTitle}>
                            {exercise.name}
                        </Heading>
                        <Text style={paragraph}>{exercise.description}</Text>
                        <Text style={durationBadge}>⏱️ {exercise.duration}</Text>
                    </Section>

                    <Hr style={divider} />

                    {/* Tips Section */}
                    <Section style={tipsSection}>
                        <Section style={tipCard}>
                            <Text style={tipLabel}>✨ SKINCARE TIP</Text>
                            <Text style={tipText}>{skincareTip}</Text>
                        </Section>
                        <Section style={tipCard}>
                            <Text style={tipLabel}>💊 SUPPLEMENT TIP</Text>
                            <Text style={tipText}>{supplementTip}</Text>
                        </Section>
                    </Section>

                    <Hr style={divider} />

                    {/* Brain Teaser */}
                    <Section style={brainSection}>
                        <Text style={sectionLabel}>🧠 KEEP YOUR MIND SHARP</Text>
                        <Text style={paragraph}>
                            Ready for today&apos;s brain challenge? Keep those neurons firing!
                        </Text>
                        <Button href={brainTeaserUrl} style={secondaryButton}>
                            Play Today&apos;s Brain Game
                        </Button>
                    </Section>

                    <Hr style={divider} />

                    {/* CTA */}
                    <Section style={ctaSection}>
                        <Button href={dashboardUrl} style={primaryButton}>
                            View Your Full Plan
                        </Button>
                        <Text style={ctaSubtext}>
                            Your complete daily plan with all meals, exercises, and tips awaits
                        </Text>
                    </Section>

                    {/* Footer */}
                    <Section style={footer}>
                        <Text style={footerText}>
                            You&apos;re receiving this because you&apos;re a Youngr member.
                        </Text>
                        <Text style={footerText}>
                            <Link href={`${baseUrl}/preferences`} style={footerLink}>
                                Email preferences
                            </Link>
                            {" • "}
                            <Link href={`${baseUrl}/unsubscribe`} style={footerLink}>
                                Unsubscribe
                            </Link>
                        </Text>
                        <Text style={footerCopyright}>
                            © 2026 Youngr. Helping you age gracefully, one day at a time.
                        </Text>
                    </Section>
                </Container>
            </Body>
        </Html>
    );
};

export default DailyEmail;

// Styles
const main = {
    backgroundColor: "#FFF8F5",
    fontFamily:
        '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
};

const container = {
    maxWidth: "600px",
    margin: "0 auto",
    backgroundColor: "#ffffff",
    borderRadius: "16px",
    overflow: "hidden" as const,
    boxShadow: "0 4px 24px rgba(232, 133, 122, 0.1)",
};

const header = {
    backgroundColor: "#FFF8F5",
    padding: "32px 40px 24px",
    textAlign: "center" as const,
};

const logo = {
    margin: "0 auto",
};

const greetingSection = {
    padding: "0 40px 24px",
    textAlign: "center" as const,
};

const heading = {
    color: "#1a1a1a",
    fontSize: "28px",
    fontWeight: "600",
    lineHeight: "1.3",
    margin: "0 0 8px",
};

const subheading = {
    color: "#E8857A",
    fontSize: "18px",
    fontWeight: "500",
    margin: "0",
};

const divider = {
    borderColor: "#FFE4DE",
    borderWidth: "1px",
    margin: "0 40px",
};

const section = {
    padding: "24px 40px",
};

const sectionLabel = {
    color: "#E8857A",
    fontSize: "12px",
    fontWeight: "600",
    letterSpacing: "1px",
    textTransform: "uppercase" as const,
    margin: "0 0 8px",
};

const sectionTitle = {
    color: "#1a1a1a",
    fontSize: "20px",
    fontWeight: "600",
    lineHeight: "1.4",
    margin: "0 0 12px",
};

const paragraph = {
    color: "#4a4a4a",
    fontSize: "15px",
    lineHeight: "1.6",
    margin: "0 0 12px",
};

const link = {
    color: "#E8857A",
    fontSize: "14px",
    fontWeight: "600",
    textDecoration: "none",
};

const ingredientsList = {
    color: "#4a4a4a",
    fontSize: "14px",
    lineHeight: "1.6",
    margin: "0 0 8px",
};

const benefitText = {
    color: "#4A7C59",
    fontSize: "14px",
    fontStyle: "italic" as const,
    margin: "0",
};

const durationBadge = {
    display: "inline-block",
    backgroundColor: "#FFE4DE",
    color: "#D66B5F",
    fontSize: "13px",
    fontWeight: "500",
    padding: "6px 12px",
    borderRadius: "20px",
    margin: "8px 0 0",
};

const tipsSection = {
    padding: "24px 40px",
};

const tipCard = {
    backgroundColor: "#FFF8F5",
    borderRadius: "12px",
    padding: "16px 20px",
    margin: "0 0 12px",
};

const tipLabel = {
    color: "#E8857A",
    fontSize: "11px",
    fontWeight: "600",
    letterSpacing: "0.5px",
    textTransform: "uppercase" as const,
    margin: "0 0 6px",
};

const tipText = {
    color: "#4a4a4a",
    fontSize: "14px",
    lineHeight: "1.5",
    margin: "0",
};

const brainSection = {
    padding: "24px 40px",
    textAlign: "center" as const,
};

const secondaryButton = {
    backgroundColor: "transparent",
    border: "2px solid #E8857A",
    borderRadius: "25px",
    color: "#E8857A",
    display: "inline-block",
    fontSize: "14px",
    fontWeight: "600",
    padding: "12px 28px",
    textDecoration: "none",
};

const ctaSection = {
    padding: "32px 40px",
    textAlign: "center" as const,
    backgroundColor: "#FFF8F5",
};

const primaryButton = {
    backgroundColor: "#E8857A",
    backgroundImage: "linear-gradient(135deg, #E8857A 0%, #D66B5F 100%)",
    borderRadius: "25px",
    color: "#ffffff",
    display: "inline-block",
    fontSize: "16px",
    fontWeight: "600",
    padding: "14px 36px",
    textDecoration: "none",
    boxShadow: "0 4px 16px rgba(232, 133, 122, 0.3)",
};

const ctaSubtext = {
    color: "#888888",
    fontSize: "13px",
    margin: "12px 0 0",
};

const footer = {
    padding: "24px 40px 32px",
    textAlign: "center" as const,
};

const footerText = {
    color: "#888888",
    fontSize: "12px",
    lineHeight: "1.5",
    margin: "0 0 8px",
};

const footerLink = {
    color: "#888888",
    textDecoration: "underline",
};

const footerCopyright = {
    color: "#aaaaaa",
    fontSize: "11px",
    margin: "16px 0 0",
};
