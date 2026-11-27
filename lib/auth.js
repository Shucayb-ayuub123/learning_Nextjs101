import jwt from "jsonwebtoken";
import { cookies } from "next/headers";

export async function getCurrentUser() {
    const cookieStore = await cookies();

    const token = cookieStore.get("session")?.value;

    // Check whether cookie exists
    if (!token) {
        return null;
    }

    try {
        // Verify JWT
        const decoded = jwt.verify(
            token,
            process.env.JWT_SECRET
        );



        return decoded;

    } catch (error) {
        return null;
    }
}