function stringToObject(string:string) {
    const parts = string.split(",");

    const isOdd:boolean = (stringArray.length % 2 === 1);
    const obj:any = {};

    for (let i = 0; i < parts.length; i += 2) {
        const key = parts[i];
        
        if (isOdd && i===parts.length -1) {
            obj[key] = null;
            break;
        };
        
        const value = parts[i + 1];
        if (value === undefined) {
            obj[key] = null;     // or throw, or skip
        } else {
            obj[key] = value;
        }
    };

    return obj;
};

export default stringToObject;