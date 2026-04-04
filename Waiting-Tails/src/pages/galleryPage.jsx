import { useState } from "react"
import NavigateBeforeRoundedIcon from "@mui/icons-material/NavigateBeforeRounded"
import NavigateNextRoundedIcon from "@mui/icons-material/NavigateNextRounded"
import OpenInNewRoundedIcon from "@mui/icons-material/OpenInNewRounded"
import { Box, Chip, IconButton, Stack, Typography } from "@mui/material"
import Popup from "../components/popup"
import SideBar from "../components/sideBar"
import testCatImage from "../assets/testcat.png"
import testPaintingImage from "../assets/testpaint.png"

const exampleAnimals = [
    {
        name: "Mochi",
        type: "Cat",
        gender: "Female",
        age: "2 years old",
        animalId: "WT-C-001",
        sourceCode: "SRC-MEL-CAT-014",
        microchipNumber: "956000015432189",
        adoptionUrl: "https://example.org/adoption/mochi",
        photoImage: testCatImage,
        paintingImage: testPaintingImage,
    },
    {
        name: "Luna",
        type: "Cat",
        gender: "Female",
        age: "1 year old",
        animalId: "WT-C-002",
        sourceCode: "SRC-MEL-CAT-015",
        microchipNumber: "956000015432190",
        adoptionUrl: "https://example.org/adoption/luna",
        photoImage: testCatImage,
        paintingImage: testPaintingImage,
    },
    {
        name: "Milo",
        type: "Cat",
        gender: "Male",
        age: "3 years old",
        animalId: "WT-C-003",
        sourceCode: "SRC-MEL-CAT-016",
        microchipNumber: "956000015432191",
        adoptionUrl: "https://example.org/adoption/milo",
        photoImage: testCatImage,
        paintingImage: testPaintingImage,
    },
    {
        name: "Peach",
        type: "Cat",
        gender: "Female",
        age: "8 months old",
        animalId: "WT-C-004",
        sourceCode: "SRC-MEL-CAT-017",
        microchipNumber: "956000015432192",
        adoptionUrl: "https://example.org/adoption/peach",
        photoImage: testCatImage,
        paintingImage: testPaintingImage,
    },
    {
        name: "Olive",
        type: "Cat",
        gender: "Female",
        age: "4 years old",
        animalId: "WT-C-005",
        sourceCode: "SRC-MEL-CAT-018",
        microchipNumber: "956000015432193",
        adoptionUrl: "https://example.org/adoption/olive",
        photoImage: testCatImage,
        paintingImage: testPaintingImage,
    },
    {
        name: "Bean",
        type: "Cat",
        gender: "Male",
        age: "10 months old",
        animalId: "WT-C-006",
        sourceCode: "SRC-MEL-CAT-019",
        microchipNumber: "956000015432194",
        adoptionUrl: "https://example.org/adoption/bean",
        photoImage: testCatImage,
        paintingImage: testPaintingImage,
    },
    {
        name: "Poppy",
        type: "Cat",
        gender: "Female",
        age: "5 years old",
        animalId: "WT-C-007",
        sourceCode: "SRC-MEL-CAT-020",
        microchipNumber: "956000015432195",
        adoptionUrl: "https://example.org/adoption/poppy",
        photoImage: testCatImage,
        paintingImage: testPaintingImage,
    },
    {
        name: "Nori",
        type: "Cat",
        gender: "Male",
        age: "2 years old",
        animalId: "WT-C-008",
        sourceCode: "SRC-MEL-CAT-021",
        microchipNumber: "956000015432196",
        adoptionUrl: "https://example.org/adoption/nori",
        photoImage: testCatImage,
        paintingImage: testPaintingImage,
    },
    {
        name: "Clover",
        type: "Cat",
        gender: "Female",
        age: "6 months old",
        animalId: "WT-C-009",
        sourceCode: "SRC-MEL-CAT-022",
        microchipNumber: "956000015432197",
        adoptionUrl: "https://example.org/adoption/clover",
        photoImage: testCatImage,
        paintingImage: testPaintingImage,
    },
    
]

const animalsPerPage = 6

export default function GalleryPage() {
    const [selectedAnimal, setSelectedAnimal] = useState(null)
    const [galleryPage, setGalleryPage] = useState(1)
    const [searchTerm, setSearchTerm] = useState("")
    const [animalType, setAnimalType] = useState("all")
    const [animalGender, setAnimalGender] = useState("all")

    const filteredAnimals = exampleAnimals.filter((animal) => {
        const matchesName = animal.name
            .toLowerCase()
            .includes(searchTerm.trim().toLowerCase())
        const matchesType = animalType === "all" || animal.type === animalType
        const matchesGender = animalGender === "all" || animal.gender === animalGender

        return matchesName && matchesType && matchesGender
    })

    const totalPages = Math.max(1, Math.ceil(filteredAnimals.length / animalsPerPage))
    const safeGalleryPage = Math.min(galleryPage, totalPages)
    const currentAnimals = filteredAnimals.slice(
        (safeGalleryPage - 1) * animalsPerPage,
        safeGalleryPage * animalsPerPage
    )

    const handleSearchChange = (event) => {
        setSearchTerm(event.target.value)
        setGalleryPage(1)
    }

    const handleAnimalTypeChange = (event) => {
        setAnimalType(event.target.value)
        setGalleryPage(1)
    }

    const handleAnimalGenderChange = (event) => {
        setAnimalGender(event.target.value)
        setGalleryPage(1)
    }

    return (
        <>
            <Box className="gallery-shell">
                <Box className="gallery-card">
                    <SideBar
                        searchTerm={searchTerm}
                        onSearchChange={handleSearchChange}
                        animalType={animalType}
                        onAnimalTypeChange={handleAnimalTypeChange}
                        animalGender={animalGender}
                        onAnimalGenderChange={handleAnimalGenderChange}
                        resultCount={filteredAnimals.length}
                    />

                    <Box className="gallery-main">
                        <Box className="gallery-grid">
                            {currentAnimals.map((animal) => (
                                <Box
                                    key={animal.animalId}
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
                                                    src={animal.paintingImage}
                                                    alt={`${animal.name} painting`}
                                                    className="animal-image"
                                                />
                                                <Box
                                                    component="img"
                                                    src={animal.photoImage}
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

                            {currentAnimals.length === 0 && (
                                <Box className="gallery-empty-state">
                                    <Typography className="gallery-empty-title">
                                        No animals found
                                    </Typography>
                                    <Typography className="gallery-empty-copy">
                                        Try a different name to see available profiles.
                                    </Typography>
                                </Box>
                            )}
                        </Box>

                        <Box className="gallery-pagination">
                            <IconButton
                                onClick={() => setGalleryPage((value) => Math.max(value - 1, 1))}
                                disabled={safeGalleryPage === 1}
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
                                disabled={safeGalleryPage === totalPages}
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
