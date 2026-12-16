function letterToNumber(s: string):number {
    let result = 0;

    for (let i = 0; i < s.length; i++) {
        const charCode = s.charCodeAt(i) - 64; // 'A' → 1
        result = result * 26 + charCode;
    }

    return result;
}

export default letterToNumber;