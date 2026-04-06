import { useState } from "react"
import CloseRoundedIcon from "@mui/icons-material/CloseRounded"
import NavigateBeforeRoundedIcon from "@mui/icons-material/NavigateBeforeRounded"
import NavigateNextRoundedIcon from "@mui/icons-material/NavigateNextRounded"
import OpenInNewRoundedIcon from "@mui/icons-material/OpenInNewRounded"
import {
    Box,
    Dialog,
    DialogContent,
    Grid,
    IconButton,
    Link,
    Typography,
} from "@mui/material"

export default function Popup({ animal, open, onClose }) {
    const [currentImage, setCurrentImage] = useState(0)

    if (!animal) {
        return null
    }

    const images = [
        { label: "Painting", src: animal.painting_preview_url },
        { label: "Photo", src: animal.photo_url },
    ]

    const handlePrev = () => {
        setCurrentImage((value) => (value === 0 ? images.length - 1 : value - 1))
    }

    const handleNext = () => {
        setCurrentImage((value) => (value === images.length - 1 ? 0 : value + 1))
    }

    const handleClose = () => {
        setCurrentImage(0)
        onClose()
    }

    const details = [
        { label: "Name", value: animal.name },
        { label: "Type", value: animal.type },
        { label: "Gender", value: animal.gender },
        { label: "Age", value: animal.age },
        { label: "Animal ID", value: animal.id },
        { label: "Source Code", value: animal.source_code },
        { label: "Microchip Number", value: animal.microchip_number || "Not provided" },
    ]

    return (
        <Dialog
            open={open}
            onClose={handleClose}
            fullWidth
            maxWidth="lg"
            PaperProps={{
                sx: {
                    borderRadius: { xs: "20px", md: "28px" },
                    background: "rgba(255, 249, 242, 0.92)",
                    backdropFilter: "blur(10px)",
                    overflow: "hidden",
                },
            }}
        >
            <DialogContent sx={{ p: { xs: 2, md: 3 } }}>
                <Box sx={{ display: "flex", justifyContent: "flex-end", mb: 1 }}>
                    <IconButton onClick={handleClose} aria-label="Close popup">
                        <CloseRoundedIcon />
                    </IconButton>
                </Box>

                <Grid container spacing={{ xs: 3, md: 4 }} alignItems="stretch">
                    <Grid size={{ xs: 12, md: 6 }}>
                        <Box className="popup-slider">
                            <Box
                                component="img"
                                src={images[currentImage].src}
                                alt={`${animal.name} ${images[currentImage].label}`}
                                className="popup-slider-image"
                            />

                            <Box className="popup-slider-topbar">
                                {images.map((image, index) => (
                                    <Box
                                        key={image.label}
                                        className="popup-slider-chip"
                                        sx={{
                                            backgroundColor:
                                                currentImage === index
                                                    ? "#63503B"
                                                    : "rgba(99, 80, 59, 0.18)",
                                            color:
                                                currentImage === index
                                                    ? "#fff8f0"
                                                    : "#63503B",
                                        }}
                                    >
                                        {image.label}
                                    </Box>
                                ))}
                            </Box>

                            <Box className="popup-slider-controls">
                                <IconButton
                                    onClick={handlePrev}
                                    className="popup-slider-button"
                                    aria-label="Show previous image"
                                >
                                    <NavigateBeforeRoundedIcon />
                                </IconButton>
                                <IconButton
                                    onClick={handleNext}
                                    className="popup-slider-button"
                                    aria-label="Show next image"
                                >
                                    <NavigateNextRoundedIcon />
                                </IconButton>
                            </Box>
                        </Box>
                    </Grid>

                    <Grid size={{ xs: 12, md: 6 }}>
                        <Box className="popup-copy">
                            <Typography className="popup-kicker">
                                Adoptable animal details
                            </Typography>
                            <Typography className="popup-title">
                                {animal.name}
                            </Typography>
                            <Typography className="popup-description">
                                A gentle example card for shaping the gallery experience.
                                This can later be replaced with the real rescue story and
                                donation journey for each animal.
                            </Typography>

                            <Box className="popup-details-grid">
                                {details.map((detail) => (
                                    <Box key={detail.label} className="popup-detail-card">
                                        <Typography className="popup-detail-label">
                                            {detail.label}
                                        </Typography>
                                        <Typography className="popup-detail-value">
                                            {detail.value}
                                        </Typography>
                                    </Box>
                                ))}
                            </Box>

                            <Link
                                href={animal.adoption_url}
                                target="_blank"
                                rel="noreferrer"
                                className="popup-link"
                                underline="none"
                            >
                                View adoption page
                                <OpenInNewRoundedIcon fontSize="inherit" />
                            </Link>
                        </Box>
                    </Grid>
                </Grid>
            </DialogContent>
        </Dialog>
    )
}
