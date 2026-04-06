import { useEffect, useState } from "react"
import NavigateBeforeRoundedIcon from "@mui/icons-material/NavigateBeforeRounded"
import NavigateNextRoundedIcon from "@mui/icons-material/NavigateNextRounded"
import OpenInNewRoundedIcon from "@mui/icons-material/OpenInNewRounded"
import { Box, Chip, CircularProgress, IconButton, Stack, Typography } from "@mui/material"
import Popup from "../components/popup"
import { fetchAnimals } from "../helpers/apiFetch"

const animalsPerPage = 6

export default function GalleryPage() {
    const [animals, setAnimals] = useState([])
    const [selectedAnimal, setSelectedAnimal] = useState(null)
    const [galleryPage, setGalleryPage] = useState(1)
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)

    useEffect(() => {
        async function loadAnimals() {
            try {
                const data = await fetchAnimals()
                setAnimals(data)
            } catch (err) {
                console.error(err)
                setError(err.message)
            } finally {
                setLoading(false)
            }
        }

        loadAnimals()
    }, [])

    const totalPages = Math.max(1, Math.ceil(animals.length / animalsPerPage))
    const safeGalleryPage = Math.min(galleryPage, totalPages)
    const currentAnimals = animals.slice(
        (safeGalleryPage - 1) * animalsPerPage,
        safeGalleryPage * animalsPerPage
    )

    return (
        <>
            <Box className="gallery-shell">
                <Box className="gallery-card">
                    <Box className="gallery-main">
                        <Box className="gallery-grid">
                            {loading && (
                                <Box className="gallery-empty-state">
                                    <CircularProgress sx={{ color: "#63503B", mb: 2 }} />
                                    <Typography className="gallery-empty-title">
                                        Loading animals...
                                    </Typography>
                                </Box>
                            )}

                            {error && !loading && (
                                <Box className="gallery-empty-state">
                                    <Typography className="gallery-empty-title">
                                        Failed to load animals
                                    </Typography>
                                    <Typography className="gallery-empty-copy">
                                        {error}
                                    </Typography>
                                </Box>
                            )}

                            {!loading && !error && currentAnimals.map((animal) => (
                                <Box
                                    key={animal.id}
                                    component="button"
                                    type="button"
                                    onClick={() => setSelectedAnimal(animal)}
                                    className="animal-card-button"
                                >
                                    <Box className="animal-card">
                                        <Box className="animal-image-frame">
                                            <Box className="animal-image-track">
                                                <Box
                                                    component="img"
                                                    src={animal.painting_preview_url}
                                                    alt={`${animal.name} painting`}
                                                    className="animal-image"
                                                />
                                                <Box
                                                    component="img"
                                                    src={animal.photo_url}
                                                    alt={`${animal.name} photo`}
                                                    className="animal-image"
                                                />
                                            </Box>
                                        </Box>

                                        <Stack
                                            direction={{ xs: "column", sm: "row" }}
                                            justifyContent="space-between"
                                            spacing={2}
                                            className="animal-card-copy"
                                        >
                                            <Box>
                                                <Typography className="animal-name">
                                                    {animal.name}
                                                </Typography>
                                                <Typography className="animal-subtitle">
                                                    {animal.type}
                                                </Typography>
                                            </Box>

                                            <Stack
                                                direction="row"
                                                spacing={1}
                                                flexWrap="wrap"
                                                useFlexGap
                                                justifyContent={{ xs: "flex-start", sm: "flex-end" }}
                                            >
                                                <Chip label={animal.gender} className="animal-meta-chip" />
                                                <Chip label={animal.age} className="animal-meta-chip" />
                                            </Stack>
                                        </Stack>

                                        <Box className="animal-card-footer">
                                            <Typography className="animal-card-action">
                                                Open profile
                                            </Typography>
                                            <OpenInNewRoundedIcon className="animal-card-icon" />
                                        </Box>
                                    </Box>
                                </Box>
                            ))}

                            {!loading && !error && currentAnimals.length === 0 && (
                                <Box className="gallery-empty-state">
                                    <Typography className="gallery-empty-title">
                                        No animals found
                                    </Typography>
                                    <Typography className="gallery-empty-copy">
                                        Add animals in Supabase to populate the gallery.
                                    </Typography>
                                </Box>
                            )}
                        </Box>

                        <Box className="gallery-pagination">
                            <IconButton
                                onClick={() => setGalleryPage((value) => Math.max(value - 1, 1))}
                                disabled={safeGalleryPage === 1 || loading || Boolean(error)}
                                className="gallery-pagination-button"
                                aria-label="Previous gallery page"
                            >
                                <NavigateBeforeRoundedIcon />
                            </IconButton>

                            <Typography className="gallery-pagination-text">
                                Page {safeGalleryPage} of {totalPages}
                            </Typography>

                            <IconButton
                                onClick={() => setGalleryPage((value) => Math.min(value + 1, totalPages))}
                                disabled={safeGalleryPage === totalPages || loading || Boolean(error)}
                                className="gallery-pagination-button"
                                aria-label="Next gallery page"
                            >
                                <NavigateNextRoundedIcon />
                            </IconButton>
                        </Box>
                    </Box>
                </Box>
            </Box>

            <Popup
                animal={selectedAnimal}
                open={Boolean(selectedAnimal)}
                onClose={() => setSelectedAnimal(null)}
            />
        </>
    )
}
