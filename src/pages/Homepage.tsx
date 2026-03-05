import { Box } from "@mui/material";

export default function Homepage() {
    const getData = async () => {
        const response = await fetch("http://localhost:5173/api/list-menu", {
            method: "GET",
            headers: {
                "content-type": "application/json"
            },
        })
        if (response.status !== 200) {
            throw new Error("Failed to fetch menu");
        }
        const data = await response.json();
        console.log(data);
    }
    getData();

    return <Box>
        <h1>Homepage</h1>
    </Box>
}