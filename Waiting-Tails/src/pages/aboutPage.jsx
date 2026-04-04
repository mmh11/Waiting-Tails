import ExpandMoreIcon from "@mui/icons-material/ExpandMore"
import { Box, Typography } from "@mui/material"
import { motion } from "framer-motion"

const MotionBox = motion.create(Box)

export default function AboutPage() {
    return (
        <>
            <Typography
                className="eyebrow"
                sx={{
                    fontFamily: '"Cormorant", Georgia, "Times New Roman", serif',
                    fontSize: {
                        xs: "0.95rem",
                        sm: "1.05rem",
                        md: "1.15rem",
                    },
                }}
            >
                About Waiting Tails
            </Typography>
            <Typography
                component="h2"
                className="hero-title hero-title-secondary"
                sx={{
                    color: "#63503B",
                    fontFamily: '"Cormorant", Georgia, "Times New Roman", serif',
                    fontWeight: 700,
                    fontSize: {
                        xs: "2.6rem",
                        sm: "3.4rem",
                        md: "4.2rem",
                        lg: "5rem",
                        xl: "5.6rem",
                    },
                    maxWidth: {
                        xs: "13ch",
                        md: "18ch",
                        lg: "20ch",
                        xl: "22ch",
                    },
                }}
            >
                Turn attention into second chances.
            </Typography>
            <Typography
                className="hero-copy"
                sx={{
                    fontFamily: '"Cormorant", Georgia, "Times New Roman", serif',
                    fontSize: {
                        xs: "1.1rem",
                        sm: "1.25rem",
                        md: "1.4rem",
                        lg: "1.55rem",
                    },
                    maxWidth: {
                        xs: "30rem",
                        md: "42rem",
                        lg: "48rem",
                    },
                    textAlign: "center",
                }}
            >
                Every animal featured here is paired with an original illustration
                created to celebrate their personality and remind visitors that they
                are more than a shelter listing. Future donations will help support
                the animal directly and local NGO partners.
            </Typography>
            <MotionBox
                initial={false}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                    type: "spring",
                    stiffness: 130,
                    damping: 18,
                }}
                className="scroll-hint"
            >
                <span>Scroll to continue</span>
                <ExpandMoreIcon className="scroll-arrow" aria-hidden="true" />
            </MotionBox>
        </>
    )
}
