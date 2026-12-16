function splitCell(input: string|null|undefined): [string, number]|null {
    if (!input) return null;
    
    const match = input.match(/^([A-Za-z]+)(\d+)$/);

    if (!match) {
        throw new Error("Invalid format");
    }

    const [, letters, number] = match;
    return [letters, Number(number)];
};

export default splitCell;