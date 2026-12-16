function objectToString(obj:any) {
    const parts:Array<any> = [];

    Object.entries(obj).forEach(([key, value]) =>
        parts.push(key, value)
    );

    return parts.join(",");
};

export default objectToString;