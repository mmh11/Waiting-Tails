import { createClient } from "@supabase/supabase-js"

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY
const animalsTable = import.meta.env.VITE_SUPABASE_ANIMALS_TABLE || "animals"

if (!supabaseUrl || !supabaseAnonKey) {
    console.warn(
        "Supabase env vars are missing. Add VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY to your .env file."
    )
}

export const supabase = createClient(
    supabaseUrl,
    supabaseAnonKey
)

export function mapAnimalRecord(record) {
    if (!record) {
        return null
    }

    return {
        id: record.id,
        name: record.name,
        type: record.type,
        gender: record.gender,
        age: record.age,
        microchip_number: record.microchip_number,
        source_code: record.source_code,
        adoption_url: record.adoption_url,
        photo_url: record.photo_url,
        painting_preview_url: record.painting_preview_url,
        full_image_path: record.full_image_path,
        created_at: record.created_at,
    }
}

export async function fetchAnimals() {
    const { data, error } = await supabase
        .from(animalsTable)
        .select(`
            id,
            name,
            type,
            gender,
            age,
            microchip_number,
            source_code,
            adoption_url,
            photo_url,
            painting_preview_url,
            full_image_path,
            created_at
        `)
        .order("created_at", { ascending: false })

    if (error) {
        throw new Error(`Failed to fetch animals: ${error.message}`)
    }

    return (data || []).map(mapAnimalRecord)
}

export async function fetchAnimalById(animalId) {
    const { data, error } = await supabase
        .from(animalsTable)
        .select(`
            id,
            name,
            type,
            gender,
            age,
            microchip_number,
            source_code,
            adoption_url,
            photo_url,
            painting_preview_url,
            full_image_path,
            created_at
        `)
        .eq("id", animalId)
        .single()

    if (error) {
        throw new Error(`Failed to fetch animal ${animalId}: ${error.message}`)
    }

    return mapAnimalRecord(data)
}

export async function getSignedFullImageUrl(fullImagePath, expiresIn = 60) {
    if (!fullImagePath) {
        return null
    }

    const { data, error } = await supabase.storage
        .from("animals-private")
        .createSignedUrl(fullImagePath, expiresIn)

    if (error) {
        throw new Error(`Failed to create signed URL: ${error.message}`)
    }

    return data?.signedUrl || null
}

/*
Template usage example:

import { fetchAnimals, fetchAnimalById, getSignedFullImageUrl } from "../helpers/apiFetch"

const animals = await fetchAnimals()
const oneAnimal = await fetchAnimalById("cat_001")
const signedFullImageUrl = await getSignedFullImageUrl(oneAnimal.full_image_path)
*/
