import { useEffect, useMemo, useRef, useState } from "react"
import { Box, Container, Grid } from "@mui/material"
import { AnimatePresence, motion } from "framer-motion"
import "./App.css"
import backgroundImage from "./assets/background.png"
import AboutPage from "./pages/aboutPage"
import GalleryPage from "./pages/galleryPage"
import HomePage from "./pages/homePage"

const MotionBox = motion.create(Box)

function App() {
  const [currentPage, setCurrentPage] = useState(0)
  const [direction, setDirection] = useState(1)
  const scrollLockRef = useRef(false)
  const scrollUnlockTimerRef = useRef(null)

  const pages = useMemo(
    () => [
      <HomePage key="home" />,
      <AboutPage key="about" />,
      <GalleryPage key="gallery" />,
    ],
    []
  )

  useEffect(() => {
    const handleWheel = (event) => {
      event.preventDefault()

      if (Math.abs(event.deltaY) < 8) {
        return
      }

      if (scrollUnlockTimerRef.current) {
        window.clearTimeout(scrollUnlockTimerRef.current)
      }

      if (scrollLockRef.current) {
        scrollUnlockTimerRef.current = window.setTimeout(() => {
          scrollLockRef.current = false
        }, 180)
        return
      }

      const nextDirection = event.deltaY > 0 ? 1 : -1
      const nextPage = Math.min(
        Math.max(currentPage + nextDirection, 0),
        pages.length - 1
      )

      if (nextPage === currentPage) {
        scrollUnlockTimerRef.current = window.setTimeout(() => {
          scrollLockRef.current = false
        }, 180)
        return
      }

      scrollLockRef.current = true
      setDirection(nextDirection)
      setCurrentPage(nextPage)

      scrollUnlockTimerRef.current = window.setTimeout(() => {
        scrollLockRef.current = false
      }, 180)
    }

    window.addEventListener("wheel", handleWheel, { passive: false })

    return () => {
      window.removeEventListener("wheel", handleWheel)
      if (scrollUnlockTimerRef.current) {
        window.clearTimeout(scrollUnlockTimerRef.current)
      }
    }
  }, [currentPage, pages.length])

  return (
    <Box className="app-shell">
      <Box
        aria-hidden="true"
        className="background-layer"
        sx={{
          backgroundImage: `url(${backgroundImage})`,
        }}
      />

      <Box className="page-indicator" aria-label="Page indicator">
        {pages.map((_, index) => (
          <MotionBox
            key={`indicator-${index}`}
            className="page-indicator-dot"
            animate={
              currentPage === index
                ? {
                    width: 14,
                    height: 38,
                    backgroundColor: "#63503B",
                    opacity: 1,
                  }
                : {
                    width: 14,
                    height: 14,
                    backgroundColor: "rgba(255, 247, 240, 0.72)",
                    opacity: 0.88,
                  }
            }
            transition={{
              duration: 0.24,
              ease: "easeOut",
            }}
          />
        ))}
      </Box>

      <Box className="page-frame">
        <Container
          maxWidth={false}
          disableGutters
          sx={{
            px: { xs: 2, sm: 3, md: 6, lg: 8 },
          }}
        >
          <Grid
            container
            alignItems="center"
            justifyContent="center"
            sx={{
              minHeight: "100vh",
            }}
          >
            <Grid size={currentPage === pages.length - 1 ? { xs: 12 } : { xs: 12, md: 11, lg: 10, xl: 10 }}>
              <Box className="copy-stage">
                <AnimatePresence custom={direction} mode="sync">
                  <MotionBox
                    key={currentPage}
                    custom={direction}
                    variants={{
                      enter: (value) => ({
                        opacity: 0,
                        y: value > 0 ? 88 : -88,
                      }),
                      center: {
                        opacity: 1,
                        y: 0,
                      },
                      exit: (value) => ({
                        opacity: 0,
                        y: value > 0 ? -88 : 88,
                      }),
                    }}
                    initial="enter"
                    animate="center"
                    exit="exit"
                    transition={{
                      duration: 0.28,
                      ease: "easeOut",
                    }}
                    sx={{
                      position: "absolute",
                      inset: currentPage === pages.length - 1 ? 0 : "0 0 4.75rem",
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                      justifyContent: "center",
                      textAlign: "center",
                    }}
                  >
                    {pages[currentPage]}
                  </MotionBox>
                </AnimatePresence>
              </Box>
            </Grid>
          </Grid>
        </Container>
      </Box>
    </Box>
  )
}

export default App
