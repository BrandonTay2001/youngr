import {
    Body,
    Button,
    Column,
    Container,
    Head,
    Heading,
    Hr,
    Html,
    Img,
    Link,
    Preview,
    Row,
    Section,
    Text,
    Font,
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
        preparation_steps?: string[];
        image_url?: string;
        benefit: string;
    };
    exercise?: {
        name: string;
        description: string;
        duration: string;
        image_url?: string;
        steps?: string[];
    };
    skincareTip?: string;
    supplementTip?: string;
    brainGame?: {
        name: string;
        description: string;
    };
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
        preparation_steps: [
            "Cook quinoa according to package directions and let cool.",
            "Dice avocado and halve cherry tomatoes.",
            "Sear salmon fillet for 3-4 minutes per side.",
            "Assemble bowl and drizzle with olive oil and lemon.",
        ],
        image_url: undefined,
        benefit: "Rich in omega-3s for glowing skin and brain health",
    },
    exercise = {
        name: "Gentle Morning Flow",
        description: "A 10-minute yoga sequence focusing on spine flexibility and posture. Perfect for maintaining mobility and reducing stiffness.",
        duration: "10 minutes",
        image_url: undefined,
        steps: ["Stand tall with feet hip-width apart.", "Raise arms overhead on an inhale.", "Fold forward slowly on an exhale.", "Hold for 5 deep breaths.", "Rise back up slowly."],
    },
    skincareTip = "Apply your vitamin C serum before sunscreen in the morning for maximum antioxidant protection against UV damage.",
    supplementTip = "Take your collagen supplement with vitamin C to enhance absorption — the perfect morning combo!",
    brainGame = {
        name: "Word Scramble",
        description: "Unscramble these wellness-related words to keep your mind sharp!",
    },
    brainTeaserUrl = `${baseUrl}/brain-games`,
    dashboardUrl = `${baseUrl}/dashboard`,
}: DailyEmailProps) => {
    return (
        <Html>
            <Head>
                <Font
                    fontFamily="Inter"
                    fallback="Helvetica, Arial, sans-serif"
                    fontStyle="normal"
                    fontWeight="400,500,600,700"
                    webUrl="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap"
                />
            </Head>
            <Preview>Your daily Youngr wellness plan is here!</Preview>
            <Body style={main}>
                <Container style={container}>
                    {/* Header */}
                    <Section style={header}>
                        <Img
                            src={`${baseUrl}/logo.png`}
                            width="120"
                            height="auto"
                            alt="Youngr"
                            style={{ margin: "0 auto" }}
                        />
                    </Section>

                    {/* Greeting */}
                    <Section style={greetingSection}>
                        <Text style={greetingLabel}>YOUR DAILY RITUAL</Text>
                        <Heading style={greetingHeading}>
                            Hey there, {userName}!
                        </Heading>
                        <Text style={greetingText}>
                            Here is your personalized wellness plan for today
                        </Text>
                    </Section>

                    <Hr style={divider} />

                    {/* Article — Featured */}
                    <Section style={contentSection}>
                        <Section style={badge}>
                            <Text style={badgeText}>📖  DAILY INSIGHT</Text>
                        </Section>
                        <Heading as="h2" style={sectionHeading}>
                            {article.title}
                        </Heading>
                        <Text style={bodyText}>{article.summary}</Text>
                        <Link href={article.readMoreUrl} style={readMoreLink}>
                            Read full article →
                        </Link>
                    </Section>

                    <Hr style={divider} />

                    {/* Lunch */}
                    <Section style={contentSection}>
                        <Section style={badge}>
                            <Text style={badgeText}>🥗  LUNCH IDEA</Text>
                        </Section>
                        {lunch.image_url && (
                            <Img
                                src={lunch.image_url}
                                alt={lunch.name}
                                width="480"
                                height="auto"
                                style={mealImage}
                            />
                        )}
                        <Heading as="h2" style={sectionHeading}>
                            {lunch.name}
                        </Heading>
                        <Section style={ingredientCard}>
                            <Text style={ingredientLabel}>INGREDIENTS</Text>
                            <Text style={ingredientList}>
                                {lunch.ingredients.join("  ·  ")}
                            </Text>
                        </Section>
                        {lunch.preparation_steps && lunch.preparation_steps.length > 0 && (
                            <Section style={prepCard}>
                                <Text style={prepLabel}>HOW TO PREPARE</Text>
                                {lunch.preparation_steps.map((step, index) => (
                                    <Text key={index} style={prepStep}>
                                        <span style={prepStepNumber}>{index + 1}.</span> {step}
                                    </Text>
                                ))}
                            </Section>
                        )}
                        <Section style={benefitBanner}>
                            <Text style={benefitText}>
                                ✓ {lunch.benefit}
                            </Text>
                        </Section>
                    </Section>

                    <Hr style={divider} />

                    {/* Exercise */}
                    <Section style={contentSection}>
                        <Row>
                            <Column>
                                <Section style={badge}>
                                    <Text style={badgeText}>🧘  MOVEMENT IDEA</Text>
                                </Section>
                            </Column>
                            <Column style={{ textAlign: "right", verticalAlign: "middle" }}>
                                <Section style={durationBadge}>
                                    <Text style={durationText}>{exercise.duration}</Text>
                                </Section>
                            </Column>
                        </Row>
                        {exercise.image_url && (
                            <Img
                                src={exercise.image_url}
                                alt={exercise.name}
                                width="480"
                                height="auto"
                                style={mealImage}
                            />
                        )}
                        <Heading as="h2" style={sectionHeading}>
                            {exercise.name}
                        </Heading>
                        <Text style={bodyText}>{exercise.description}</Text>
                        {exercise.steps && exercise.steps.length > 0 && (
                            <Section style={prepCard}>
                                <Text style={prepLabel}>HOW TO DO IT</Text>
                                {exercise.steps.map((step, index) => (
                                    <Text key={index} style={prepStep}>
                                        <span style={prepStepNumber}>{index + 1}.</span> {step}
                                    </Text>
                                ))}
                            </Section>
                        )}
                    </Section>

                    <Hr style={divider} />

                    {/* Skincare Tip */}
                    <Section style={contentSection}>
                        <Section style={tipCard}>
                            <Text style={tipEmoji}>✨</Text>
                            <Text style={tipLabel}>SKINCARE</Text>
                            <Text style={tipText}>{skincareTip}</Text>
                        </Section>
                    </Section>

                    {/* Supplement Tip */}
                    <Section style={{ ...contentSection, paddingTop: "0px" }}>
                        <Section style={tipCard}>
                            <Text style={tipEmoji}>💊</Text>
                            <Text style={tipLabel}>SUPPLEMENT</Text>
                            <Text style={tipText}>{supplementTip}</Text>
                        </Section>
                    </Section>

                    <Hr style={divider} />

                    {/* Brain Games */}
                    <Section style={brainSection}>
                        <Text style={brainLabel}>🧠  KEEP YOUR MIND SHARP</Text>
                        <Heading as="h2" style={brainHeading}>
                            Today&apos;s Brain Challenge - {brainGame.name}
                        </Heading>
                        <Text style={brainText}>
                            {brainGame.description}
                        </Text>
                        <Button href={brainTeaserUrl} style={secondaryButton}>
                            Play Now →
                        </Button>
                    </Section>

                    <Hr style={divider} />

                    {/* Main CTA */}
                    <Section style={ctaSection}>
                        <Heading style={ctaHeading}>
                            View Your Full Plan
                        </Heading>
                        <Text style={ctaText}>
                            Your complete daily plan with all meals, exercises, and tips awaits
                        </Text>
                        <Button href={dashboardUrl} style={primaryButton}>
                            Go to Dashboard →
                        </Button>
                    </Section>

                    {/* Footer */}
                    <Section style={footer}>
                        <Text style={footerText}>
                            You are receiving this because you are a Youngr member.
                        </Text>
                        <Text style={footerLinksText}>
                            <Link href={`${baseUrl}/preferences`} style={footerLink}>
                                Email preferences
                            </Link>
                            <span style={footerSpacer}> · </span>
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

// ============================================
// STYLES — Youngr Brand Palette
// ============================================
// Coral Primary:  #E8857A
// Coral Light:    #F5AFA7
// Coral Dark:     #D66B5F
// Peach:          #FFE4DE
// Cream:          #FFF8F5
// Forest Green:   #4A7C59
// Gold:           #D4A574

const main: React.CSSProperties = {
    backgroundColor: "#FFF8F5",
    fontFamily: "Inter, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
    margin: "0",
    padding: "0",
};

const container: React.CSSProperties = {
    maxWidth: "560px",
    margin: "0 auto",
    backgroundColor: "#FFFFFF",
    borderRadius: "12px",
    overflow: "hidden",
    border: "1px solid #F3E8E4",
};

// Header
const header: React.CSSProperties = {
    backgroundColor: "#FFFFFF",
    padding: "36px 40px 28px",
    textAlign: "center",
};

// Greeting
const greetingSection: React.CSSProperties = {
    padding: "32px 40px 28px",
    textAlign: "center",
    backgroundColor: "#FFF8F5",
};

const greetingLabel: React.CSSProperties = {
    color: "#D4A574",
    fontSize: "11px",
    fontWeight: 700,
    letterSpacing: "2.5px",
    textTransform: "uppercase",
    margin: "0 0 14px",
};

const greetingHeading: React.CSSProperties = {
    color: "#1F2937",
    fontSize: "28px",
    fontWeight: 700,
    lineHeight: "1.2",
    margin: "0 0 10px",
};

const greetingText: React.CSSProperties = {
    color: "#6B7280",
    fontSize: "15px",
    lineHeight: "1.6",
    margin: "0",
};

// Divider
const divider: React.CSSProperties = {
    borderColor: "#FFE4DE",
    borderWidth: "1px",
    borderStyle: "solid",
    margin: "0 40px",
};

// Content
const contentSection: React.CSSProperties = {
    padding: "28px 40px",
};

const badge: React.CSSProperties = {
    marginBottom: "14px",
};

const badgeText: React.CSSProperties = {
    color: "#E8857A",
    fontSize: "11px",
    fontWeight: 700,
    letterSpacing: "1.5px",
    textTransform: "uppercase",
    margin: "0",
};

const sectionHeading: React.CSSProperties = {
    color: "#1F2937",
    fontSize: "20px",
    fontWeight: 700,
    lineHeight: "1.3",
    margin: "0 0 12px",
};

const bodyText: React.CSSProperties = {
    color: "#6B7280",
    fontSize: "15px",
    lineHeight: "1.7",
    margin: "0 0 14px",
};

const readMoreLink: React.CSSProperties = {
    color: "#E8857A",
    fontSize: "14px",
    fontWeight: 600,
    textDecoration: "none",
};

// Ingredients card
const ingredientCard: React.CSSProperties = {
    backgroundColor: "#F9FAFB",
    borderRadius: "12px",
    padding: "16px 20px",
    marginBottom: "12px",
};

// Meal image
const mealImage: React.CSSProperties = {
    width: "100%",
    height: "auto",
    borderRadius: "12px",
    marginBottom: "16px",
};

const ingredientLabel: React.CSSProperties = {
    color: "#9CA3AF",
    fontSize: "10px",
    fontWeight: 600,
    letterSpacing: "1.5px",
    textTransform: "uppercase",
    margin: "0 0 8px",
};

const ingredientList: React.CSSProperties = {
    color: "#374151",
    fontSize: "14px",
    lineHeight: "1.6",
    margin: "0",
};

// Benefit banner
const benefitBanner: React.CSSProperties = {
    backgroundColor: "#ECFDF5",
    padding: "10px 16px",
    borderRadius: "10px",
};

const benefitText: React.CSSProperties = {
    color: "#4A7C59",
    fontSize: "13px",
    fontWeight: 500,
    lineHeight: "1.4",
    margin: "0",
};

// Preparation steps
const prepCard: React.CSSProperties = {
    backgroundColor: "#FFF8F5",
    borderRadius: "12px",
    padding: "16px 20px",
    marginBottom: "12px",
    border: "1px solid #FFE4DE",
};

const prepLabel: React.CSSProperties = {
    color: "#D4A574",
    fontSize: "10px",
    fontWeight: 700,
    letterSpacing: "1.5px",
    textTransform: "uppercase",
    margin: "0 0 10px",
};

const prepStep: React.CSSProperties = {
    color: "#374151",
    fontSize: "14px",
    lineHeight: "1.6",
    margin: "0 0 6px",
};

const prepStepNumber: React.CSSProperties = {
    color: "#E8857A",
    fontWeight: 700,
};

// Duration badge
const durationBadge: React.CSSProperties = {
    backgroundColor: "#FFE4DE",
    padding: "4px 14px",
    borderRadius: "50px",
    display: "inline-block",
};

const durationText: React.CSSProperties = {
    color: "#D66B5F",
    fontSize: "11px",
    fontWeight: 700,
    margin: "0",
};

// Tips
const tipCol: React.CSSProperties = {
    width: "50%",
    verticalAlign: "top",
};

const tipCard: React.CSSProperties = {
    backgroundColor: "#FFF8F5",
    borderRadius: "14px",
    padding: "18px",
    border: "1px solid #FFE4DE",
    height: "100%",
};

const tipEmoji: React.CSSProperties = {
    fontSize: "20px",
    margin: "0 0 8px",
    lineHeight: "1",
};

const tipLabel: React.CSSProperties = {
    color: "#D4A574",
    fontSize: "10px",
    fontWeight: 700,
    letterSpacing: "1px",
    textTransform: "uppercase",
    margin: "0 0 6px",
};

const tipText: React.CSSProperties = {
    color: "#4B5563",
    fontSize: "13px",
    lineHeight: "1.5",
    margin: "0",
};

// Brain section
const brainSection: React.CSSProperties = {
    padding: "28px 40px",
    textAlign: "center",
};

const brainLabel: React.CSSProperties = {
    color: "#E8857A",
    fontSize: "11px",
    fontWeight: 700,
    letterSpacing: "1.5px",
    textTransform: "uppercase",
    margin: "0 0 14px",
};

const brainHeading: React.CSSProperties = {
    color: "#1F2937",
    fontSize: "20px",
    fontWeight: 700,
    lineHeight: "1.3",
    margin: "0 0 8px",
};

const brainText: React.CSSProperties = {
    color: "#6B7280",
    fontSize: "15px",
    margin: "0 0 20px",
};

const secondaryButton: React.CSSProperties = {
    backgroundColor: "#FFFFFF",
    border: "2px solid #E8857A",
    borderRadius: "50px",
    color: "#E8857A",
    fontSize: "14px",
    fontWeight: 600,
    padding: "12px 28px",
    textDecoration: "none",
    textAlign: "center",
    display: "inline-block",
};

// CTA
const ctaSection: React.CSSProperties = {
    padding: "36px 40px 40px",
    textAlign: "center",
    backgroundColor: "#FFF8F5",
};

const ctaHeading: React.CSSProperties = {
    color: "#1F2937",
    fontSize: "22px",
    fontWeight: 700,
    lineHeight: "1.25",
    margin: "0 0 10px",
};

const ctaText: React.CSSProperties = {
    color: "#6B7280",
    fontSize: "15px",
    lineHeight: "1.6",
    margin: "0 0 24px",
};

const primaryButton: React.CSSProperties = {
    backgroundColor: "#E8857A",
    borderRadius: "50px",
    color: "#FFFFFF",
    fontSize: "15px",
    fontWeight: 600,
    padding: "14px 36px",
    textDecoration: "none",
    textAlign: "center",
    display: "inline-block",
};

// Footer
const footer: React.CSSProperties = {
    padding: "24px 40px 28px",
    textAlign: "center",
    backgroundColor: "#F9FAFB",
    borderTop: "1px solid #E5E7EB",
};

const footerText: React.CSSProperties = {
    color: "#9CA3AF",
    fontSize: "12px",
    lineHeight: "1.5",
    margin: "0 0 10px",
};

const footerLinksText: React.CSSProperties = {
    margin: "0 0 10px",
};

const footerLink: React.CSSProperties = {
    color: "#9CA3AF",
    fontSize: "12px",
    textDecoration: "underline",
};

const footerSpacer: React.CSSProperties = {
    color: "#D1D5DB",
    fontSize: "12px",
};

const footerCopyright: React.CSSProperties = {
    color: "#D1D5DB",
    fontSize: "11px",
    margin: "0",
};
