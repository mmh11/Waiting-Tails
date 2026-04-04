import ExpandMoreIcon from "@mui/icons-material/ExpandMore"
import { Box, Typography } from "@mui/material"
import { motion } from "framer-motion"

const MotionBox = motion.create(Box)

export default function HomePage() {
    return (
        <>
            <Typography
                component="h1"
                className="hero-title"
                sx={{
                    color: "#63503B",
                    fontFamily: '"Cormorant", Georgia, "Times New Roman", serif',
                    fontWeight: 700,
                    fontSize: {
                        xs: "2.9rem",
                        sm: "3.8rem",
                        md: "4.8rem",
                        lg: "5.6rem",
                        xl: "6.2rem",
                    },
                    maxWidth: {
                        xs: "12ch",
                        md: "16ch",
                        lg: "18ch",
                        xl: "20ch",
                    },
                }}
            >
                Waiting Tails
            </Typography>
            <Typography
                className="hero-copy"
                sx={{
                    fontFamily: '"Cormorant", Georgia, "Times New Roman", serif',
                    fontSize: {
                        xs: "1.15rem",
                        sm: "1.3rem",
                        md: "1.5rem",
                        lg: "1.65rem",
                    },
                    maxWidth: {
                        xs: "30rem",
                        md: "40rem",
                        lg: "46rem",
                    },
                    textAlign: "center",
                }}
            >
                Portraits of hope for animals still waiting to be chosen.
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
