function numberToLetter(n:string|number):string {
    let result = "";

    n = Number(n);

    while (n > 0) {
        n--; // shift to 0‑indexed
        result += String.fromCharCode(65 + (n % 26));
        n = Math.floor(n / 26);
    }

    return result.split("").reverse().join("");
};

export default numberToLetter;