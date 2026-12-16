import { parseCsvToJson, parseTsvToJson } from "./parse";

// "text/plain", "text/html"
async function logClipboard(type:string="text/plain") {
    try {
        const items = await navigator.clipboard.read();
        let compiled = '';

        console.log("=== Clipboard Item ===");
        for (const item of items) {
            console.log(item.types);
            if (type==='all') {
                for (const type of item.types) {
                    const blob = await item.getType(type);
                    const text = await blob.text();
                    compiled += text;
                };
            }

            else if (item.types.includes(type)) {
                const blob = await item.getType(type);
                const csv = await blob.text();
                compiled += csv;
            }
        }
        
        console.log(compiled);
        console.log(parseTsvToJson(compiled));
    } catch (err) {
        console.error("Clipboard read failed:", err);
    }
};

export default logClipboard;