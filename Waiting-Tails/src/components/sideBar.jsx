import SearchRoundedIcon from "@mui/icons-material/SearchRounded"
import {
    Box,
    FormControl,
    InputAdornment,
    InputLabel,
    MenuItem,
    Select,
    TextField,
    Typography,
} from "@mui/material"

export default function SideBar({
    searchTerm,
    onSearchChange,
    animalType,
    onAnimalTypeChange,
    animalGender,
    onAnimalGenderChange,
    resultCount,
}) {
    return (
        <Box className="gallery-sidebar">
            <TextField
                value={searchTerm}
                onChange={onSearchChange}
                placeholder="Search animal name"
                variant="outlined"
                fullWidth
                className="gallery-search-input"
                InputProps={{
                    startAdornment: (
                        <InputAdornment position="start">
                            <SearchRoundedIcon />
                        </InputAdornment>
                    ),
                }}
            />

            <FormControl fullWidth className="gallery-select">
                <InputLabel id="animal-type-label">Animal type</InputLabel>
                <Select
                    labelId="animal-type-label"
                    value={animalType}
                    label="Animal type"
                    onChange={onAnimalTypeChange}
                >
                    <MenuItem value="all">All types</MenuItem>
                    <MenuItem value="Cat">Cat</MenuItem>
                    <MenuItem value="Dog">Dog</MenuItem>
                </Select>
            </FormControl>

            <FormControl fullWidth className="gallery-select">
                <InputLabel id="animal-gender-label">Sex</InputLabel>
                <Select
                    labelId="animal-gender-label"
                    value={animalGender}
                    label="Sex"
                    onChange={onAnimalGenderChange}
                >
                    <MenuItem value="all">All sexes</MenuItem>
                    <MenuItem value="Female">Female</MenuItem>
                    <MenuItem value="Male">Male</MenuItem>
                </Select>
            </FormControl>
        </Box>
    )
}
